import { useEffect, useMemo } from "react";
import type { UseFormReturn } from "react-hook-form";
import type { KycForm } from "./validation";

export function useAutoNetWorth(form: UseFormReturn<KycForm>) {
  const incomes = form.watch("incomes");
  const assets = form.watch("assets");
  const liabilities = form.watch("liabilities");
  const sources = form.watch("sourcesOfWealth");

  const net = useMemo(() => {
    const sum = (arr: { amount: number }[]) => (arr ?? []).reduce((a, b) => a + (Number(b.amount) || 0), 0);
    return sum(incomes) + sum(assets) + sum(liabilities) + sum(sources);
  }, [incomes, assets, liabilities, sources]);

  useEffect(() => {
    form.setValue("netWorth", net);
  }, [net]);

  return net;
}

