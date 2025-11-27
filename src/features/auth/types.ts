export type Role = "USER" | "OFFICER";

export interface AuthUser {
  id: number;
  username: string;
  role: Role;
}

export type LoginPayload = {
  username: string;
  password: string;
};

export type LoginResponse = {
  user: AuthUser;
  access_token: string;
};

