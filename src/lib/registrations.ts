import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Registrations storage (Supabase). Server-only: it uses the Supabase *secret* key, which must never reach the browser.
 * Env vars (see .env.example): SUPABASE_URL + SUPABASE_SECRET_KEY (or the legacy SUPABASE_SERVICE_ROLE_KEY).
 * Table: supabase/registrations.sql.
 */

export const STATUSES = ["new", "contacted", "enrolled", "cancelled"] as const;
export type RegistrationStatus = (typeof STATUSES)[number];

export type NewRegistration = {
  lang: string;
  name: string;
  phone: string;
  training: string;
  age: string;
  area: string;
  schedule: string;
  level: string;
  message: string;
};

export type Registration = NewRegistration & { id: string; created_at: string; status: RegistrationStatus; notes: string | null };

const TABLE = "registrations";

let client: SupabaseClient | null = null;

function supabase(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  client ??= createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  return client;
}

export const isSupabaseConfigured = () => supabase() !== null;

export async function insertRegistration(record: NewRegistration) {
  const db = supabase();
  if (!db) throw new Error("Supabase is not configured (SUPABASE_URL / SUPABASE_SECRET_KEY)");
  const { error } = await db.from(TABLE).insert(record);
  if (error) throw new Error(`Supabase insert failed: ${error.message}`);
}

export async function listRegistrations(): Promise<Registration[]> {
  const db = supabase();
  if (!db) return [];
  const { data, error } = await db.from(TABLE).select("*").order("created_at", { ascending: false }).limit(5000);
  if (error) throw new Error(`Supabase select failed: ${error.message}`);
  return (data ?? []) as Registration[];
}

export async function setRegistrationStatus(id: string, status: RegistrationStatus) {
  const db = supabase();
  if (!db) throw new Error("Supabase is not configured");
  const { error } = await db.from(TABLE).update({ status }).eq("id", id);
  if (error) throw new Error(`Supabase update failed: ${error.message}`);
}

export async function setRegistrationNotes(id: string, notes: string) {
  const db = supabase();
  if (!db) throw new Error("Supabase is not configured");
  const { error } = await db.from(TABLE).update({ notes: notes || null }).eq("id", id);
  if (error) throw new Error(`Supabase update failed: ${error.message}`);
}

/** Tiny read used by the daily keep-alive cron, so the free Supabase project is never paused for inactivity. */
export async function pingDatabase() {
  const db = supabase();
  if (!db) return { ok: false, reason: "not configured" } as const;
  const { count, error } = await db.from(TABLE).select("id", { count: "exact", head: true });
  if (error) throw new Error(`Supabase ping failed: ${error.message}`);
  return { ok: true, registrations: count ?? 0 } as const;
}
