
export type Project = {
  id: number;
  name: string;
  description: string;
  category: string;
  progress: number;
  dueDate: string;
  members: string[];
  status: "Activo" | "En pausa" | "Completado";
  archived: boolean;
};

export const initialProjects: Project[] = [
  {
    id: 1,
    name: "Rediseño de plataforma",
    description: "Actualización de la experiencia visual de la plataforma.",
    category: "Diseño UI/UX",
    progress: 75,
    dueDate: "2026-11-28",
    members: ["AM", "JC", "LP"],
    status: "Activo",
    archived: false,
  },
  {
    id: 2,
    name: "Aplicación móvil",
    description: "Desarrollo de una aplicación para dispositivos móviles.",
    category: "Desarrollo",
    progress: 45,
    dueDate: "2026-12-02",
    members: ["AM", "MR"],
    status: "Activo",
    archived: false,
  },
  {
    id: 3,
    name: "Estrategia de marketing",
    description: "Planificación de campañas y estrategias digitales.",
    category: "Marketing",
    progress: 100,
    dueDate: "2026-11-25",
    members: ["JC", "LP", "MR"],
    status: "Completado",
    archived: false,
  },
  {
    id: 4,
    name: "Portal de clientes",
    description: "Diseño de un portal para atención y seguimiento.",
    category: "Desarrollo",
    progress: 20,
    dueDate: "2026-12-15",
    members: ["AM", "LP"],
    status: "En pausa",
    archived: false,
  },
];
