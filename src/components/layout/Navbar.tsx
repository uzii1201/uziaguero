"use client";

import { useState } from "react";
import { Menu, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const NAV_ITEMS = ["home", "projects", "stack", "extras", "contact"] as const;

export function Navbar({
  activeSection,
  onNavigate,
  theme,
  onToggleTheme,
}: {
  activeSection: string;
  onNavigate: (section: string) => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  function goTo(item: string) {
    onNavigate(item);
    setMobileOpen(false);
  }

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-surface/80 backdrop-blur-sm">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <button
          type="button"
          onClick={() => goTo("home")}
          className="font-mono text-sm text-foreground transition-colors hover:text-primary"
        >
          ~/portfolio
        </button>

        <div className="hidden items-center gap-6 sm:flex">
          <ul className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item;
              return (
                <li key={item}>
                  <button
                    type="button"
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => goTo(item)}
                    className={`font-mono text-sm transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-none ${
                      isActive ? "text-primary" : "text-muted"
                    }`}
                  >
                    {item}
                  </button>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            onClick={onToggleTheme}
            className="ml-4 flex size-7 items-center justify-center rounded-md text-muted transition-colors hover:bg-card hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
          >
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
        </div>

        <div className="flex items-center gap-2 sm:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            className="flex size-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-card hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
          >
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon" className="sm:hidden" />
              }
            >
              <Menu className="size-5" />
              <span className="sr-only">Abrir menú</span>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle className="font-mono">
                  <button
                    type="button"
                    onClick={() => goTo("home")}
                    className="w-full text-left font-mono"
                  >
                    ~/portfolio
                  </button>
                </SheetTitle>
              </SheetHeader>
              <ul className="flex flex-col gap-1 px-4">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item;
                  return (
                    <li key={item}>
                      <button
                        type="button"
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => goTo(item)}
                        className={`w-full rounded-md px-2 py-2 text-left font-mono text-sm transition-colors hover:bg-card hover:text-primary ${
                          isActive ? "text-primary" : "text-muted"
                        }`}
                      >
                        {item}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
