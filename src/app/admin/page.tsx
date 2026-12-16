import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import clsx from "clsx";
import {
  BadgeCheck,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Download,
  Inbox,
  LogOut,
  MessageSquareText,
  Phone,
  PhoneCall,
  Search,
  TrendingDown,
  TrendingUp,
  UsersRound,
  X,
} from "lucide-react";
import { getAdmin, isAdminConfigured } from "@/lib/admin-session";
import { isSupabaseConfigured, listRegistrations, STATUSES, type Registration } from "@/lib/registrations";
import { getTraining, trainings } from "@/lib/trainings";
import { WhatsAppIcon } from "@/components/ui";
import { logout } from "./actions";
import { LoginForm } from "./LoginForm";
import { NotesEditor } from "./NotesEditor";
import { StatusSelect } from "./StatusSelect";
import { statusLabels } from "./status";
import { applyFilters, type Filters } from "./filters";

const PAGE_SIZE = 25;
const TZ = "Africa/Casablanca";
const DAY = 24 * 60 * 60 * 1000;


export default function AdminPage({ searchParams }: PageProps<"/admin">) {
  return (
    <Suspense fallback={<p className="p-10 text-center text-sm text-muted">Loading…</p>}>
      <Admin searchParams={searchParams} />
    </Suspense>
  );
}

/** Reads the session cookie and the database at request time, so it renders behind the Suspense boundary above. */
async function Admin({ searchParams }: { searchParams: PageProps<"/admin">["searchParams"] }) {
  await connection(); // always rendered per request: session check, clock, live data
  if (!isAdminConfigured() || !isSupabaseConfigured()) return <SetupNotice />;
  const username = await getAdmin();
  if (!username) return <LoginForm />;

  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;
  const filters: Filters = { training: one(sp.training), status: one(sp.status), q: one(sp.q)?.trim(), page: one(sp.page) };

  let all: Registration[] = [];
  let loadError = "";
  try {
    all = await listRegistrations();
  } catch (err) {
    loadError = err instanceof Error ? err.message : "Could not load registrations.";
  }

  // Status tabs count within the current training/search; the list also applies the status.
  const scoped = applyFilters(all, { ...filters, status: undefined });
  const rows = filters.status ? scoped.filter((r) => r.status === filters.status) : scoped;
  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const page = Math.min(pages, Math.max(1, Number(filters.page) || 1));
  const visible = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const isFiltered = Boolean(filters.q || filters.training || filters.status);

  return (
    <div className="min-h-dvh bg-canvas">
      <TopBar username={username} exportHref={`/admin/export${queryString({ ...filters, page: undefined })}`} />

      <main className="mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 lg:pt-8">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-[28px]">Registrations</h1>
          <p className="mt-1 text-sm text-muted">Everyone who clicked “Register now” on the website, newest first.</p>
        </div>

        {loadError && (
          <p role="alert" className="mb-6 rounded-xl bg-red-50 p-4 text-sm text-red-700 ring-1 ring-red-200">
            {loadError}
          </p>
        )}

        <StatTiles all={all} />

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
          <section aria-label="Registrations list" className="min-w-0">
            <StatusTabs scoped={scoped} filters={filters} />
            <Toolbar filters={filters} all={all} />

            <div className="mb-3 mt-5 flex items-center justify-between text-[13px] text-muted">
              <p>
                {rows.length} {rows.length === 1 ? "registration" : "registrations"}
                {isFiltered && ` (of ${all.length})`}
              </p>
              {pages > 1 && (
                <p>
                  Page {page} of {pages}
                </p>
              )}
            </div>

            {visible.length === 0 ? (
              <EmptyState filtered={isFiltered && all.length > 0} />
            ) : (
              <ul className="space-y-3">
                {visible.map((r) => (
                  <RegistrationCard key={r.id} r={r} filters={filters} />
                ))}
              </ul>
            )}

            {pages > 1 && <Pagination page={page} pages={pages} filters={filters} />}
          </section>

          <aside className="space-y-4 lg:sticky lg:top-24">
            <DailyChart all={all} />
            <ByTraining all={all} active={filters.training} />
          </aside>
        </div>
      </main>
    </div>
  );
}

/* ---------- data helpers (request-time, kept out of component bodies) ---------- */

function queryString(f: Filters) {
  const p = new URLSearchParams(Object.entries(f).filter((e): e is [string, string] => Boolean(e[1])));
  const s = p.toString();
  return s ? `?${s}` : "";
}

const href = (f: Filters) => `/admin${queryString(f)}`;

