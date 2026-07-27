export interface ExtraInterest {
  id: string;
  title: string;
  description: string;
  icon: "terminal" | "workflow" | "server" | "camera" | "music" | "book" | "layers" | "gamepad";
}

export const EXTRAS: ExtraInterest[] = [
  {
    id: "linux",
    title: "Linux",
    description: "Uso Linux como entorno principal de desarrollo desde hace años.",
    icon: "terminal",
  },
  {
    id: "automation",
    title: "Automatización",
    description: "Me gusta automatizar tareas repetitivas con scripts y CI/CD.",
    icon: "workflow",
  },
  {
    id: "homelab",
    title: "Homelab",
    description: "Mantengo un pequeño servidor casero para experimentar con self-hosting.",
    icon: "server",
  },
  {
    id: "photography",
    title: "Fotografía",
    description: "Fotografía de calle y paisajes en mi tiempo libre.",
    icon: "camera",
  },
  {
    id: "music",
    title: "Música",
    description: "Escucho música mientras programo, principalmente instrumental.",
    icon: "music",
  },
  {
    id: "books",
    title: "Libros",
    description: "Lector de ciencia ficción y libros técnicos de arquitectura de software.",
    icon: "book",
  },
  {
    id: "architecture",
    title: "Arquitectura de Software",
    description: "Me interesa el diseño de sistemas escalables y mantenibles.",
    icon: "layers",
  },
  {
    id: "gamedev",
    title: "Desarrollo de Videojuegos",
    description: "Me gusta el desarrollo de videojuegos como hobby y proyectos personales con Godot.",
    icon: "gamepad",
  },
];
