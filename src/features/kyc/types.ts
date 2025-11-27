export type MoneyEntry<T extends string> = { id?: number; type: T; amount: number };

export type IncomeType = "SALARY" | "INVESTMENT" | "OTHERS";
export type AssetType = "BOND" | "LIQUIDITY" | "REAL_ESTATE" | "OTHERS";
export type LiabilityType = "PERSONAL_LOAN" | "REAL_ESTATE_LOAN" | "OTHERS";
export type SowlType = "INHERITANCE" | "DONATION";

export type Kyc = {
  id?: number;
  userId: number;
  incomes: MoneyEntry<IncomeType>[];
  assets: MoneyEntry<AssetType>[];
  liabilities: MoneyEntry<LiabilityType>[];
  sourcesOfWealth: MoneyEntry<SowlType>[];
  experience: "<5" | ">5<10" | ">10";
  riskTolerance: "10" | "30" | "ALL_IN";
  netWorth: number;
};

