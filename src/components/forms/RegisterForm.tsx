"use client";

import { useMemo, useState, useSyncExternalStore, useTransition } from "react";
import clsx from "clsx";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { submitRegistration, type RegisterState } from "@/app/actions/register";
import { registerSchema, type RegisterValues } from "@/lib/validation";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui";

type Copy = {
  name: string; phone: string; age: string; ageOptions: string[]; area: string; training: string; choose: string;
  scheduleLabel: string; schedules: string[]; levelLabel: string; levels: string[]; message: string; consent: string;
  submit: string; sending: string; successTitle: string; successText: string; confirmWa: string; another: string;
  waOnlyTitle: string; waOnlyText: string;
  errors: Record<"name" | "phone" | "training" | "consent" | "generic", string>; waIntro: string;
};
type Option = { slug: string; label: string; group: string };

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-[16px] text-ink sm:text-[15px] placeholder:text-muted/60 transition focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10 aria-[invalid=true]:border-red-400";
const label = "mb-2 block text-[13.5px] font-medium text-ink";

const noopSubscribe = () => () => {};
/** ?training=<slug> from the URL; "" during server render (so the page stays static). */
const useTrainingParam = () =>
  useSyncExternalStore(noopSubscribe, () => new URLSearchParams(window.location.search).get("training") ?? "", () => "");

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          id={id}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-1.5 flex items-center gap-1.5 text-[13px] text-red-600"
        >
          <AlertCircle className="h-3.5 w-3.5" /> {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

/**
 * Registration form: React Hook Form + Zod on the client, then the existing
 * `submitRegistration` server action, which re-validates and stores the record.
 * A success screen is shown only after the server has answered.
 */
export function RegisterForm({ lang, copy, options }: { lang: string; copy: Copy; options: Option[] }) {
  const fromUrl = useTrainingParam();
  const [result, setResult] = useState<Extract<RegisterState, { status: "success" }> | null>(null);
  const [serverError, setServerError] = useState(false);
  const [pending, startTransition] = useTransition();

  const slugs = useMemo(() => options.map((o) => o.slug), [options]);
  const schema = useMemo(() => registerSchema(copy.errors, slugs), [copy.errors, slugs]);
  const initialTraining = slugs.includes(fromUrl) ? fromUrl : "";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(schema),
    values: { training: initialTraining, name: "", phone: "", age: "", area: "", schedule: "", level: "", message: "", consent: false },
    resetOptions: { keepDirtyValues: true },
    mode: "onTouched",
  });

  const onSubmit = (values: RegisterValues, e?: React.BaseSyntheticEvent) => {
    setServerError(false);
    const fd = new FormData();
    fd.set("lang", lang);
    const form = e?.target as HTMLFormElement | undefined;
    const honeypot = (form?.elements.namedItem("website") as HTMLInputElement | null)?.value;
    if (honeypot) fd.set("website", honeypot);
    for (const [k, v] of Object.entries(values)) {
      if (k === "consent") {
        if (v) fd.set("consent", "on");
      } else if (v) fd.set(k, String(v));
    }
    startTransition(async () => {
      try {
        const res = await submitRegistration({ status: "idle" }, fd);
        if (res.status === "success") {
          setResult(res);
          requestAnimationFrame(() => document.getElementById("register-result")?.scrollIntoView({ block: "center" }));
        }
        else setServerError(true);
      } catch {
        setServerError(true);
      }
    });
  };

  if (result) {
    const trainingLabel = options.find((o) => o.slug === result.summary.training)?.label ?? "";
    const wa = [
      copy.waIntro,
      `• ${copy.name}: ${result.summary.name ?? ""}`,
      `• ${copy.phone}: ${result.summary.phone ?? ""}`,
      `• ${copy.training}: ${trainingLabel}`,
      result.summary.schedule ? `• ${copy.scheduleLabel}: ${result.summary.schedule}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    return (
      <motion.div
        id="register-result"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[var(--radius-card)] border border-line bg-white p-8 text-center shadow-[var(--shadow-float)] sm:p-12"
        role="status"
      >
        {result.stored ? (
          <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-500" strokeWidth={1.5} />
        ) : (
          <MessageCircle className="mx-auto h-14 w-14 text-brand" strokeWidth={1.5} />
        )}
        <h2 className="mt-5 text-2xl font-semibold text-ink">{result.stored ? copy.successTitle : copy.waOnlyTitle}</h2>
        <p className="mx-auto mt-3 max-w-md text-muted">{result.stored ? copy.successText : copy.waOnlyText}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={whatsappLink(wa)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-btn)] bg-whatsapp px-6 font-medium text-white"
          >
            <WhatsAppIcon /> {copy.confirmWa}
          </a>
          <button
            type="button"
            onClick={() => {
              setResult(null);
              reset();
            }}
            className="h-12 rounded-[var(--radius-btn)] border border-line px-6 font-medium text-ink"
          >
            {copy.another}
          </button>
        </div>
      </motion.div>
    );
  }

  const groups = Array.from(new Set(options.map((o) => o.group)));
  const err = (k: keyof RegisterValues) => errors[k]?.message as string | undefined;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-6 rounded-[var(--radius-card)] border border-line bg-white p-6 shadow-[var(--shadow-float)] sm:p-9"
    >
      {/* honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      {serverError && (
        <p className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700" role="alert">
          <AlertCircle className="h-4 w-4 shrink-0" /> {copy.errors.generic}
        </p>
      )}

      <div>
        <label htmlFor="training" className={label}>
          {copy.training} <span className="text-brand">*</span>
        </label>
        <select
          id="training"
          {...register("training")}
          className={field}
          aria-invalid={!!errors.training}
          aria-describedby={errors.training ? "training-err" : undefined}
        >
          <option value="">{copy.choose}</option>
          {groups.map((g) => (
            <optgroup key={g} label={g}>
              {options
                .filter((o) => o.group === g)
                .map((o) => (
                  <option key={o.slug} value={o.slug}>
                    {o.label}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
        <FieldError id="training-err" message={err("training")} />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>
            {copy.name} <span className="text-brand">*</span>
          </label>
          <input
            id="name"
            autoComplete="name"
            {...register("name")}
            className={field}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-err" : undefined}
          />
          <FieldError id="name-err" message={err("name")} />
        </div>
        <div>
          <label htmlFor="phone" className={label}>
            {copy.phone} <span className="text-brand">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            placeholder="06 00 00 00 00"
            {...register("phone")}
            className={clsx(field, "rtl:text-right")}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-err" : undefined}
          />
          <FieldError id="phone-err" message={err("phone")} />
        </div>
        <div>
          <label htmlFor="age" className={label}>
            {copy.age}
          </label>
          <select id="age" {...register("age")} className={field}>
            <option value="">—</option>
            {copy.ageOptions.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="area" className={label}>
            {copy.area}
          </label>
          <input id="area" {...register("area")} className={field} />
        </div>
      </div>

      {(
        [
          ["schedule", copy.scheduleLabel, copy.schedules],
          ["level", copy.levelLabel, copy.levels],
        ] as const
      ).map(([name, legend, choices]) => (
        <fieldset key={name}>
          <legend className={label}>{legend}</legend>
          <div className="flex flex-wrap gap-2">
            {choices.map((s) => (
              <label key={s} className="cursor-pointer">
                <input type="radio" value={s} {...register(name)} className="peer sr-only" />
                <span className="inline-flex h-10 items-center rounded-xl border border-line px-4 text-sm font-medium text-ink-soft transition peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-brand/20">
                  {s}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}

      <div>
        <label htmlFor="message" className={label}>
          {copy.message}
        </label>
        <textarea id="message" rows={3} {...register("message")} className={field} />
      </div>

      <div>
        <label className="flex items-start gap-3 text-[14px] text-ink-soft">
          <input
            type="checkbox"
            {...register("consent")}
            className="mt-0.5 h-5 w-5 shrink-0 rounded accent-[var(--color-brand)]"
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "consent-err" : undefined}
          />
          <span>{copy.consent}</span>
        </label>
        <FieldError id="consent-err" message={err("consent")} />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-[var(--radius-btn)] bg-ink px-6 text-[15px] font-medium text-white shadow-[0_10px_24px_-10px_rgb(20_20_20/0.55)] transition hover:bg-black disabled:opacity-70"
      >
        {pending && <Loader2 className="h-5 w-5 animate-spin" />}
        {pending ? copy.sending : copy.submit}
      </button>
    </form>
  );
}