const dayKey = (d: Date | number) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(d); // YYYY-MM-DD

function computeStats(all: Registration[]) {
  const now = Date.now();
  const today = dayKey(now);
  const time = (r: Registration) => new Date(r.created_at).getTime();
  const last7 = all.filter((r) => time(r) > now - 7 * DAY).length;
  const prev7 = all.filter((r) => time(r) <= now - 7 * DAY && time(r) > now - 14 * DAY).length;
  const enrolled = all.filter((r) => r.status === "enrolled").length;
  const decided = all.filter((r) => r.status !== "new").length;
  return {
    total: all.length,
    today: all.filter((r) => dayKey(new Date(r.created_at)) === today).length,
    last7,
    trend: last7 - prev7,
    toCall: all.filter((r) => r.status === "new").length,
    enrolled,
    rate: decided ? Math.round((enrolled / decided) * 100) : null,
  };
}

function lastDays(all: Registration[], days: number) {
  const now = Date.now();
  const counts = new Map<string, number>();
  for (const r of all) {
    const k = dayKey(new Date(r.created_at));
    counts.set(k, (counts.get(k) ?? 0) + 1);
  }
  return Array.from({ length: days }, (_, i) => {
    const d = new Date(now - (days - 1 - i) * DAY);
    return {
      key: dayKey(d),
      label: new Intl.DateTimeFormat("en-GB", { timeZone: TZ, day: "numeric", month: "short" }).format(d),
      weekday: new Intl.DateTimeFormat("en-GB", { timeZone: TZ, weekday: "narrow" }).format(d),
      count: counts.get(dayKey(d)) ?? 0,
    };
  });
}

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.round(diff / 60000);
  if (min < 1) return "just now";
  if (min < 60) return `${min} min ago`;
  const h = Math.round(min / 60);
  if (h < 24) return `${h} h ago`;
  const d = Math.round(h / 24);
  if (d === 1) return "yesterday";
  if (d < 7) return `${d} days ago`;
  return new Intl.DateTimeFormat("en-GB", { timeZone: TZ, day: "numeric", month: "short" }).format(new Date(iso));
}

const fullDate = new Intl.DateTimeFormat("en-GB", { timeZone: TZ, dateStyle: "full", timeStyle: "short" });

/* ---------- layout ---------- */

function TopBar({ username, exportHref }: { username: string; exportHref: string }) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/admin" className="flex items-center gap-2.5">
          <Image src="/brand/rahba-mark.png" alt="" width={264} height={316} className="h-8 w-auto" />
          <span className="leading-tight">
            <span className="block text-[15px] font-semibold">Rahba</span>
            <span className="block text-[11.5px] text-muted">Admin</span>
          </span>
        </Link>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <a
            href={exportHref}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-ink px-3.5 text-sm font-medium text-white transition hover:bg-ink-soft"
          >
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Export Excel</span>
            <span className="sm:hidden">Excel</span>
          </a>
          <span className="mx-1 hidden h-6 w-px bg-line sm:block" />
          <span className="hidden items-center gap-2 text-sm text-ink-soft md:flex">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-soft text-[13px] font-semibold uppercase text-brand-deep">
              {username.charAt(0)}
            </span>
            {username}
          </span>
          <form action={logout}>
            <button
              aria-label="Log out"
              title="Log out"
              className="grid h-10 w-10 place-items-center rounded-xl text-muted transition hover:bg-surface hover:text-ink"
            >
              <LogOut className="h-[18px] w-[18px]" />
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}

