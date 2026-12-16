"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import { Eye, EyeOff, LockKeyhole, UserRound } from "lucide-react";
import { login, type LoginState } from "./actions";

const field =
  "h-12 w-full rounded-xl border border-line bg-canvas ps-11 text-[15px] outline-none transition focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  const [show, setShow] = useState(false);

  return (
    <div className="grid min-h-dvh place-items-center bg-[radial-gradient(ellipse_at_top,var(--color-brand-soft),transparent_60%)] px-4 py-12">
      <form action={action} className="w-full max-w-sm rounded-[1.75rem] bg-white p-8 shadow-[var(--shadow-float)] ring-1 ring-line">
        <Image src="/brand/rahba-mark.png" alt="" width={264} height={316} className="h-12 w-auto" priority />
        <h1 className="mt-5 text-2xl font-semibold tracking-tight text-ink">Rahba admin</h1>
        <p className="mt-1 text-sm text-muted">Sign in to see the training registrations.</p>

        <label htmlFor="username" className="mt-7 block text-sm font-medium text-ink-soft">
          Username
        </label>
        <div className="relative mt-2">
          <UserRound className="pointer-events-none absolute start-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted" />
          <input
            id="username"
            name="username"
            type="text"
            required
            autoFocus
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            defaultValue={state.username}
            className={`${field} pe-4`}
          />
        </div>

        <label htmlFor="password" className="mt-5 block text-sm font-medium text-ink-soft">
          Password
        </label>
        <div className="relative mt-2">
          <LockKeyhole className="pointer-events-none absolute start-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted" />
          <input
            id="password"
            name="password"
            type={show ? "text" : "password"}
            required
            autoComplete="current-password"
            className={`${field} pe-12`}
          />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? "Hide password" : "Show password"}
            aria-pressed={show}
            className="absolute end-1.5 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-muted transition hover:bg-surface hover:text-ink"
          >
            {show ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}
          </button>
        </div>

        {state.error && (
          <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600">
            {state.error}
          </p>
        )}
        <button
          type="submit"
          disabled={pending}
          className="mt-6 h-12 w-full rounded-xl bg-ink text-[15px] font-medium text-white transition hover:bg-ink-soft disabled:opacity-60"
        >
          {pending ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}
