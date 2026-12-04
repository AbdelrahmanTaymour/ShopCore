import axios from "axios";

const API_ROOT = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(
  /\/api\/v1\/?$/,
  "",
);

export type DeepHealth = {
  status: string;
  memory: { heapUsedMB: number; rssMB: number };
  postgres: { activeConnections: number };
  redis: { latencyMs: number };
};

export async function getDeepHealth(): Promise<DeepHealth> {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;
  const { data } = await axios.get<DeepHealth>(`${API_ROOT}/health/deep`, {
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
  });
  return data;
}
