import apiClient from "../../lib/apiClient";
import type { Profile } from "./types";

function normalizeProfile(p: any): Profile {
  return {
    id: p.id,
    userId: p.userId,
    firstName: p.firstName ?? "",
    middleName: p.middleName ?? "",
    lastName: p.lastName ?? p.lastLastName ?? "",
    dateOfBirth: p.dateOfBirth ?? "",
    addresses: p.addresses ?? [],
    emails: p.emails ?? [],
    phones: p.phones ?? [],
    employment: p.employment ?? [],
    documents: p.documents ?? {},
  };
}

function toServerProfile(p: Profile) {
  return { ...p, lastLastName: p.lastName };
}

export async function fetchProfileByUserId(userId: number) {
  const { data } = await apiClient.get("/profiles", { params: { userId } });
  const arr = Array.isArray(data) ? data : [];
  return arr.length ? normalizeProfile(arr[0]) : null;
}

export async function upsertProfile(profile: Profile) {
  if (profile.id) {
    const { data } = await apiClient.put(`/profiles/${profile.id}`, toServerProfile(profile));
    return normalizeProfile(data);
  } else {
    const { data } = await apiClient.post(`/profiles`, toServerProfile(profile));
    return normalizeProfile(data);
  }
}
