export interface Project {
  id: string;
  name: string;
  description: string;
  tech: string[];
  image: string;
  repoUrl?: string;
  demoUrl?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "notermux",
    name: "NoTermux",
    description:
      "App de notas y listas de tareas ligera, diseñada para correr desde Termux en Android y ser accedida desde cualquier dispositivo en la misma red. Sin base de datos, sin dependencias externas. Solo Python.",
    tech: ["Python", "HTML", "CSS"],
    image: "/images/projects/notermux.png",
    repoUrl: "https://github.com/uzii1201/NoTermux",
  },
  {
    id: "powerrename",
    name: "PowerRename",
    description:
      "Herramienta de renombrado masivo con reglas personalizables, preview en vivo y soporte para expresiones regulares.",
    tech: ["Python", "PySide6"],
    image: "/images/projects/powerrename.png",
    repoUrl: "https://github.com/uzii1201/PowerRename",
  },
  {
    id: "ihambox",
    name: "iHambox",
    description:
      "Landing/portafolio para iHamboxTeam, creador de mods de Minecraft y experiencias en Roblox. Presenta su perfil, proyectos y modelos 3D con una estética oscura y enfocada en su trabajo.",
    tech: ["Next.js", "TypeScript", "Bootstrap"],
    image: "/images/projects/ihambox.png",
    demoUrl: "https://ihambox.vercel.app/",
  },
  {
    id: "uzii-landing",
    name: "uzii",
    description:
      "Landing personal estilo linktree moderno/neon con diseño responsivo y animaciones.",
    tech: ["JavaScript", "HTML", "CSS"],
    image: "/images/projects/uzii_landing.png",
    demoUrl: "https://uzii.vercel.app/",
  },
];
