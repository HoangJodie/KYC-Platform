import { useQuery } from "@tanstack/react-query";
import { fetchProfileByUserId } from "./api";

export function useProfileQuery(userId: number) {
  return useQuery({ queryKey: ["profile", userId], queryFn: () => fetchProfileByUserId(userId) });
}

