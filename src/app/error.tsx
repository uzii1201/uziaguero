"use client";

import { useEffect } from "react";
import { Footer } from "@/components/layout/Footer";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled error:", error);
  }, [error]);

  return (
    <div className="d-flex flex-column min-vh-100">
      <main className="flex-grow-1 d-flex align-items-center justify-content-center px-3 py-5">
        <div className="app-card p-4 text-center" style={{ maxWidth: "32rem" }}>
          <p className="app-eyebrow mb-3" style={{ color: "var(--app-danger)" }}>
            500 — internal error
          </p>
          <h1 className="app-section-title mb-3">Algo salió mal</h1>
          <p className="small text-body-secondary mb-0">
            El proceso terminó con un código de salida distinto de cero. Intenta de nuevo.
          </p>
          <button type="button" onClick={reset} className="btn btn-primary mt-4">
            Reintentar
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
