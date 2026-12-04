"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/hook/useAppRedux";
import { BigHeading } from "@/components/common/BigHeading";
import { getDeepHealth, DeepHealth } from "@/services/axios/requests/health";

const POLL_INTERVAL_MS = 5000;

function StatCard({
  label,
  value,
  unit,
}: {
  label: string;
  value: string | number;
  unit?: string;
}) {
  return (
    <div className="border border-black/10 rounded-[20px] p-5 sm:p-6 bg-white">
      <p className="text-sm text-black/60 mb-1.5">{label}</p>
      <p className="text-2xl sm:text-3xl font-bold text-black">
        {value}
        {unit && (
          <span className="text-base font-medium text-black/50 ml-1">
            {unit}
          </span>
        )}
      </p>
    </div>
  );
}

export default function AdminPage() {
  const router = useRouter();
  const token = useAppSelector((state) => state.auth.token);
  const user = useAppSelector((state) => state.auth.user);

  // Auth rehydrates post-mount — same gate as Checkout/Orders, so we don't
  // bounce a genuinely-admin user before their role is actually known.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted) return;
    if (!token) {
      router.replace("/login?redirect=/admin");
    } else if (user?.role !== "ADMIN") {
      router.replace("/");
    }
  }, [mounted, token, user, router]);

  const [health, setHealth] = useState<DeepHealth | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  useEffect(() => {
    if (!mounted || user?.role !== "ADMIN") return;

    let cancelled = false;

    function fetchHealth() {
      getDeepHealth()
        .then((data) => {
          if (cancelled) return;
          setHealth(data);
          setError(null);
          setLastUpdated(new Date());
        })
        .catch(() => {
          if (!cancelled)
            setError("Couldn't reach the health endpoint. Is the API running?");
        });
    }

    fetchHealth();
    const interval = setInterval(fetchHealth, POLL_INTERVAL_MS);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [mounted, user]);

  if (!mounted || !token || user?.role !== "ADMIN") {
    return (
      <main className="max-w-[1240px] mx-auto px-4 py-16 w-full">
        <div className="animate-pulse space-y-4" aria-hidden="true">
          <div className="h-8 w-1/3 bg-grey-100 rounded" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="h-28 bg-grey-100 rounded-[20px]" />
            <div className="h-28 bg-grey-100 rounded-[20px]" />
            <div className="h-28 bg-grey-100 rounded-[20px]" />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-[1240px] mx-auto px-4 pb-20 w-full">
      <div className="flex items-center justify-between flex-wrap gap-2 py-6 sm:py-8">
        <BigHeading
          title="Admin Dashboard"
          tag="h1"
          className="text-2xl sm:text-4xl leading-tight"
        />
        {health && (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-700 bg-green-100 px-3 py-1.5 rounded-full">
            <span
              className="w-1.5 h-1.5 rounded-full bg-green-600"
              aria-hidden="true"
            />
            {health.status}
          </span>
        )}
      </div>

      {error && (
        <p
          role="alert"
          aria-live="polite"
          className="text-sm text-discount mb-6"
        >
          {error}
        </p>
      )}

      {health && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label="Heap Used"
              value={health.memory.heapUsedMB}
              unit="MB"
            />
            <StatCard
              label="RSS Memory"
              value={health.memory.rssMB}
              unit="MB"
            />
            <StatCard
              label="Postgres Connections"
              value={health.postgres.activeConnections}
            />
            <StatCard
              label="Redis Latency"
              value={health.redis.latencyMs}
              unit="ms"
            />
          </div>
          {lastUpdated && (
            <p className="text-xs text-black/40 mt-4">
              Last updated {lastUpdated.toLocaleTimeString()} · refreshes every{" "}
              {POLL_INTERVAL_MS / 1000}s
            </p>
          )}
        </>
      )}
    </main>
  );
}
