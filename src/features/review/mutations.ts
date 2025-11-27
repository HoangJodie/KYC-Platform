import { useMutation, useQueryClient } from "@tanstack/react-query";
import { approveReview, rejectReview, submitReview } from "./api";
import { useToast } from "../../components/ToastProvider";

export function useApproveReviewMutation() {
  const qc = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: (id: number) => approveReview(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["reviews"] });
      showToast({ type: "success", message: "Review approved" });
    },
  });
}

export function useRejectReviewMutation() {
  const qc = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: (id: number) => rejectReview(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["reviews"] });
      showToast({ type: "success", message: "Review rejected" });
    },
  });
}

export function useSubmitReviewMutation(userId: number) {
  const { showToast } = useToast();

  return useMutation({
    mutationFn: () => submitReview(userId),
    onSuccess: () => {
      showToast({ type: "success", message: "Submitted for review" });
    },
  });
}
