import { useMutation, useQueryClient } from "@tanstack/react-query";
import { upsertKyc } from "./api";
import type { Kyc } from "./types";
import { useToast } from "../../components/ToastProvider";

export function useUpsertKycMutation(userId: number) {
  const qc = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: (k: Kyc) => upsertKyc(k),
    onSuccess: (data) => {
      qc.setQueryData(["kyc", userId], data);
      showToast({ type: "success", message: "KYC saved successfully" });
    },
  });
}
