import {
  Terminal,
  Workflow,
  Server,
  Camera,
  Music,
  BookOpen,
  Layers,
  Gamepad2,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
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
    <section id="extras" className="app-section">
      <div className="container app-container">
        <header className="mb-4">
          <p className="app-eyebrow mb-2">03 · Fuera del código</p>
          <h2 className="app-section-title mb-2">Intereses y proyectos</h2>
          <p className="app-section-lead mb-0">
            Otras cosas a las que dedico tiempo, además del desarrollo de software.
          </p>
        </header>

        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-3">
          {EXTRAS.map((extra) => {
            const Icon = ICONS[extra.icon];
            return (
              <div className="col" key={extra.id}>
                <div className="app-card app-extra-card">
                  <span className="app-extra-icon mb-3">
                    <Icon size={18} />
                  </span>
                  <h3 className="app-extra-title">{extra.title}</h3>
                  <p className="app-extra-text">{extra.description}</p>
                  {extra.url && (
                    <a
                      href={extra.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="app-extra-link"
                    >
                      {extra.linkLabel ?? "Visitar"} <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
