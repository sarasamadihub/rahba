"use client";

import { useActionState, useState, useSyncExternalStore } from "react";
import clsx from "clsx";
import { CheckCircle2, Loader2 } from "lucide-react";
import { submitRegistration, type RegisterState } from "@/app/actions/register";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./ui";

type Copy = {
  name: string; phone: string; age: string; ageOptions: string[]; area: string; training: string; choose: string;
  scheduleLabel: string; schedules: string[]; levelLabel: string; levels: string[]; message: string; consent: string;
  submit: string; sending: string; successTitle: string; successText: string; confirmWa: string; another: string;
  waOnlyTitle: string; waOnlyText: string;
  errors: Record<"name" | "phone" | "training" | "consent" | "generic", string>; waIntro: string;
};

type Option = { slug: string; label: string; group: string };

const field =
  "w-full rounded-2xl border border-line bg-paper px-4 py-3.5 text-[15px] text-ink placeholder:text-muted/60 transition focus:border-clay focus:outline-none focus:ring-4 focus:ring-clay/10";

const noopSubscribe = () => () => {};
/** ?training=<slug> from the URL; "" during server render (so the page stays static). */
const useTrainingParam = () =>
  useSyncExternalStore(
    noopSubscribe,
    () => new URLSearchParams(window.location.search).get("training") ?? "",
    () => "",
  );

export function RegisterForm({ lang, copy, options }: { lang: string; copy: Copy; options: Option[] }) {
  const fromUrl = useTrainingParam();
  const [state, action, pending] = useActionState<RegisterState, FormData>(submitRegistration, { status: "idle" });
  const [formKey, setFormKey] = useState(0);
  const [reset, setReset] = useState(false);

  const errs = state.status === "error" ? state.fields : [];
  const has = (f: string) => errs.includes(f);
  // React resets the form after each submit; feed back what was typed so errors don't wipe it.
  const v = (state.status === "error" && state.values) || {};
  // Uncontrolled select (React resets forms after submit): last submitted value, else ?training= from the URL.
  const initialTraining = v.training || (options.some((o) => o.slug === fromUrl) ? fromUrl : "");

  if (state.status === "success" && !reset) {
    const label = options.find((o) => o.slug === state.summary.training)?.label ?? "";
    const wa = [
      copy.waIntro,
      `• ${copy.name}: ${state.summary.name ?? ""}`,
      `• ${copy.phone}: ${state.summary.phone ?? ""}`,
      `• ${copy.training}: ${label}`,
      state.summary.schedule ? `• ${copy.scheduleLabel}: ${state.summary.schedule}` : "",
    ].filter(Boolean).join("\n");
    return (
      <div className="rounded-[var(--radius-card)] border border-line bg-paper p-8 text-center shadow-lift sm:p-12" role="status">
        <CheckCircle2 className="mx-auto h-14 w-14 text-sage" strokeWidth={1.5} />
        <h2 className="mt-5 text-2xl font-bold">{state.stored ? copy.successTitle : copy.waOnlyTitle}</h2>
        <p className="mx-auto mt-3 max-w-md text-muted">{state.stored ? copy.successText : copy.waOnlyText}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={whatsappLink(wa)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 font-semibold text-white"
          >
            <WhatsAppIcon /> {copy.confirmWa}
          </a>
          <button
            type="button"
            onClick={() => { setReset(true); setFormKey((k) => k + 1); }}
            className="rounded-full border border-line px-6 py-3.5 font-semibold"
          >
            {copy.another}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      key={formKey}
      action={(fd) => { setReset(false); action(fd); }}
      noValidate
      className="space-y-6 rounded-[var(--radius-card)] border border-line bg-paper p-6 shadow-soft sm:p-10"
    >
      <input type="hidden" name="lang" value={lang} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      {has("generic") && (
        <p className="rounded-2xl bg-rose px-4 py-3 text-sm font-medium text-clay-dark" role="alert">{copy.errors.generic}</p>
      )}

      <div>
        <label htmlFor="training" className="mb-2 block text-sm font-semibold">{copy.training} *</label>
        <select
          id="training"
          name="training"
          key={initialTraining}
          defaultValue={initialTraining}
          className={clsx(field, has("training") && "border-clay")}
          aria-invalid={has("training")}
        >
          <option value="">{copy.choose}</option>
          {Array.from(new Set(options.map((o) => o.group))).map((g) => (
            <optgroup key={g} label={g}>
              {options.filter((o) => o.group === g).map((o) => (
                <option key={o.slug} value={o.slug}>{o.label}</option>
              ))}
            </optgroup>
          ))}
        </select>
        {has("training") && <p className="mt-1.5 text-sm text-clay">{copy.errors.training}</p>}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-semibold">{copy.name} *</label>
          <input id="name" name="name" autoComplete="name" defaultValue={v.name} className={clsx(field, has("name") && "border-clay")} aria-invalid={has("name")} />
          {has("name") && <p className="mt-1.5 text-sm text-clay">{copy.errors.name}</p>}
        </div>
        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-semibold">{copy.phone} *</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            defaultValue={v.phone}
            placeholder="06 00 00 00 00"
            className={clsx(field, "rtl:text-right", has("phone") && "border-clay")}
            aria-invalid={has("phone")}
          />
          {has("phone") && <p className="mt-1.5 text-sm text-clay">{copy.errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="age" className="mb-2 block text-sm font-semibold">{copy.age}</label>
          <select id="age" name="age" className={field} defaultValue={v.age ?? ""}>
            <option value="">—</option>
            {copy.ageOptions.map((a) => <option key={a}>{a}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="area" className="mb-2 block text-sm font-semibold">{copy.area}</label>
          <input id="area" name="area" defaultValue={v.area} className={field} />
        </div>
      </div>

      <fieldset>
        <legend className="mb-3 text-sm font-semibold">{copy.scheduleLabel}</legend>
        <div className="flex flex-wrap gap-2">
          {copy.schedules.map((s) => (
            <label key={s} className="cursor-pointer">
              <input type="radio" name="schedule" value={s} defaultChecked={v.schedule === s} className="peer sr-only" />
              <span className="inline-block rounded-full border border-line px-4 py-2 text-sm font-medium transition peer-checked:border-ink peer-checked:bg-ink peer-checked:text-cream peer-focus-visible:ring-4 peer-focus-visible:ring-clay/20">
                {s}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm font-semibold">{copy.levelLabel}</legend>
        <div className="flex flex-wrap gap-2">
          {copy.levels.map((s) => (
            <label key={s} className="cursor-pointer">
              <input type="radio" name="level" value={s} defaultChecked={v.level === s} className="peer sr-only" />
              <span className="inline-block rounded-full border border-line px-4 py-2 text-sm font-medium transition peer-checked:border-ink peer-checked:bg-ink peer-checked:text-cream peer-focus-visible:ring-4 peer-focus-visible:ring-clay/20">
                {s}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-semibold">{copy.message}</label>
        <textarea id="message" name="message" rows={3} defaultValue={v.message} className={field} />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="consent" className="mt-0.5 h-5 w-5 rounded accent-[var(--color-clay)]" />
          <span>{copy.consent}</span>
        </label>
        {has("consent") && <p className="mt-1.5 text-sm text-clay">{copy.errors.consent}</p>}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-clay px-6 py-4 text-base font-semibold text-white shadow-[0_8px_20px_-8px_rgb(152_105_74/0.6)] transition hover:bg-clay-dark disabled:opacity-70"
      >
        {pending && <Loader2 className="h-5 w-5 animate-spin" />}
        {pending ? copy.sending : copy.submit}
      </button>
    </form>
  );
}
