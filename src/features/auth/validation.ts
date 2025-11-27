import { z } from "zod";

export const loginSchema = z.object({
  username: z.string().min(8, "Username must be 8-10 characters").max(10, "Username must be 8-10 characters"),
  password: z
    .string()
    .min(12, "Password must be 12-16 characters")
    .max(16, "Password must be 12-16 characters")
    .regex(/[a-zA-Z]/, "Must include letters")
    .regex(/[0-9]/, "Must include digits")
    .regex(/[@#&!]/, "Must include one of @,#,&,!")
});

export type LoginForm = z.infer<typeof loginSchema>;

