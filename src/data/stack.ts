export interface StackTech {
  id: string;
  name: string;
  experience: string;
  usage: string;
  description: string;
  relatedProjects: string[];
}

export interface StackGroup {
  id: string;
  title: string;
  items: StackTech[];
}

export const STACK_GROUPS: StackGroup[] = [
  {
    id: "backend",
    title: "Backend",
    items: [
      {
        id: "nodejs",
        name: "Node.js",
        experience: "3 años",
        usage: "Frecuente",
        description: "Entorno de ejecución para APIs y herramientas backend.",
        relatedProjects: [],
      },
      {
        id: "python",
        name: "Python",
        experience: "4+ años",
        usage: "Diario",
        description: "Lenguaje principal para APIs, scripts y automatización.",
        relatedProjects: ["NoTermux", "PowerRename"],
      },
      {
        id: "rust",
        name: "Rust",
        experience: "2 años",
        usage: "Proyectos internos",
        description: "Lenguaje de sistemas para herramientas de alto rendimiento.",
        relatedProjects: [],
      },
      {
        id: "fastapi",
        name: "FastAPI",
        experience: "3 años",
        usage: "Frecuente",
        description: "Framework por defecto para construir APIs REST tipadas.",
        relatedProjects: [],
      },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    items: [
      {
        id: "react",
        name: "React",
        experience: "4 años",
        usage: "Diario",
        description: "Base de casi todas las interfaces que construyo.",
        relatedProjects: [],
      },
      {
        id: "nextjs",
        name: "Next.js",
        experience: "3 años",
        usage: "Diario",
        description: "Framework de referencia para producción sobre React.",
        relatedProjects: [],
      },
      {
        id: "typescript",
        name: "TypeScript",
        experience: "3 años",
        usage: "Diario",
        description: "Tipado estático sobre JavaScript para código más seguro.",
        relatedProjects: [],
      },
      {
        id: "javascript",
        name: "JavaScript",
        experience: "4+ años",
        usage: "Diario",
        description: "Lenguaje base del desarrollo web moderno.",
        relatedProjects: ["Uzii Landing"],
      },
      {
        id: "tailwind",
        name: "Tailwind CSS",
        experience: "3 años",
        usage: "Diario",
        description: "Sistema de estilos utilitario para todo el frontend.",
        relatedProjects: [],
      },
      {
        id: "html",
        name: "HTML",
        experience: "5+ años",
        usage: "Diario",
        description: "Lenguaje de marcado para la web.",
        relatedProjects: ["NoTermux", "Uzii Landing"],
      },
      {
        id: "css",
        name: "CSS",
        experience: "5+ años",
        usage: "Diario",
        description: "Estilos y diseño responsivo para interfaces web.",
        relatedProjects: ["NoTermux", "Uzii Landing"],
      },
    ],
  },
  {
    id: "database",
    title: "Database",
    items: [
      {
        id: "postgresql",
        name: "PostgreSQL",
        experience: "3 años",
        usage: "Frecuente",
        description: "Base de datos relacional por defecto para nuevos proyectos.",
        relatedProjects: [],
      },
      {
        id: "sqlite",
        name: "SQLite",
        experience: "3 años",
        usage: "Ocasional",
        description: "Base de datos ligera embebida, ideal para apps sin servidor.",
        relatedProjects: [],
      },
      {
        id: "mariadb",
        name: "MariaDB",
        experience: "2 años",
        usage: "Ocasional",
        description: "Base de datos relacional open-source, fork de MySQL.",
        relatedProjects: [],
      },
    ],
  },
  {
    id: "infrastructure",
    title: "Infrastructure",
    items: [
      {
        id: "docker",
        name: "Docker",
        experience: "3 años",
        usage: "Diario",
        description: "Empaquetado y despliegue de todos mis servicios.",
        relatedProjects: [],
      },
      {
        id: "linux",
        name: "Linux",
        experience: "5+ años",
        usage: "Diario",
        description: "Sistema operativo principal, en desarrollo y en servidores.",
        relatedProjects: [],
      },
      {
        id: "git",
        name: "Git",
        experience: "5+ años",
        usage: "Diario",
        description: "Control de versiones para absolutamente todo.",
        relatedProjects: ["NoTermux", "PowerRename", "Uzii Landing"],
      },
    ],
  },
  {
    id: "learning",
    title: "Aprendiendo",
    items: [
      {
        id: "blender",
        name: "Blender 3D",
        experience: "Iniciando",
        usage: "Aprendiendo",
        description: "Modelado 3D, texturizado y animación.",
        relatedProjects: [],
      },
      {
        id: "aseprite",
        name: "Aseprite",
        experience: "Iniciando",
        usage: "Aprendiendo",
        description: "Pixel art y diseño de sprites para videojuegos.",
        relatedProjects: [],
      },
    ],
  },
];
