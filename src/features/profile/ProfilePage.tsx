import { useParams, Link } from "react-router-dom";
import type { Profile } from "./types";
import { useProfileQuery } from "./queries";
import { useUpsertProfileMutation } from "./mutations";
import { useAppSelector } from "../../store";
import { useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Input, Select, Checkbox, Card, FormError } from "../../components/ui";
import { profileSchema, type ProfileForm, profileDefaultValues } from "./validation";
import { useProfileAge } from "./hooks";
import { useBase64File } from "../../hooks/useBase64File";


export default function ProfilePage() {
  const params = useParams();
  const viewUserId = Number(params.userId);
  const { user } = useAppSelector((s) => s.auth);
  const isOfficer = user?.role === "OFFICER";
  const isOwnProfile = user?.id === viewUserId;
  const readOnly = isOfficer || !isOwnProfile;

  const { data: profile, isLoading } = useProfileQuery(viewUserId);

  const form = useForm<ProfileForm>({ resolver: zodResolver(profileSchema), defaultValues: profileDefaultValues(viewUserId), mode: "onBlur" });

  const addrArray = useFieldArray({ control: form.control, name: "addresses" });
  const emailArray = useFieldArray({ control: form.control, name: "emails" });
  const phoneArray = useFieldArray({ control: form.control, name: "phones" });
  const empArray = useFieldArray({ control: form.control, name: "employment" });

  useEffect(() => {
    if (profile) form.reset(profile);
  }, [profile]);

  const mutation = useUpsertProfileMutation(viewUserId);

  const age = useProfileAge(form);

  const toBase64 = useBase64File();
  const onFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
    key: "passportFile" | "nationalIdFile" | "driverLicenseFile"
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const data = await toBase64(file);
    form.setValue(`documents.${key}` as any, data);
  };

  const onSubmit = (values: ProfileForm) => mutation.mutate(values as Profile);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Profile</h1>
        {!readOnly && (
          <Link className="text-blue-600" to={`/kyc/${viewUserId}`}>Go to KYC</Link>
        )}
      </div>

      {isLoading && <p>Loading...</p>}
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* Basic Information */}
        <Card>
          <h2 className="font-semibold mb-3">Basic Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm">First name</label>
              <Input disabled={readOnly} {...form.register("firstName")} />
              <FormError error={form.formState.errors.firstName?.message} />
            </div>
            <div>
              <label className="block text-sm">Middle name</label>
              <Input disabled={readOnly} {...form.register("middleName")} />
            </div>
            <div>
              <label className="block text-sm">Last name</label>
              <Input disabled={readOnly} {...form.register("lastName")} />
              <FormError error={form.formState.errors.lastName?.message} />
            </div>
            <div>
              <label className="block text-sm">Date of Birth</label>
              <Input type="date" disabled={readOnly} {...form.register("dateOfBirth")} />
              <FormError error={form.formState.errors.dateOfBirth?.message} />
            </div>
            <div>
              <label className="block text-sm">Age</label>
              <Input value={age ?? ""} readOnly className="bg-gray-50" />
            </div>
          </div>
        </Card>

        {/* Addresses */}
        <Card>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold">Addresses</h2>
            {!readOnly && (
              <Button variant="link" onClick={() => addrArray.append({ country: "", city: "", street: "", postalCode: "", type: "MAILING" })}>Add</Button>
            )}
          </div>
          <div className="space-y-3">
            {addrArray.fields.map((f, idx) => (
              <div key={f.id} className="grid grid-cols-1 md:grid-cols-5 gap-2 items-end">
                <div>
                  <label className="block text-sm">Country</label>
                  <Input disabled={readOnly} {...form.register(`addresses.${idx}.country` as const)} />
                  <FormError error={(form.formState.errors.addresses?.[idx] as any)?.country?.message} />
                </div>
                <div>
                  <label className="block text-sm">City</label>
                  <Input disabled={readOnly} {...form.register(`addresses.${idx}.city` as const)} />
                  <FormError error={(form.formState.errors.addresses?.[idx] as any)?.city?.message} />
                </div>
                <div>
                  <label className="block text-sm">Street</label>
                  <Input disabled={readOnly} {...form.register(`addresses.${idx}.street` as const)} />
                  <FormError error={(form.formState.errors.addresses?.[idx] as any)?.street?.message} />
                </div>
                <div>
                  <label className="block text-sm">Postal Code</label>
                  <Input disabled={readOnly} {...form.register(`addresses.${idx}.postalCode` as const)} />
                </div>
                <div>
                  <label className="block text-sm">Type</label>
                  <Select disabled={readOnly} {...form.register(`addresses.${idx}.type` as const)}>
                    <option value="MAILING">Mailing</option>
                    <option value="WORK">Work</option>
                  </Select>
                </div>
                {!readOnly && (
                  <div className="col-span-full">
                    <Button variant="link" className="text-red-600" onClick={() => addrArray.remove(idx)}>Remove</Button>
                  </div>
                )}
              </div>
            ))}
          </div>
          <FormError error={(form.formState.errors.addresses as any)?.message} />
        </Card>

        {/* Emails */}
        <Card>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold">Emails</h2>
            {!readOnly && (
              <Button variant="link" onClick={() => emailArray.append({ email: "", type: "WORK", preferred: false })}>Add</Button>
            )}
          </div>
          <div className="space-y-3">
            {emailArray.fields.map((f, idx) => (
              <div key={f.id} className="grid grid-cols-1 md:grid-cols-4 gap-2 items-end">
                <div>
                  <label className="block text-sm">Email</label>
                  <Input disabled={readOnly} {...form.register(`emails.${idx}.email` as const)} />
                  <FormError error={(form.formState.errors.emails?.[idx] as any)?.email?.message} />
                </div>
                <div>
                  <label className="block text-sm">Type</label>
                  <Select disabled={readOnly} {...form.register(`emails.${idx}.type` as const)}>
                    <option value="WORK">Work</option>
                    <option value="PERSONAL">Personal</option>
                  </Select>
                </div>
                <Checkbox className="mt-6" disabled={readOnly} {...form.register(`emails.${idx}.preferred` as const)}>
                  Preferred
                </Checkbox>
                {!readOnly && (
                  <div>
                    <Button variant="link" className="text-red-600" onClick={() => emailArray.remove(idx)}>Remove</Button>
                  </div>
                )}
              </div>
            ))}
          </div>
          <FormError error={(form.formState.errors.emails as any)?.message} />
        </Card>

        {/* Phones */}
        <Card>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold">Phones</h2>
            {!readOnly && (
              <Button variant="link" onClick={() => phoneArray.append({ number: "", type: "PERSONAL", preferred: false })}>Add</Button>
            )}
          </div>
          <div className="space-y-3">
            {phoneArray.fields.map((f, idx) => (
              <div key={f.id} className="grid grid-cols-1 md:grid-cols-4 gap-2 items-end">
                <div>
                  <label className="block text-sm">Number</label>
                  <Input disabled={readOnly} {...form.register(`phones.${idx}.number` as const)} />
                  <FormError error={(form.formState.errors.phones?.[idx] as any)?.number?.message} />
                </div>
                <div>
                  <label className="block text-sm">Type</label>
                  <Select disabled={readOnly} {...form.register(`phones.${idx}.type` as const)}>
                    <option value="WORK">Work</option>
                    <option value="PERSONAL">Personal</option>
                  </Select>
                </div>
                <Checkbox className="mt-6" disabled={readOnly} {...form.register(`phones.${idx}.preferred` as const)}>
                  Preferred
                </Checkbox>
                {!readOnly && (
                  <div>
                    <Button variant="link" className="text-red-600" onClick={() => phoneArray.remove(idx)}>Remove</Button>
                  </div>
                )}
              </div>
            ))}
          </div>
          <FormError error={(form.formState.errors.phones as any)?.message} />
        </Card>

        {/* Employment */}
        <Card>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold">Occupation and Employment</h2>
            {!readOnly && (
              <Button variant="link" onClick={() => empArray.append({ name: "", fromYear: new Date().getFullYear(), toYear: undefined })}>Add</Button>
            )}
          </div>
          <div className="space-y-3">
            {empArray.fields.map((f, idx) => (
              <div key={f.id} className="grid grid-cols-1 md:grid-cols-4 gap-2 items-end">
                <div>
                  <label className="block text-sm">Name</label>
                  <Input disabled={readOnly} {...form.register(`employment.${idx}.name` as const)} />
                  <FormError error={(form.formState.errors.employment?.[idx] as any)?.name?.message} />
                </div>
                <div>
                  <label className="block text-sm">From Year</label>
                  <Input type="number" disabled={readOnly} {...form.register(`employment.${idx}.fromYear`, { valueAsNumber: true })} />
                </div>
                <div>
                  <label className="block text-sm">To Year</label>
                  <Input type="number" disabled={readOnly} {...form.register(`employment.${idx}.toYear`, { valueAsNumber: true })} />
                  <FormError error={(form.formState.errors.employment?.[idx] as any)?.toYear?.message} />
                </div>
                {!readOnly && (
                  <div>
                    <Button variant="link" className="text-red-600" onClick={() => empArray.remove(idx)}>Remove</Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Documents */}
        <Card>
          <h2 className="font-semibold mb-3">Identification Documents</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm">Passport</label>
              {readOnly ? (
                <p className="text-sm mt-2">{form.getValues("documents.passportFile") ? "Uploaded" : "Not uploaded"}</p>
              ) : (
                <input type="file" accept="image/*,.pdf" onChange={(e) => onFileChange(e, "passportFile")} className="mt-1 w-full" />
              )}
            </div>
            <div>
              <label className="block text-sm">National ID</label>
              {readOnly ? (
                <p className="text-sm mt-2">{form.getValues("documents.nationalIdFile") ? "Uploaded" : "Not uploaded"}</p>
              ) : (
                <input type="file" accept="image/*,.pdf" onChange={(e) => onFileChange(e, "nationalIdFile")} className="mt-1 w-full" />
              )}
            </div>
            <div>
              <label className="block text-sm">Driver License</label>
              {readOnly ? (
                <p className="text-sm mt-2">{form.getValues("documents.driverLicenseFile") ? "Uploaded" : "Not uploaded"}</p>
              ) : (
                <input type="file" accept="image/*,.pdf" onChange={(e) => onFileChange(e, "driverLicenseFile")} className="mt-1 w-full" />
              )}
            </div>
          </div>
          {form.formState.errors.documents && (
            <p className="text-sm text-red-600 mt-2">At least one document is required</p>
          )}
        </Card>

        {!readOnly && (
          <div className="flex justify-end">
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? "Saving..." : "Save Profile"}
            </Button>
          </div>
        )}
      </form>
    </div>
  );
}
