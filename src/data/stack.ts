export interface StackTech {
  id: string;
  name: string;
  experience: string;
  usage: string;
  description: string;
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
        id: "python",
        name: "Python",
        experience: "2 años",
        usage: "Diario",
        description: "Lenguaje principal para APIs, scripts y automatización — uso laboral diario.",
      },
      {
        id: "nodejs",
        name: "Node.js",
        experience: "2 años",
        usage: "Frecuente",
        description: "Entorno de ejecución para APIs y herramientas backend — uso laboral.",
      },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    items: [
      {
        id: "javascript",
        name: "JavaScript",
        experience: "2 años",
        usage: "Diario",
        description: "Lenguaje base del desarrollo web moderno — uso laboral diario.",
      },
      {
        id: "tailwind",
        name: "Tailwind CSS",
        experience: "2 años",
        usage: "Frecuente",
        description: "Sistema de estilos utilitario — uso laboral frecuente.",
      },
      {
        id: "html",
        name: "HTML",
        experience: "2 años",
        usage: "Diario",
        description: "Lenguaje de marcado para la web — uso laboral diario.",
      },
      {
        id: "css",
        name: "CSS",
        experience: "2 años",
        usage: "Diario",
        description: "Estilos y diseño responsivo — uso laboral diario.",
      },
    ],
  },
  {
    id: "templates",
    title: "Templates",
    items: [
      {
        id: "jinja",
        name: "Jinja",
        experience: "1 año",
        usage: "Diario",
        description: "Motor de plantillas Python — uso laboral diario.",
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
        experience: "1 año",
        usage: "Diario",
        description: "Base de datos relacional — uso laboral diario.",
      },
      {
        id: "mariadb",
        name: "MariaDB",
        experience: "1 año",
        usage: "Diario",
        description: "Base de datos relacional open-source — uso laboral diario.",
      },
      {
        id: "sqlite",
        name: "SQLite",
        experience: "2 años",
        usage: "Frecuente",
        description: "Base de datos ligera embebida — proyectos internos y prototipos.",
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
        experience: "1 año",
        usage: "Frecuente",
        description: "Empaquetado y despliegue de servicios — uso laboral.",
      },
      {
        id: "git",
        name: "Git",
        experience: "2 años",
        usage: "Diario",
        description: "Control de versiones — uso laboral.",
      },
      {
        id: "linux",
        name: "Linux",
        experience: "2 años",
        usage: "Diario",
        description: "Sistema operativo principal — uso laboral.",
      },
    ],
  },
  {
    id: "learning",
    title: "Aprendiendo",
    items: [
      {
        id: "gds-godot",
        name: "GDScript / Godot",
        experience: "2 años",
        usage: "Proyectos internos",
        description: "Desarrollo de videojuegos en Godot Engine — proyectos internos y académicos.",
      },
      {
        id: "blockbench",
        name: "Blockbench",
        experience: "1 año",
        usage: "Aprendiendo",
        description: "Modelado 3D low-poly y pixel art para videojuegos.",
      },
      {
        id: "libresprite",
        name: "Libresprite",
        experience: "Iniciando",
        usage: "Aprendiendo",
        description: "Pixel art y edición de sprites — fork open-source de Aseprite.",
      },
    ],
  },
  {
    id: "internal-projects",
    title: "Proyectos Internos",
    items: [
      {
        id: "react",
        name: "React",
        experience: "1 año",
        usage: "Ocasional",
        description: "Base de interfaces — actualmente con uso reducido en proyectos internos.",
      },
      {
        id: "nextjs",
        name: "Next.js",
        experience: "1 año",
        usage: "Ocasional",
        description: "Framework React — actualmente con uso reducido en proyectos internos.",
      },
      {
        id: "typescript",
        name: "TypeScript",
        experience: "1 año",
        usage: "Ocasional",
        description: "Tipado estático sobre JS — actualmente con uso reducido en proyectos internos.",
      },
      {
        id: "fastapi",
        name: "FastAPI",
        experience: "1 año",
        usage: "Ocasional",
        description: "Framework de APIs REST — actualmente con uso reducido en proyectos internos.",
      },
      {
        id: "rust",
        name: "Rust",
        experience: "1 año",
        usage: "Ocasional",
        description: "Lenguaje de sistemas — actualmente con uso reducido en proyectos internos.",
      },
    ],
  },
];
