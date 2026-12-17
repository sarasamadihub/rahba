"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { refresh, updateTag } from "next/cache";
import { ADMIN_COOKIE, checkCredentials, createSessionValue, isAdmin } from "@/lib/admin-session";
import {
  REGISTRATIONS_TAG,
  STATUSES,
  setRegistrationNotes,
  setRegistrationStatus,
  type RegistrationStatus,
} from "@/lib/registrations";

export type LoginState = { error?: string; username?: string };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const username = String(formData.get("username") ?? "").slice(0, 100);
  const password = String(formData.get("password") ?? "").slice(0, 200);
  if (!checkCredentials(username, password)) {
    await new Promise((r) => setTimeout(r, 800)); // slow down guessing
    return { error: "Wrong username or password.", username };
  }
  const session = createSessionValue();
  (await cookies()).set(ADMIN_COOKIE, session.value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: session.maxAge,
  });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).set(ADMIN_COOKIE, "", { path: "/admin", maxAge: 0 });
  redirect("/admin");
}

export async function updateStatus(formData: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "") as RegistrationStatus;
  if (!/^[0-9a-f-]{36}$/i.test(id) || !STATUSES.includes(status)) return;
  await setRegistrationStatus(id, status);
  updateTag(REGISTRATIONS_TAG);
  refresh();
}

const isId = (id: string) => /^[0-9a-f-]{36}$/i.test(id);

export async function updateNotes(formData: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  const id = String(formData.get("id") ?? "");
  const notes = String(formData.get("notes") ?? "").trim().slice(0, 2000);
  if (!isId(id)) return;
  await setRegistrationNotes(id, notes);
  updateTag(REGISTRATIONS_TAG);
  refresh();
}