function StatTiles({ all }: { all: Registration[] }) {
  const s = computeStats(all);
  const tiles = [
    { label: "Total registrations", value: s.total, icon: UsersRound, sub: `${s.today} today` },
    {
      label: "Last 7 days",
      value: s.last7,
      icon: CalendarDays,
      sub: s.trend === 0 ? "same as the week before" : `${s.trend > 0 ? "+" : ""}${s.trend} vs the week before`,
      trend: s.trend,
    },
    { label: "To call", value: s.toCall, icon: PhoneCall, sub: s.toCall ? "status “New”" : "all caught up", accent: s.toCall > 0 },
    { label: "Enrolled", value: s.enrolled, icon: BadgeCheck, sub: s.rate === null ? "no follow-ups yet" : `${s.rate}% of followed-up` },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {tiles.map((t) => (
        <div
          key={t.label}
          className={clsx(
            "rounded-[1.25rem] p-4 ring-1 sm:p-5",
            t.accent ? "bg-brand text-white ring-brand shadow-[var(--shadow-brand)]" : "bg-white ring-line",
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <p className={clsx("text-[13px]", t.accent ? "text-white/80" : "text-muted")}>{t.label}</p>
            <t.icon className={clsx("h-[18px] w-[18px] shrink-0", t.accent ? "text-white/80" : "text-brand")} />
          </div>
          <p className="mt-2 text-[32px] font-semibold leading-none tracking-tight">{t.value}</p>
          <p
            className={clsx(
              "mt-2 flex items-center gap-1 text-[12px]",
              t.accent ? "text-white/80" : t.trend && t.trend > 0 ? "text-emerald-700" : t.trend && t.trend < 0 ? "text-red-600" : "text-muted",
            )}
          >
            {t.trend !== undefined && t.trend > 0 && <TrendingUp className="h-3.5 w-3.5" />}
            {t.trend !== undefined && t.trend < 0 && <TrendingDown className="h-3.5 w-3.5" />}
            {t.sub}
          </p>
        </div>
      ))}
    </div>
  );
}

function StatusTabs({ scoped, filters }: { scoped: Registration[]; filters: Filters }) {
  const tabs = [
    { key: undefined, label: "All", count: scoped.length },
    ...STATUSES.map((s) => ({ key: s, label: statusLabels[s], count: scoped.filter((r) => r.status === s).length })),
  ];
  return (
    <nav aria-label="Filter by status" className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <div className="inline-flex gap-1 rounded-2xl bg-white p-1 ring-1 ring-line">
        {tabs.map((t) => {
          const active = filters.status === t.key;
          return (
            <Link
              key={t.label}
              href={href({ ...filters, status: t.key, page: undefined })}
              aria-current={active ? "page" : undefined}
              className={clsx(
                "inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-xl px-3.5 text-[13.5px] font-medium transition",
                active ? "bg-ink text-white" : "text-ink-soft hover:bg-surface",
              )}
            >
              {t.label}
              <span
                className={clsx(
                  "min-w-5 rounded-full px-1.5 text-center text-[11.5px] leading-5",
                  active ? "bg-white/20 text-white" : t.key === "new" && t.count ? "bg-brand text-white" : "bg-surface text-muted",
                )}
              >
                {t.count}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

function Toolbar({ filters, all }: { filters: Filters; all: Registration[] }) {
  const count = (slug: string) => all.filter((r) => r.training === slug).length;
  return (
    <form action="/admin" className="mt-3 flex flex-wrap items-center gap-2">
      {filters.status && <input type="hidden" name="status" value={filters.status} />}
      <label className="relative w-full sm:w-auto sm:min-w-[220px] sm:flex-[2]">
        <span className="sr-only">Search</span>
        <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          name="q"
          defaultValue={filters.q}
          placeholder="Search name, phone, area, note…"
          className="h-11 w-full rounded-xl bg-white ps-10 pe-3 text-sm outline-none ring-1 ring-line transition focus:ring-2 focus:ring-brand"
        />
      </label>
      <label className="min-w-0 flex-1 sm:min-w-[220px]">
        <span className="sr-only">Training</span>
        <select
          name="training"
          defaultValue={filters.training ?? ""}
          className="h-11 w-full min-w-0 rounded-xl bg-white px-3 text-sm ring-1 ring-line outline-none focus:ring-2 focus:ring-brand"
        >
          <option value="">All trainings</option>
          {trainings.map((t) => (
            <option key={t.slug} value={t.slug}>
              {t.title.en} ({count(t.slug)})
            </option>
          ))}
        </select>
      </label>
      <button className="h-11 rounded-xl bg-white px-4 text-sm font-medium ring-1 ring-line transition hover:bg-surface">Apply</button>
      {(filters.q || filters.training) && (
        <Link
          href={href({ status: filters.status })}
          className="inline-flex h-11 items-center gap-1 px-2 text-sm text-muted transition hover:text-ink"
        >
          <X className="h-4 w-4" /> Clear
        </Link>
      )}
    </form>
  );
}

function RegistrationCard({ r, filters }: { r: Registration; filters: Filters }) {
  const training = getTraining(r.training);
  const greeting = `السلام عليكم ${r.name}، معك مركز رحبة بخصوص تسجيلك في تكوين ${training?.title.ar ?? ""}.`;
  const wa = `https://wa.me/${r.phone.replace(/\D/g, "")}?text=${encodeURIComponent(greeting)}`;
  const details = [
    r.schedule && ["Schedule", r.schedule],
    r.age && ["Age", r.age],
    r.area && ["Area", r.area],
    r.level && ["Level", r.level],
  ].filter(Boolean) as [string, string][];

  return (
    <li
      className={clsx(
        "relative overflow-hidden rounded-[1.25rem] bg-white p-4 ring-1 ring-line transition sm:p-5",
        r.status === "new" && "ring-brand/30",
        r.status === "cancelled" && "opacity-60",
      )}
    >
      {r.status === "new" && <span aria-hidden className="absolute inset-y-0 start-0 w-1 bg-brand" />}
      <div className="flex items-start gap-3">
        <span
          aria-hidden
          className="hidden h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-soft text-[17px] font-semibold text-brand-deep sm:grid"
        >
          {r.name.trim().charAt(0)}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
            <div className="min-w-0">
              <p className="text-[16px] font-semibold leading-snug">
                <bdi>{r.name}</bdi>
              </p>
              <p className="mt-0.5 text-[12.5px] text-muted">
                <time dateTime={r.created_at} title={fullDate.format(new Date(r.created_at))}>
                  {timeAgo(r.created_at)}
                </time>
                {r.lang && ` · site in ${r.lang === "ar" ? "Arabic" : "English"}`}
              </p>
            </div>
            <StatusSelect id={r.id} status={r.status} />
          </div>

          <Link
            href={href({ ...filters, training: r.training, page: undefined })}
            className="mt-2.5 inline-flex max-w-full items-center rounded-full bg-brand-soft px-3 py-1 text-[12.5px] font-medium text-brand-deep transition hover:bg-brand-tint"
          >
            <span className="truncate">{training?.title.en ?? r.training}</span>
          </Link>

          {details.length > 0 && (
            <dl className="mt-3 flex flex-wrap gap-1.5 text-[12.5px]">
              {details.map(([k, v]) => (
                <div key={k} className="flex gap-1 rounded-lg bg-surface px-2.5 py-1">
                  <dt className="text-muted">{k}</dt>
                  <dd className="font-medium text-ink-soft">
                    <bdi>{v}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {r.message && (
            <p className="mt-3 flex gap-2 rounded-xl bg-canvas p-3 text-[13.5px] text-ink-soft ring-1 ring-line" dir="auto">
              <MessageSquareText className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
              <span className="min-w-0 break-words">{r.message}</span>
            </p>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <a
              href={`tel:${r.phone}`}
              className="inline-flex h-9 items-center gap-2 rounded-xl bg-surface px-3.5 text-[13px] font-medium transition hover:bg-line"
              dir="ltr"
            >
              <Phone className="h-4 w-4" /> {formatPhone(r.phone)}
            </a>
            <a
              href={wa}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center gap-2 rounded-xl bg-[#e9f9ef] px-3.5 text-[13px] font-medium text-[#128c4a] transition hover:bg-[#d6f3e1]"
            >
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp
            </a>
            <NotesEditor id={r.id} notes={r.notes} />
          </div>
        </div>
      </div>
    </li>
  );
}

/** +212612345678 → +212 6 12 34 56 78 */
function formatPhone(p: string) {
  const m = p.match(/^\+212(\d)(\d{2})(\d{2})(\d{2})(\d{2})$/);
  return m ? `+212 ${m[1]} ${m[2]} ${m[3]} ${m[4]} ${m[5]}` : p;
}

function Pagination({ page, pages, filters }: { page: number; pages: number; filters: Filters }) {
  const link = "inline-flex h-10 items-center gap-1 rounded-xl bg-white px-4 text-sm font-medium ring-1 ring-line transition hover:bg-surface";
  return (
    <nav aria-label="Pages" className="mt-6 flex items-center justify-between">
      {page > 1 ? (
        <Link href={href({ ...filters, page: String(page - 1) })} className={link}>
          <ChevronLeft className="h-4 w-4" /> Newer
        </Link>
      ) : (
        <span />
      )}
      <span className="text-[13px] text-muted">
        {page} / {pages}
      </span>
      {page < pages ? (
        <Link href={href({ ...filters, page: String(page + 1) })} className={link}>
          Older <ChevronRight className="h-4 w-4" />
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}

function EmptyState({ filtered }: { filtered: boolean }) {
  return (
    <div className="grid place-items-center rounded-[1.25rem] bg-white px-6 py-14 text-center ring-1 ring-line">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-surface text-muted">
        <Inbox className="h-5 w-5" />
      </span>
      <p className="mt-4 font-medium">{filtered ? "No registration matches these filters" : "No registrations yet"}</p>
      <p className="mt-1 max-w-xs text-sm text-muted">
        {filtered ? "Try another status, training or search." : "They will appear here as soon as someone registers on the website."}
      </p>
      {filtered && (
        <Link href="/admin" className="mt-4 text-sm font-medium text-brand-deep underline-offset-4 hover:underline">
          Show all registrations
        </Link>
      )}
    </div>
  );
}

/* ---------- insights ---------- */

function DailyChart({ all }: { all: Registration[] }) {
  const days = lastDays(all, 14);
  const max = Math.max(1, ...days.map((d) => d.count));
  const total = days.reduce((n, d) => n + d.count, 0);
  return (
    <div className="rounded-[1.25rem] bg-white p-5 ring-1 ring-line">
      <div className="flex items-baseline justify-between">
        <h2 className="text-[15px] font-semibold">Last 14 days</h2>
        <p className="text-[12.5px] text-muted">{total} registrations</p>
      </div>
      <div
        role="img"
        aria-label={`Registrations per day over the last 14 days: ${days.map((d) => `${d.label} ${d.count}`).join(", ")}`}
        className="mt-5 flex h-28 items-end gap-1.5"
      >
        {days.map((d, i) => {
          const isToday = i === days.length - 1;
          return (
            <div key={d.key} className="group relative flex h-full flex-1 flex-col items-center justify-end gap-1.5">
              <span className="text-[10.5px] font-medium text-ink-soft opacity-0 transition group-hover:opacity-100">{d.count}</span>
              <span
                title={`${d.label}: ${d.count}`}
                className={clsx("w-full rounded-t-[4px]", d.count ? (isToday ? "bg-brand-deep" : "bg-brand") : "bg-line")}
                style={{ height: d.count ? `${Math.max(8, (d.count / max) * 100)}%` : "3px" }}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex gap-1.5 text-center text-[10.5px] text-muted">
        {days.map((d, i) => (
          <span key={d.key} className={clsx("flex-1", i === days.length - 1 && "font-semibold text-ink")}>
            {d.weekday}
          </span>
        ))}
      </div>
      <div className="mt-1 flex justify-between text-[11px] text-muted">
        <span>{days[0].label}</span>
        <span>Today</span>
      </div>
    </div>
  );
}

function ByTraining({ all, active }: { all: Registration[]; active?: string }) {
  const rows = trainings
    .map((t) => ({ slug: t.slug, title: t.title.en, count: all.filter((r) => r.training === t.slug).length }))
    .filter((t) => t.count > 0)
    .sort((a, b) => b.count - a.count);
  const max = Math.max(1, ...rows.map((r) => r.count));
  return (
    <div className="rounded-[1.25rem] bg-white p-5 ring-1 ring-line">
      <h2 className="text-[15px] font-semibold">By training</h2>
      {rows.length === 0 ? (
        <p className="mt-3 text-sm text-muted">No registrations yet.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {rows.map((t) => (
            <li key={t.slug}>
              <Link
                href={active === t.slug ? "/admin" : href({ training: t.slug })}
                className={clsx("group block rounded-lg", active === t.slug && "font-semibold")}
              >
                <div className="flex items-baseline justify-between gap-3 text-[13px]">
                  <span className="truncate text-ink-soft group-hover:text-ink">{t.title}</span>
                  <span className="shrink-0 font-semibold tabular-nums">{t.count}</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-surface">
                  <div
                    className={clsx("h-full rounded-full", active === t.slug ? "bg-brand-deep" : "bg-brand group-hover:bg-brand-deep")}
                    style={{ width: `${(t.count / max) * 100}%` }}
                  />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function SetupNotice() {
  const missing = [
    !process.env.SUPABASE_URL && "SUPABASE_URL",
    !(process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY) && "SUPABASE_SECRET_KEY",
    (process.env.ADMIN_USERNAME ?? "").trim().length < 3 && "ADMIN_USERNAME (3+ characters)",
    (process.env.ADMIN_PASSWORD ?? "").length < 8 && "ADMIN_PASSWORD (8+ characters)",
  ].filter(Boolean);
  return (
    <div className="mx-auto mt-24 max-w-md rounded-[1.6rem] bg-white p-8 ring-1 ring-line">
      <h1 className="text-xl font-semibold">Admin not set up yet</h1>
      <p className="mt-2 text-sm text-muted">Add these environment variables (in Vercel: Project → Settings → Environment Variables), then redeploy:</p>
      <ul className="mt-4 space-y-1.5 text-sm font-medium">
        {missing.map((m) => (
          <li key={String(m)} className="rounded-lg bg-canvas px-3 py-2 font-mono text-[13px]">
            {m}
          </li>
        ))}
      </ul>
    </div>
  );
}
