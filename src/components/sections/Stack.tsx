import { Code2 } from "lucide-react";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { STACK_GROUPS } from "@/data/stack";

export function Stack() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4">
      <div className="grid gap-8 sm:grid-cols-2">
        {STACK_GROUPS.map((group) => (
          <div key={group.id}>
            <h2 className="mb-3 font-mono text-sm text-primary">{group.title}</h2>
            <div className="flex flex-col gap-2">
              {group.items.map((tech) => (
                <HoverCard key={tech.id}>
                  <HoverCardTrigger
                    delay={100}
                    render={
                      <button
                        type="button"
                        className="flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-left text-sm text-foreground transition-colors hover:border-primary/50"
                      />
                    }
                  >
                    <Code2 className="size-4 text-muted" />
                    {tech.name}
                  </HoverCardTrigger>
                  <HoverCardContent className="w-64 bg-card font-mono text-xs">
                    <p className="text-sm font-medium text-foreground">{tech.name}</p>
                    <p className="mt-2 text-muted">
                      <span className="text-primary">experiencia:</span> {tech.experience}
                    </p>
                    <p className="text-muted">
                      <span className="text-primary">uso:</span> {tech.usage}
                    </p>
                    <p className="mt-2 text-muted">{tech.description}</p>
                    <p className="mt-2 text-muted">
                      <span className="text-primary">proyectos:</span>{" "}
                      {tech.relatedProjects.join(", ")}
                    </p>
                  </HoverCardContent>
                </HoverCard>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
