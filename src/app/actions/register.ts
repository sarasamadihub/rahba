"use server";

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { getTraining } from "@/lib/trainings";
import { updateTag } from "next/cache";
import { REGISTRATIONS_TAG, insertRegistration, isSupabaseConfigured, type NewRegistration } from "@/lib/registrations";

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

  const record: NewRegistration = {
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

  // If saving fails (database down, not configured on a host without a disk…), the visitor is
  // asked to send the registration on WhatsApp instead, so the center still receives it.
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
 * Storage: Supabase when SUPABASE_URL + SUPABASE_SECRET_KEY are set (production — see supabase/registrations.sql),
 * otherwise data/registrations.json (local development only: serverless hosts like Vercel have no writable disk).
 */
async function saveRegistration(record: NewRegistration) {
  if (isSupabaseConfigured()) {
    await insertRegistration(record);
    updateTag(REGISTRATIONS_TAG); // the admin dashboard shows the new registration right away
    return;
  }

  const dir = path.join(process.cwd(), "data");
  const file = path.join(dir, "registrations.json");
  await mkdir(dir, { recursive: true });
  let list: unknown[] = [];
  try {
    list = JSON.parse(await readFile(file, "utf8"));
  } catch {
    list = [];
  }
  list.push({ id: crypto.randomUUID(), created_at: new Date().toISOString(), status: "new", ...record });
  await writeFile(file, JSON.stringify(list, null, 2));
}
