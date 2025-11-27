import { useQuery } from "@tanstack/react-query";
import { fetchReviews } from "./api";

export function useReviewsQuery() {
  return useQuery({ queryKey: ["reviews"], queryFn: fetchReviews });
}

