import type { Registration } from "@/lib/registrations";

export type Filters = { training?: string; status?: string; q?: string; page?: string };

/** Dashboard + Excel export filters: training, status, and a search over name / area / message / note / phone. */
export function applyFilters(list: Registration[], f: Filters) {
  const q = f.q?.toLowerCase();
  const digits = q?.replace(/\D/g, "");
  return list.filter(
    (r) =>
      (!f.training || r.training === f.training) &&
      (!f.status || r.status === f.status) &&
      (!q ||
        [r.name, r.area, r.message, r.notes].some((v) => v?.toLowerCase().includes(q)) ||
        // phone search ignores spaces / +212 vs 0 prefix
        (digits && digits.length >= 3 && r.phone.replace(/\D/g, "").includes(digits.replace(/^0/, "")))),
  );
}
