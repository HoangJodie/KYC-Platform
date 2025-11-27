import { useMutation, useQueryClient } from "@tanstack/react-query";
import { upsertProfile } from "./api";
import type { Profile } from "./types";
import { useToast } from "../../components/ToastProvider";

export function useUpsertProfileMutation(userId: number) {
  const qc = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: (p: Profile) => upsertProfile(p),
    onSuccess: (data) => {
      qc.setQueryData(["profile", userId], data);
      showToast({ type: "success", message: "Profile saved successfully" });
    },
  });
}
