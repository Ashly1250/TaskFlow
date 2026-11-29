
import {
  initialProjects,
  type Project,
} from "@/lib/projects";

const STORAGE_KEY = "taskflow-projects";

export function getStoredProjects(): Project[] {
  if (typeof window === "undefined") {
    return initialProjects;
  }

  try {
    const storedProjects = localStorage.getItem(STORAGE_KEY);

    if (!storedProjects) {
      return initialProjects;
    }

    const parsedProjects: unknown = JSON.parse(storedProjects);

    if (!Array.isArray(parsedProjects)) {
      return initialProjects;
    }

    return parsedProjects as Project[];
  } catch (error) {
    console.error("Error al cargar los proyectos:", error);
    return initialProjects;
  }
}

export function saveStoredProjects(projects: Project[]): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(projects)
    );
  } catch (error) {
    console.error("Error al guardar los proyectos:", error);
  }
}
