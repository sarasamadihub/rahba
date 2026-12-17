import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { cacheLife, cacheTag } from "next/cache";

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

/** Cache tag for the registrations list: expire it (updateTag) after every insert / status / notes change. */
export const REGISTRATIONS_TAG = "registrations";

/**
 * Every registration, newest first. Cached on the server so browsing, filtering and paging the dashboard does not
 * query Supabase on each click; the cache is cleared whenever a registration is added or edited (REGISTRATIONS_TAG),
 * and refreshed at least every few minutes in case rows are changed directly in the Supabase dashboard.
 */
export async function listRegistrations(): Promise<Registration[]> {
  "use cache";
  cacheTag(REGISTRATIONS_TAG);
  cacheLife({ stale: 60, revalidate: 300, expire: 3600 });

  const db = supabase();
  if (!db) return [];
  // Supabase returns at most 1000 rows per request, so read in batches until a short batch comes back.
  const BATCH = 1000;
  const all: Registration[] = [];
  for (let from = 0; ; from += BATCH) {
    const { data, error } = await db
      .from(TABLE)
      .select("*")
      .order("created_at", { ascending: false })
      .order("id", { ascending: true })
      .range(from, from + BATCH - 1);
    if (error) throw new Error(`Supabase select failed: ${error.message}`);
    all.push(...((data ?? []) as Registration[]));
    if (!data || data.length < BATCH) break;
  }
  return all;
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
