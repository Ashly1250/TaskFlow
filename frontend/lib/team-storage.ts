import { initialMembers, type TeamMember } from "@/lib/tasks";

const STORAGE_KEY = "taskflow-team-members";

// Obtener integrantes guardados en el navegador.
export function getStoredMembers(): TeamMember[] {
  if (typeof window === "undefined") {
    return initialMembers;
  }

  try {
    const storedMembers = localStorage.getItem(STORAGE_KEY);

    if (!storedMembers) {
      return initialMembers;
    }

    const parsedMembers: unknown = JSON.parse(storedMembers);

    if (!Array.isArray(parsedMembers)) {
      return initialMembers;
    }

    return parsedMembers as TeamMember[];
  } catch (error) {
    console.error("Error al cargar los integrantes:", error);
    return initialMembers;
  }
}

// Guardar integrantes en el navegador.
export function saveStoredMembers(members: TeamMember[]): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
  } catch (error) {
    console.error("Error al guardar los integrantes:", error);
  }
}