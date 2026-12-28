"use client";

import { useEffect, useState } from "react";
import { Menu, Sun, Moon } from "lucide-react";
import { NAV_ITEMS } from "@/data/navigation";
import type { Theme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

export function Navbar({
  activeSection,
  onNavigate,
  theme,
  onToggleTheme,
}: {
  activeSection: string;
  onNavigate: (section: string) => void;
  theme: Theme;
  onToggleTheme: () => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  function goTo(id: string) {
    onNavigate(id);
    setMobileOpen(false);
  }

  const themeLabel =
    theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro";

  return (
    <>
      <header className="sticky-top app-navbar">
        <nav
          className="container app-container d-flex align-items-center justify-content-between"
          style={{ minHeight: "4rem" }}
          aria-label="Navegación principal"
        >
          <a href="#inicio" className="app-brand" onClick={() => goTo("inicio")}>
            whoami
          </a>

          <div className="d-none d-lg-flex align-items-center gap-4">
            <ul className="nav align-items-center gap-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={activeSection === item.id ? "page" : undefined}
                    onClick={() => goTo(item.id)}
                    className={cn("app-nav-link", activeSection === item.id && "active")}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={onToggleTheme}
              className="app-icon-btn"
              aria-label={themeLabel}
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>

          <div className="d-flex align-items-center gap-1 d-lg-none">
            <button
              type="button"
              onClick={onToggleTheme}
              className="app-icon-btn"
              aria-label={themeLabel}
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              type="button"
              className="app-icon-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menú"
              aria-expanded={mobileOpen}
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </header>

      {mobileOpen && (
        <>
          <div
            className="offcanvas-backdrop fade show"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div
            className="offcanvas offcanvas-end app-offcanvas show"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
          >
            <div className="offcanvas-header">
              <h2 className="offcanvas-title h6 m-0">
                <span className="app-brand">whoami</span>
              </h2>
              <button
                type="button"
                className="btn-close"
                onClick={() => setMobileOpen(false)}
                aria-label="Cerrar menú"
              />
            </div>
            <div className="offcanvas-body">
              <ul className="nav flex-column gap-1">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={activeSection === item.id ? "page" : undefined}
                      onClick={() => goTo(item.id)}
                      className={cn("app-nav-link", activeSection === item.id && "active")}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </>
      )}
    </>
  );
}
