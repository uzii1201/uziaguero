import Link from "next/link";
import { Background } from "@/components/layout/Background";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Background />
      <main className="flex flex-1 items-center justify-center px-4">
        <div className="mx-auto flex max-w-lg flex-col items-center gap-4 text-center">
          <p className="font-mono text-sm text-primary">404 — not found</p>
          <h1 className="text-4xl font-semibold text-foreground sm:text-5xl">
            Esta página no existe
          </h1>
          <p className="font-mono text-sm text-muted">
            El comando que buscas no está en el PATH. Revisa la URL o vuelve al inicio.
          </p>
          <Link
            href="/"
            className="mt-4 inline-flex h-8 items-center gap-1.5 rounded-lg bg-primary px-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80"
          >
            Volver al inicio
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
