import { ArrowRight, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";

const FACTS = [
  { label: "Rol", value: PROFILE.role },
  { label: "Stack base", value: "Python · JavaScript · Bootstrap" },
  { label: "Datos", value: "PostgreSQL · MariaDB" },
  { label: "Enfoque", value: "Scripts, APIs e interfaces claras" },
];

export function Home() {
  return (
    <section id="inicio" className="app-hero">
      <div className="container app-container">
        <div className="row align-items-center gy-5 gx-4">
          <div className="col-lg-7">
            <p className="app-eyebrow mb-3">{PROFILE.role}</p>
            <h1 className="app-hero-title mb-3">{PROFILE.name}</h1>
            <p className="app-hero-lead mb-4">{PROFILE.intro}</p>
            <div className="d-flex flex-wrap gap-2">
              <a href="#proyectos" className="btn btn-primary">
                Ver proyectos <ArrowRight size={16} />
              </a>
              <a href="#contacto" className="btn btn-outline-primary">
                <Mail size={16} /> Contacto
              </a>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="app-card p-4">
              <p className="app-eyebrow mb-3">Resumen</p>
              {FACTS.map((fact) => (
                <div className="app-hero-fact" key={fact.label}>
                  <span className="app-hero-fact-label">{fact.label}</span>
                  <span className="app-hero-fact-value">{fact.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
