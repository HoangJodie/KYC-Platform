import { useMutation } from "@tanstack/react-query";
import { loginApi } from "./api";
import type { LoginPayload, LoginResponse } from "./types";

export function useLoginMutation() {
  return useMutation<LoginResponse, unknown, LoginPayload>({ mutationFn: loginApi });
}

