import Link from "next/link";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <main className="flex-grow-1 d-flex align-items-center justify-content-center px-3 py-5">
        <div className="app-card p-4 text-center" style={{ maxWidth: "32rem" }}>
          <p className="app-eyebrow mb-3">404 — not found</p>
          <h1 className="app-section-title mb-3">Esta página no existe</h1>
          <p className="small text-body-secondary mb-0">
            La dirección que buscas no está disponible. Revisa la URL o vuelve al inicio.
          </p>
          <Link href="/" className="btn btn-primary mt-4">
            Volver al inicio
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
