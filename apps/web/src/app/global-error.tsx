"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global error boundary caught:", error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ background: "#fff", color: "#000" }}>
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "0 16px",
            fontFamily: "sans-serif",
          }}
        >
          <h1
            style={{ fontSize: "24px", fontWeight: 900, marginBottom: "12px" }}
          >
            Something went wrong
          </h1>
          <p
            style={{
              color: "rgba(0,0,0,0.6)",
              fontSize: "14px",
              maxWidth: "420px",
              marginBottom: "24px",
            }}
          >
            The app hit an unexpected error. Please try again.
          </p>
          <button
            onClick={() => reset()}
            style={{
              background: "#000",
              color: "#fff",
              borderRadius: "999px",
              padding: "12px 32px",
              fontSize: "14px",
              fontWeight: 500,
              border: "none",
              cursor: "pointer",
            }}
          >
            Try Again
          </button>
        </div>
      </body>
    </html>
  );
}
