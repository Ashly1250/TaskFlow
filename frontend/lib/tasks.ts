
export type TaskStatus = "PENDING" | "IN_PROGRESS" | "DONE";

export type TaskPriority = "LOW" | "MEDIUM" | "HIGH";

export type Task = {
  id: number;
  title: string;
  description: string;
  projectId: number;
  assignedUserId: number | null;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
};


export type TeamRole = "ADMIN" | "LEADER" | "MEMBER";

export type TeamMember = {
  id: number;
  name: string;
  initials: string;
  email: string;
  role: TeamRole;
  status: "ACTIVE" | "INACTIVE";
};



export const initialMembers: TeamMember[] = [
  {
    id: 1,
    name: "Ana Martínez",
    initials: "AM",
    email: "ana@taskflow.demo",
    role: "ADMIN",
    status: "ACTIVE",
  },
  {
    id: 2,
    name: "Juan Carlos",
    initials: "JC",
    email: "juan@taskflow.demo",
    role: "LEADER",
    status: "ACTIVE",
  },
  {
    id: 3,
    name: "Laura Pérez",
    initials: "LP",
    email: "laura@taskflow.demo",
    role: "MEMBER",
    status: "ACTIVE",
  },
  {
    id: 4,
    name: "María Rodríguez",
    initials: "MR",
    email: "maria@taskflow.demo",
    role: "MEMBER",
    status: "ACTIVE",
  },
];


export const initialTasks: Task[] = [
  {
    id: 1,
    title: "Diseñar pantalla de inicio",
    description: "Crear la propuesta visual del dashboard.",
    projectId: 1,
    assignedUserId: 1,
    status: "IN_PROGRESS",
    priority: "HIGH",
    dueDate: "2026-11-25",
  },
  {
    id: 2,
    title: "Crear prototipo de navegación",
    description: "Definir el flujo entre las diferentes secciones.",
    projectId: 1,
    assignedUserId: 2,
    status: "PENDING",
    priority: "MEDIUM",
    dueDate: "2026-11-27",
  },
  {
    id: 3,
    title: "Implementar autenticación",
    description: "Desarrollar el inicio y cierre de sesión.",
    projectId: 2,
    assignedUserId: 3,
    status: "IN_PROGRESS",
    priority: "HIGH",
    dueDate: "2026-11-29",
  },
  {
    id: 4,
    title: "Realizar pruebas de interfaz",
    description: "Verificar el funcionamiento de los formularios.",
    projectId: 2,
    assignedUserId: null,
    status: "PENDING",
    priority: "LOW",
    dueDate: "2026-12-03",
  },
  {
    id: 5,
    title: "Documentar funcionalidades",
    description: "Preparar la documentación del proyecto.",
    projectId: 3,
    assignedUserId: 4,
    status: "DONE",
    priority: "MEDIUM",
    dueDate: "2026-11-20",
  },
  {
    id: 6,
    title: "Definir estructura del portal",
    description: "Organizar las secciones principales del portal.",
    projectId: 4,
    assignedUserId: null,
    status: "PENDING",
    priority: "HIGH",
    dueDate: "2026-12-10",
  },
];
