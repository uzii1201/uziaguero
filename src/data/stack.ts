export interface StackTech {
  id: string;
  name: string;
  experience?: string;
  usage: string;
  description: string;
}

export interface StackGroup {
  id: string;
  title: string;
  subtitle?: string;
  items: StackTech[];
}

export const STACK_GROUPS: StackGroup[] = [
  {
    id: "backend",
    title: "Backend",
    subtitle: "APIs, servicios y lógica de negocio",
    items: [
      {
        id: "python",
        name: "Python",
        experience: "2 años",
        usage: "Diario",
        description:
          "Lenguaje principal para APIs, scripts y automatización — uso laboral.",
      },
      {
        id: "php-laravel",
        name: "PHP · Laravel",
        usage: "Esporádico",
        description:
          "Desarrollo de aplicaciones y APIs web con PHP y Laravel — uso laboral.",
      },
      {
        id: "oracle-apex",
        name: "Oracle APEX",
        usage: "Esporádico",
        description:
          "Aplicaciones web low-code sobre Oracle Database — uso comercial.",
      },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "Interfaces web y de escritorio",
    items: [
      {
        id: "javascript",
        name: "JavaScript",
        experience: "2 años",
        usage: "Diario",
        description:
          "Lenguaje base del desarrollo web moderno — uso laboral.",
      },
      {
        id: "html",
        name: "HTML",
        experience: "2 años",
        usage: "Diario",
        description: "Lenguaje de marcado para la web — uso laboral.",
      },
      {
        id: "css",
        name: "CSS",
        experience: "2 años",
        usage: "Diario",
        description: "Estilos y diseño responsivo — uso laboral.",
      },
      {
        id: "bootstrap",
        name: "Bootstrap",
        experience: "1 año",
        usage: "Frecuente",
        description:
          "Framework de CSS para interfaces responsivas y componentes — uso laboral.",
      },
      {
        id: "pyside6",
        name: "PySide6 / Qt",
        usage: "Ocasional",
        description:
          "Interfaces gráficas de escritorio en Python — uso laboral.",
      },
    ],
  },
  {
    id: "templates",
    title: "Templates",
    subtitle: "Renderizado de vistas y documentos",
    items: [
      {
        id: "jinja",
        name: "Jinja",
        experience: "1 año",
        usage: "Diario",
        description: "Motor de plantillas Python — uso laboral.",
      },
    ],
  },
  {
    id: "database",
    title: "Bases de datos",
    subtitle: "Modelado, consultas y persistencia",
    items: [
      {
        id: "postgresql",
        name: "PostgreSQL",
        experience: "1 año",
        usage: "Diario",
        description: "Base de datos relacional — uso laboral.",
      },
      {
        id: "mariadb",
        name: "MariaDB",
        experience: "1 año",
        usage: "Diario",
        description:
          "Base de datos relacional open-source — uso laboral.",
      },
      {
        id: "sqlite",
        name: "SQLite",
        experience: "2 años",
        usage: "Frecuente",
        description:
          "Base de datos ligera embebida — uso en prototipos y herramientas.",
      },
      {
        id: "oracle-database",
        name: "Oracle Database",
        usage: "Esporádico",
        description: "Base de datos relacional empresarial — uso comercial.",
      },
    ],
  },
  {
    id: "infrastructure",
    title: "Infraestructura y herramientas",
    subtitle: "Entorno de desarrollo y despliegue",
    items: [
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
      {
        id: "docker",
        name: "Docker",
        experience: "1 año",
        usage: "Frecuente",
        description: "Empaquetado y despliegue de servicios — uso laboral.",
      },
    ],
  },
  {
    id: "ai-tools",
    title: "Herramientas de IA",
    subtitle: "Asistencia en desarrollo y revisión de código",
    items: [
      {
        id: "claude-code",
        name: "Claude Code",
        usage: "Frecuente",
        description:
          "Asistencia para escribir, refactorizar y revisar código — uso laboral y personal.",
      },
      {
        id: "opencode",
        name: "OpenCode",
        usage: "Frecuente",
        description:
          "Agente de código en terminal para desarrollo y mantenimiento — uso laboral y personal.",
      },
    ],
  },
  {
    id: "internal-projects",
    title: "Proyectos internos",
    subtitle: "Herramientas personales y prototipos, sin experiencia laboral",
    items: [
      {
        id: "react",
        name: "React",
        usage: "Ocasional",
        description: "Biblioteca para interfaces de usuario — uso personal.",
      },
      {
        id: "nextjs",
        name: "Next.js",
        usage: "Ocasional",
        description: "Framework React para aplicaciones web — uso personal.",
      },
      {
        id: "fastapi",
        name: "FastAPI",
        usage: "Ocasional",
        description: "Framework Python para APIs REST — uso personal.",
      },
      {
        id: "nodejs",
        name: "Node.js",
        usage: "Esporádico",
        description: "Entorno de ejecución JavaScript en servidor — uso personal.",
      },
      {
        id: "typescript",
        name: "TypeScript",
        usage: "Esporádico",
        description: "Superset tipado de JavaScript — uso personal.",
      },
      {
        id: "tailwind",
        name: "Tailwind CSS",
        usage: "Esporádico",
        description: "Framework de CSS utilitario — uso personal.",
      },
    ],
  },
];
