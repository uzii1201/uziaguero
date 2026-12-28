export interface ExtraInterest {
  id: string;
  title: string;
  description: string;
  icon: "terminal" | "workflow" | "server" | "camera" | "music" | "book" | "layers" | "gamepad";
  url?: string;
  linkLabel?: string;
}

export const EXTRAS: ExtraInterest[] = [
  {
    id: "uzii",
    title: "uzii",
    description: "Mi proyecto musical: un espacio para compartir mi obra y experimentar con sonido.",
    icon: "music",
    url: "https://uzii1201.github.io/uzii/",
    linkLabel: "Visitar uzii",
  },
  {
    id: "linux",
    title: "Linux",
    description: "Uso Linux como entorno principal de desarrollo desde 2025.",
    icon: "terminal",
  },
  {
    id: "automation",
    title: "Automatización",
    description: "Me gusta automatizar tareas repetitivas con scripts.",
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
    id: "lectura",
    title: "Lectura",
    description: "Disfruto el manga, los libros y las historias de corte filosófico.",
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
    description: "Me gusta el desarrollo de videojuegos como hobby; uso el motor Godot.",
    icon: "gamepad",
  },
];
