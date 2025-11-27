import { useMemo } from "react";
import type { UseFormReturn } from "react-hook-form";
import type { ProfileForm } from "./validation";
import { calcAgeFromDob } from "../../utils/date";

export function useProfileAge(form: UseFormReturn<ProfileForm>) {
  const dob = form.watch("dateOfBirth");
  return useMemo(() => calcAgeFromDob(dob), [dob]);
}

