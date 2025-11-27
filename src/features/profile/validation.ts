import { z } from "zod";

export const addressSchema = z.object({
  id: z.number().optional(),
  country: z.string().min(1, "Required"),
  city: z.string().min(1, "Required"),
  street: z.string().min(1, "Required"),
  postalCode: z.string().optional(),
  type: z.enum(["MAILING", "WORK"] as const),
});

export const emailSchema = z.object({
  id: z.number().optional(),
  email: z.string().email("Invalid email"),
  type: z.enum(["WORK", "PERSONAL"] as const),
  preferred: z.boolean(),
});

export const phoneSchema = z.object({
  id: z.number().optional(),
  number: z.string().min(1, "Required"),
  type: z.enum(["WORK", "PERSONAL"] as const),
  preferred: z.boolean(),
});

export const employmentSchema = z
  .object({
    id: z.number().optional(),
    name: z.string().min(1, "Required"),
    fromYear: z.number().min(1900).max(2100),
    toYear: z.number().optional(),
  })
  .refine((e) => !e.toYear || e.toYear > e.fromYear, {
    message: "To Year must be greater than From Year",
    path: ["toYear"],
  });

export const documentsSchema = z.object({
  passportFile: z.string().nullable().optional(),
  nationalIdFile: z.string().nullable().optional(),
  driverLicenseFile: z.string().nullable().optional(),
});

export const profileSchema = z
  .object({
    id: z.number().optional(),
    userId: z.number(),
    firstName: z.string().min(1, "Required"),
    middleName: z.string().optional(),
    lastName: z.string().min(1, "Required"),
    dateOfBirth: z.string().min(1, "Required"),
    addresses: z.array(addressSchema).min(1, "At least one address"),
    emails: z.array(emailSchema).min(1, "At least one email"),
    phones: z.array(phoneSchema).min(1, "At least one phone"),
    employment: z.array(employmentSchema),
    documents: documentsSchema,
  })
  .refine((p) => {
    const d = p.documents || {};
    return Boolean(d.passportFile || d.nationalIdFile || d.driverLicenseFile);
  }, {
    message: "At least one document is required",
    path: ["documents"],
  });

export type ProfileForm = z.infer<typeof profileSchema>;

export function profileDefaultValues(userId: number): ProfileForm {
  return {
    userId,
    firstName: "",
    middleName: "",
    lastName: "",
    dateOfBirth: "",
    addresses: [
      { country: "", city: "", street: "", postalCode: "", type: "MAILING" },
    ],
    emails: [ { email: "", type: "WORK", preferred: true } ],
    phones: [ { number: "", type: "PERSONAL", preferred: true } ],
    employment: [],
    documents: { passportFile: null, nationalIdFile: null, driverLicenseFile: null },
  };
}

