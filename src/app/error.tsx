"use client";

import { useEffect } from "react";
import { Background } from "@/components/layout/Background";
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
    <div className="relative flex min-h-screen flex-col">
      <Background />
      <main className="flex flex-1 items-center justify-center px-4">
        <div className="mx-auto flex max-w-lg flex-col items-center gap-4 text-center">
          <p className="font-mono text-sm text-destructive">500 — internal error</p>
          <h1 className="text-4xl font-semibold text-foreground sm:text-5xl">
            Algo salió mal
          </h1>
          <p className="font-mono text-sm text-muted">
            El proceso terminó con un código de salida distinto de cero. Intenta de nuevo.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-4 inline-flex h-8 items-center gap-1.5 rounded-lg bg-primary px-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80"
          >
            Reintentar
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
