import { useQuery } from "@tanstack/react-query";
import { fetchKycByUserId } from "./api";

export function useKycQuery(userId: number) {
  return useQuery({ queryKey: ["kyc", userId], queryFn: () => fetchKycByUserId(userId) });
}

