import { z } from "zod";

export const moneySchema = z.object({ id: z.number().optional(), type: z.string(), amount: z.number().min(0) });

export const kycSchema = z.object({
  id: z.number().optional(),
  userId: z.number(),
  incomes: z.array(moneySchema),
  assets: z.array(moneySchema),
  liabilities: z.array(moneySchema),
  sourcesOfWealth: z.array(moneySchema),
  experience: z.enum(["<5", ">5<10", ">10"] as const),
  riskTolerance: z.enum(["10", "30", "ALL_IN"] as const),
  netWorth: z.number(),
});

export type KycForm = z.infer<typeof kycSchema>;

export function kycDefaultValues(userId: number): KycForm {
  return {
    userId,
    incomes: [],
    assets: [],
    liabilities: [],
    sourcesOfWealth: [],
    experience: "<5",
    riskTolerance: "10",
    netWorth: 0,
  };
}

