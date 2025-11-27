import apiClient from "../../lib/apiClient";
import type { Result } from "./types";

export async function fetchResults() {
  const { data } = await apiClient.get<Result[]>("/results");
  return data;
}

