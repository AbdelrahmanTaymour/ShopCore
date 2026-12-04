import { axiosInstance } from "@/services/axios/configs/axiosInstance";

export type AuthResponse = { token: string };

export async function registerRequest(
  email: string,
  password: string,
): Promise<AuthResponse> {
  const { data } = await axiosInstance.post<AuthResponse>("/auth/register", {
    email,
    password,
  });
  return data;
}

export async function loginRequest(
  email: string,
  password: string,
): Promise<AuthResponse> {
  const { data } = await axiosInstance.post<AuthResponse>("/auth/login", {
    email,
    password,
  });
  return data;
}
