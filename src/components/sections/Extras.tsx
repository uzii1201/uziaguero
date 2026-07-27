import {
  Terminal,
  Workflow,
  Server,
  Camera,
  Music,
  BookOpen,
  Layers,
  Gamepad2,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { EXTRAS, type ExtraInterest } from "@/data/extras";

const ICONS: Record<ExtraInterest["icon"], LucideIcon> = {
  terminal: Terminal,
  workflow: Workflow,
  server: Server,
  camera: Camera,
  music: Music,
  book: BookOpen,
  layers: Layers,
  gamepad: Gamepad2,
};

export function Extras() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {EXTRAS.map((extra) => {
          const Icon = ICONS[extra.icon];
          return (
            <Card key={extra.id} className="bg-card">
              <CardContent className="flex items-start gap-3">
                <Icon className="mt-0.5 size-5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-medium text-foreground">{extra.title}</p>
                  <p className="mt-1 text-sm text-muted">{extra.description}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
