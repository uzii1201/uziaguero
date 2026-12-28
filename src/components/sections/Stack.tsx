import { STACK_GROUPS, type StackTech } from "@/data/stack";

const USAGE_ORDER: Record<string, number> = {
  Diario: 0,
  Frecuente: 1,
  Ocasional: 2,
  Esporádico: 3,
};

const USAGE_LEVEL: Record<string, number> = {
  Diario: 4,
  Frecuente: 3,
  Ocasional: 2,
  Esporádico: 1,
};

function usageRank(usage: string) {
  return USAGE_ORDER[usage] ?? 4;
}

function UsageBadge({ usage }: { usage: string }) {
  const level = USAGE_LEVEL[usage] ?? 1;

  return (
    <span className="app-usage" title={`Frecuencia de uso: ${usage}`}>
      <span className="app-usage-bars" aria-hidden="true">
        {[1, 2, 3, 4].map((step) => (
          <span
            key={step}
            className={`app-usage-bar${step <= level ? " app-usage-bar-on" : ""}`}
          />
        ))}
      </span>
      {usage}
    </span>
  );
}

function StackItem({ tech }: { tech: StackTech }) {
  return (
    <li className="app-stack-item">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
        <span className="app-stack-name">{tech.name}</span>
        <div className="d-flex flex-wrap align-items-center gap-2">
          {tech.experience && <span className="app-tag">{tech.experience}</span>}
          <UsageBadge usage={tech.usage} />
        </div>
      </div>
      <p className="app-stack-desc mb-0">{tech.description}</p>
    </li>
  );
}

export function Stack() {
  return (
    <section id="stack" className="app-section">
      <div className="container app-container">
        <header className="mb-4">
          <p className="app-eyebrow mb-2">02 · Stack técnico</p>
          <h2 className="app-section-title mb-2">Herramientas y experiencia</h2>
          <p className="app-section-lead mb-0">
            Organizado por área de trabajo y ordenado por frecuencia de uso: Diario,
            Frecuente, Ocasional y Esporádico. Las barras indican esa frecuencia de
            mayor a menor.
          </p>
        </header>

        <div className="row row-cols-1 row-cols-lg-2 g-4">
          {STACK_GROUPS.map((group) => (
            <div className="col" key={group.id}>
              <div className="app-card app-stack-group h-100">
                <div className="d-flex align-items-center justify-content-between gap-2 mb-1">
                  <h3 className="h5 mb-0">{group.title}</h3>
                  <span className="app-tag">{group.items.length}</span>
                </div>
                {group.subtitle && (
                  <p className="small text-body-secondary mb-3">{group.subtitle}</p>
                )}
                <ul className="list-unstyled mb-0">
                  {[...group.items]
                    .sort((a, b) => usageRank(a.usage) - usageRank(b.usage))
                    .map((tech) => (
                      <StackItem key={tech.id} tech={tech} />
                    ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
