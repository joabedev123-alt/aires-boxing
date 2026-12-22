import { z } from "zod";

export const experienceKeys = ["none", "beginner", "intermediate", "advanced", "competitive"] as const;
export const goalKeys = ["learn", "fitness", "technique", "confidence", "athletic", "other"] as const;
export const methodKeys = ["phone", "sms", "email"] as const;

// As mensagens são chaves de tradução (form.errors.*)
const text = (max: number) => z.string().trim().min(1, "required").max(max, "long");
const phone = z.string().trim().regex(/^[+()\d\s.-]{7,20}$/, "phone");
const base = {
  fullName: text(100),
  email: z.string().trim().max(150, "long").pipe(z.email("email")),
  message: text(2000),
  consent: z.boolean().refine(Boolean, "consent"),
  website: z.string().max(200).optional(), // honeypot
};

export const contactSchema = z.object({
  ...base,
  phone,
  experience: z.enum(experienceKeys, "required"),
  goal: z.enum(goalKeys, "required"),
  method: z.enum(methodKeys, "required"),
});

export const partnershipSchema = z.object({
  ...base,
  organization: text(150),
  phone: phone.or(z.literal("")),
  interest: text(80),
});

export const schemas = { contact: contactSchema, partnerships: partnershipSchema };
export type FormKind = keyof typeof schemas;
