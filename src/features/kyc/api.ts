import apiClient from "../../lib/apiClient";
import type { Kyc } from "./types";

export async function fetchKycByUserId(userId: number) {
  const { data } = await apiClient.get(`/kyc`, { params: { userId } });
  const arr = Array.isArray(data) ? data : [];
  return arr.length ? (arr[0] as Kyc) : null;
}

export async function upsertKyc(kyc: Kyc) {
  if (kyc.id) {
    const { data } = await apiClient.put(`/kyc/${kyc.id}`, kyc);
    return data as Kyc;
  } else {
    const { data } = await apiClient.post(`/kyc`, kyc);
    return data as Kyc;
  }
}
