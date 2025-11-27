import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { AuthUser } from "./types";

export interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
}

const initialState = (): AuthState => {
  try {
    const token = localStorage.getItem("accessToken");
    const userRaw = localStorage.getItem("authUser");
    const user = userRaw ? (JSON.parse(userRaw) as AuthUser) : null;
    return { user, accessToken: token };
  } catch {
    return { user: null, accessToken: null };
  }
};

const slice = createSlice({
  name: "auth",
  initialState: initialState(),
  reducers: {
    loginSuccess(
      state,
      action: PayloadAction<{ user: AuthUser; accessToken: string }>
    ) {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      localStorage.setItem("accessToken", action.payload.accessToken);
      localStorage.setItem("authUser", JSON.stringify(action.payload.user));
    },
    logout(state) {
      state.user = null;
      state.accessToken = null;
      localStorage.removeItem("accessToken");
      localStorage.removeItem("authUser");
    },
  },
});

export const { loginSuccess, logout } = slice.actions;
export default slice.reducer;

