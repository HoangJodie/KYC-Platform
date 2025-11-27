export type Address = {
  id?: number;
  country: string;
  city: string;
  street: string;
  postalCode?: string;
  type: "MAILING" | "WORK";
};

export type Email = {
  id?: number;
  email: string;
  type: "WORK" | "PERSONAL";
  preferred: boolean;
};

export type Phone = {
  id?: number;
  number: string;
  type: "WORK" | "PERSONAL";
  preferred: boolean;
};

export type Employment = {
  id?: number;
  name: string;
  fromYear: number;
  toYear?: number;
};

export type Documents = {
  passportFile?: string | null;
  nationalIdFile?: string | null;
  driverLicenseFile?: string | null;
};

export type Profile = {
  id?: number;
  userId: number;
  firstName: string;
  middleName?: string;
  lastName: string;
  dateOfBirth: string;
  addresses: Address[];
  emails: Email[];
  phones: Phone[];
  employment: Employment[];
  documents: Documents;
};

