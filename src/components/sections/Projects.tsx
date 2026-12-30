import Image from "next/image";
import { Code2, ExternalLink } from "lucide-react";
import { PROJECTS } from "@/data/projects";

export function Projects() {
  return (
    <section id="proyectos" className="app-section">
      <div className="container app-container">
        <header className="mb-4">
          <p className="app-eyebrow mb-2">01 · Proyectos</p>
          <h2 className="app-section-title mb-2">Proyectos</h2>
          <p className="app-section-lead mb-0">
            Herramientas construidas para resolver problemas concretos, desde scripts
            locales hasta interfaces web completas.
          </p>
        </header>

        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
          {PROJECTS.map((project) => (
            <div className="col" key={project.id}>
              <div className="card h-100 app-card app-card-hover overflow-hidden">
                <div className="app-project-image position-relative">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    className="object-fit-cover"
                  />
                </div>
                <div className="card-body d-flex flex-column gap-3">
                  <h3 className="card-title h5 mb-0">{project.name}</h3>
                  <p className="small text-body-secondary mb-0">
                    {project.description}
                  </p>
                  <div className="d-flex flex-wrap gap-2 mt-auto">
                    {project.tech.map((tech) => (
                      <span key={tech} className="app-tag app-tag-tech">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="card-footer d-flex gap-3 px-3 py-2">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="app-link small d-inline-flex align-items-center gap-1"
                    >
                      <Code2 size={15} /> Repo
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="app-link small d-inline-flex align-items-center gap-1"
                    >
                      <ExternalLink size={15} /> Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
