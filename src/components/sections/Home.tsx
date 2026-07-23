"use client";

import { Button } from "@/components/ui/button";
import { PROFILE } from "@/data/profile";

export function Home({
  onNavigate,
}: {
  onNavigate?: (section: string) => void;
}) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 text-center">
      <p className="font-mono text-sm text-primary">whoami</p>
      <h1 className="text-4xl font-semibold text-foreground sm:text-5xl">
        {PROFILE.name}
      </h1>
      <p className="font-mono text-lg text-muted">{PROFILE.role}</p>
      <p className="max-w-md text-sm text-muted">{PROFILE.tagline}</p>
      <div className="mt-4 flex gap-3">
        <Button onClick={() => onNavigate?.("projects")}>Ver proyectos</Button>
        <Button variant="outline" onClick={() => onNavigate?.("contact")}>
          Contacto
        </Button>
      </div>
    </div>
  );
}
