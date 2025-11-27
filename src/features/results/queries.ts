import { useQuery } from "@tanstack/react-query";
import { fetchResults } from "./api";

export function useResultsQuery() {
  return useQuery({ queryKey: ["results"], queryFn: fetchResults });
}

