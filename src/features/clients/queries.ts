import { useQuery } from "@tanstack/react-query";
import { fetchClients } from "./api";

export function useClientsQuery() {
  return useQuery({ queryKey: ["clients"], queryFn: fetchClients });
}

