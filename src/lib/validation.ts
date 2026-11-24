import { z } from "zod";

/** Accepts Moroccan mobiles/landlines 05/06/07, with or without +212 / 00212 — same rule as the server action. */
export const isMoroccanPhone = (raw: string) => {
  const digits = raw.replace(/[^\d+]/g, "").replace(/^00/, "+");
  return /^\+212[5-7]\d{8}$/.test(digits) || /^0[5-7]\d{8}$/.test(digits);
};

export type RegisterErrors = Record<"name" | "phone" | "training" | "consent", string>;

/** Client-side schema (the server action re-validates everything). */
export const registerSchema = (e: RegisterErrors, trainingSlugs: string[]) =>
  z.object({
    training: z.string().refine((v) => trainingSlugs.includes(v), e.training),
    name: z.string().trim().min(3, e.name).max(100, e.name),
    phone: z.string().trim().refine(isMoroccanPhone, e.phone),
    age: z.string().optional(),
    area: z.string().max(80).optional(),
    schedule: z.string().optional(),
    level: z.string().optional(),
    message: z.string().max(1000).optional(),
    consent: z.boolean().refine((v) => v, e.consent),
  });

export type RegisterValues = z.infer<ReturnType<typeof registerSchema>>;
