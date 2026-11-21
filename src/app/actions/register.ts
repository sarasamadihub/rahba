"use server";

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { getTraining } from "@/lib/trainings";

export type RegisterState =
  | { status: "idle" }
  | { status: "error"; fields: string[]; values?: Record<string, string> }
  | { status: "success"; summary: Record<string, string>; stored: boolean };

const clean = (v: FormDataEntryValue | null, max = 200) => String(v ?? "").trim().slice(0, max);

/** Accepts 06/07/05 numbers, with or without +212 / 00212. */
const normalisePhone = (raw: string) => {
  const digits = raw.replace(/[^\d+]/g, "").replace(/^00/, "+");
  if (/^\+212[5-7]\d{8}$/.test(digits)) return digits;
  if (/^0[5-7]\d{8}$/.test(digits)) return `+212${digits.slice(1)}`;
  return null;
};

export async function submitRegistration(_prev: RegisterState, formData: FormData): Promise<RegisterState> {
  // Honeypot: real users never fill this hidden field.
  if (clean(formData.get("website"))) return { status: "success", summary: {}, stored: true };

  const name = clean(formData.get("name"), 100);
  const phone = normalisePhone(clean(formData.get("phone"), 30));
  const trainingSlug = clean(formData.get("training"), 80);
  const training = getTraining(trainingSlug);
  const consent = formData.get("consent") === "on";

  const errors: string[] = [];
  if (name.length < 3) errors.push("name");
  if (!phone) errors.push("phone");
  if (!training) errors.push("training");
  if (!consent) errors.push("consent");
  if (errors.length) {
    const keep = ["training", "name", "phone", "age", "area", "schedule", "level", "message"] as const;
    const values = Object.fromEntries(keep.map((k) => [k, clean(formData.get(k), 1000)]));
    return { status: "error", fields: errors, values };
  }

  const record = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    lang: clean(formData.get("lang"), 2),
    name,
    phone: phone!,
    training: trainingSlug,
    age: clean(formData.get("age"), 20),
    area: clean(formData.get("area"), 80),
    schedule: clean(formData.get("schedule"), 30),
    level: clean(formData.get("level"), 30),
    message: clean(formData.get("message"), 1000),
  };

  // On hosts without a writable disk (e.g. Vercel) saving fails: the visitor is then
  // asked to send the registration on WhatsApp, so the center still receives it.
  let stored = true;
  try {
    await saveRegistration(record);
  } catch (err) {
    stored = false;
    console.error("[register] could not save registration, falling back to WhatsApp", err);
  }

  return {
    status: "success",
    stored,
    summary: { name, phone: phone!, training: trainingSlug, schedule: record.schedule },
  };
}

/**
 * Storage: appends to data/registrations.json (fine for local use / a single VPS).
 * For Vercel or other serverless hosting, replace this with a database
 * (Supabase, Neon), a Google Sheet, or an email via Resend.
 */
async function saveRegistration(record: Record<string, string>) {
  const dir = path.join(process.cwd(), "data");
  const file = path.join(dir, "registrations.json");
  await mkdir(dir, { recursive: true });
  let list: unknown[] = [];
  try {
    list = JSON.parse(await readFile(file, "utf8"));
  } catch {
    list = [];
  }
  list.push(record);
  await writeFile(file, JSON.stringify(list, null, 2));
}
