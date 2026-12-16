import { isAdmin } from "@/lib/admin-session";
import { listRegistrations } from "@/lib/registrations";
import { getTraining } from "@/lib/trainings";
import { applyFilters } from "../filters";

/** CSV export of the registrations (with the dashboard's filters). Opens in Excel / Google Sheets, Arabic included. */
export async function GET(request: Request) {
  if (!(await isAdmin())) return new Response("Unauthorized", { status: 401 });

  const params = new URL(request.url).searchParams;

  const rows = applyFilters(await listRegistrations(), {
    training: params.get("training") || undefined,
    status: params.get("status") || undefined,
    q: params.get("q")?.trim() || undefined,
  });

  const header = ["Date", "Name", "Phone", "Training", "Schedule", "Age", "Area", "Level", "Message", "Status", "Notes", "Site language"];
  // Quote every cell; neutralise spreadsheet formulas (=, +, -, @) in free text typed into the form.
  const quote = (s: string) => `"${s.replace(/"/g, '""')}"`;
  const cell = (v: unknown) => {
    const s = String(v ?? "");
    return quote(/^[=+\-@]/.test(s) ? `'${s}` : s);
  };
  const phoneCell = (v: string) => quote(v); // already normalised server-side to +212XXXXXXXXX
  const lines = rows.map((r) =>
    [
      new Date(r.created_at).toLocaleString("en-GB", { timeZone: "Africa/Casablanca" }),
      r.name,
      r.phone,
      getTraining(r.training)?.title.en ?? r.training,
      r.schedule,
      r.age,
      r.area,
      r.level,
      r.message,
      r.status,
      r.notes,
      r.lang,
    ]
      .map((v, i) => (i === 2 ? phoneCell(String(v)) : cell(v)))
      .join(","),
  );

  // BOM so Excel reads the file as UTF-8 (Arabic names).
  const csv = "\uFEFF" + [header.map(cell).join(","), ...lines].join("\r\n");
  const date = new Date().toISOString().slice(0, 10);
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="rahba-registrations-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
