import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type DecodedToken = {
  id: string;
  role: "USER" | "ADMIN";
  iat: number;
  exp: number;
};

type AuthState = {
  token: string | null;
  user: DecodedToken | null;
};

function decodeToken(token: string): DecodedToken | null {
  try {
    const payload = token.split(".")[1];
    return JSON.parse(atob(payload)) as DecodedToken;
  } catch {
    return null;
  }
}

// Always start logged-out on both server and the first client render
const initialState: AuthState = { token: null, user: null };

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    hydrateAuth(state, action: PayloadAction<string | null>) {
      state.token = action.payload;
      state.user = action.payload ? decodeToken(action.payload) : null;
    },
    setToken(state, action: PayloadAction<string>) {
      state.token = action.payload;
      state.user = decodeToken(action.payload);
      if (typeof window !== "undefined") {
        localStorage.setItem("token", action.payload);
      }
    },
    logout(state) {
      state.token = null;
      state.user = null;
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
      }
    },
  },
});

export const { hydrateAuth, setToken, logout } = authSlice.actions;
export default authSlice.reducer;
