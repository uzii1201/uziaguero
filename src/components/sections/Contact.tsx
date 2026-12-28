import { Mail, Code2, Link2, FileDown } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function Contact() {
  return (
    <section id="contacto" className="app-section">
      <div className="container app-container">
        <div className="row g-4 align-items-start">
          <div className="col-lg-5">
            <p className="app-eyebrow mb-2">04 · Contacto</p>
            <h2 className="app-section-title mb-2">Hablemos</h2>
            <p className="app-section-lead mb-0">
              Si tienes una idea, un proyecto o simplemente quieres intercambiar
              experiencias, escríbeme o encuéntrame en estos canales.
            </p>
          </div>
          <div className="col-lg-7">
            <div className="app-card p-3">
              <div className="d-flex flex-column gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="btn btn-primary app-contact-link"
                >
                  <Mail size={17} /> {PROFILE.email}
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-primary app-contact-link"
                >
                  <Code2 size={17} /> GitHub
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-primary app-contact-link"
                >
                  <Link2 size={17} /> LinkedIn
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  download
                  className="btn btn-outline-primary app-contact-link"
                >
                  <FileDown size={17} /> Descargar CV
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
