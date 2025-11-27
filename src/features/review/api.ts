import apiClient from "../../lib/apiClient";
import type { Review } from "./types";

export async function fetchReviews() {
  const { data } = await apiClient.get<Review[]>("/reviews");
  return data;
}

export async function approveReview(id: number) {
  const { data } = await apiClient.post(`/reviews/${id}/approve`);
  return data;
}

export async function rejectReview(id: number) {
  const { data } = await apiClient.post(`/reviews/${id}/reject`);
  return data;
}

export async function submitReview(userId: number) {
  const { data } = await apiClient.post(`/reviews`, { userId, status: "PENDING", submittedAt: new Date().toISOString() });
  return data;
}

