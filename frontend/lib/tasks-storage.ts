import { initialTasks, type Task } from "@/lib/tasks";

const STORAGE_KEY = "taskflow-tasks";

export function getStoredTasks(): Task[] {
  if (typeof window === "undefined") {
    return initialTasks;
  }

  try {
    const storedTasks = localStorage.getItem(STORAGE_KEY);

    if (!storedTasks) {
      return initialTasks;
    }

    const parsedTasks: unknown = JSON.parse(storedTasks);

    if (!Array.isArray(parsedTasks)) {
      return initialTasks;
    }

    return parsedTasks as Task[];
  } catch (error) {
    console.error("Error al cargar las tareas:", error);
    return initialTasks;
  }
}

export function saveStoredTasks(tasks: Task[]): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Error al guardar las tareas:", error);
  }
}