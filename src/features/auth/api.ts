import apiClient from "../../lib/apiClient";
import type { LoginPayload, LoginResponse } from "./types";

export async function loginApi(payload: LoginPayload) {
  const { data } = await apiClient.post<LoginResponse>("/auth/login", payload);
  return data;
}
