import apiClient from "../../lib/apiClient";
import type { Client } from "./types";

export async function fetchClients() {
  const { data } = await apiClient.get<Client[]>("/users", { params: { role: "USER" } });
  return data;
}

