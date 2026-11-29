
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  ListTodo,
  Clock3,
  CircleCheck,
  ClipboardList,
} from "lucide-react";

import Sidebar from "@/components/layout/Sidebar";
import TaskCard from "@/components/tasks/TaskCard";
import TaskForm from "@/components/tasks/TaskForm";

import {
  initialTasks,
  initialMembers,
  type Task,
  type TaskStatus,
  type TeamMember,
} from "@/lib/tasks";

import type { Project } from "@/lib/projects";

import { getStoredProjects } from "@/lib/projects-storage";
import { getStoredMembers } from "@/lib/team-storage";

import {
  getStoredTasks,
  saveStoredTasks,
} from "@/lib/tasks-storage";

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [tasksLoaded, setTasksLoaded] = useState(false);

  const [members, setMembers] = useState<TeamMember[]>(initialMembers);
  const [membersLoaded, setMembersLoaded] = useState(false);

  const [projects, setProjects] = useState<Project[]>([]);
  const [projectsLoaded, setProjectsLoaded] = useState(false);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [priorityFilter, setPriorityFilter] = useState("ALL");
  const [projectFilter, setProjectFilter] = useState("ALL");

  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Cargar integrantes guardados.
  useEffect(() => {
    const storedMembers = getStoredMembers();

    setMembers(storedMembers);
    setMembersLoaded(true);
  }, []);

  // Cargar proyectos guardados.
  useEffect(() => {
    const storedProjects = getStoredProjects();

    setProjects(storedProjects);
    setProjectsLoaded(true);
  }, []);

  // Cargar tareas guardadas.
  useEffect(() => {
    const storedTasks = getStoredTasks();

    setTasks(storedTasks);
    setTasksLoaded(true);
  }, []);

  // Guardar tareas cuando cambien, después de cargarlas.
  useEffect(() => {
    if (!tasksLoaded) return;

    saveStoredTasks(tasks);
  }, [tasks, tasksLoaded]);

  // Proyectos disponibles para crear tareas nuevas.
  const activeProjects = useMemo(() => {
    return projects.filter((project) => !project.archived);
  }, [projects]);

  // Al editar, conservar el proyecto actual aunque esté archivado.
  const formProjects = useMemo(() => {
    const availableProjects = [...activeProjects];

    if (editingTask) {
      const currentProject = projects.find(
        (project) => project.id === editingTask.projectId
      );

      const alreadyIncluded = availableProjects.some(
        (project) => project.id === editingTask.projectId
      );

      if (currentProject && !alreadyIncluded) {
        availableProjects.push(currentProject);
      }
    }

    return availableProjects;
  }, [activeProjects, projects, editingTask]);

  // Mostrar integrantes activos en nuevas asignaciones.
  // Al editar, conservar también al responsable actual si está inactivo.
  const assignableMembers = useMemo(() => {
    return members.filter(
      (member) =>
        member.status === "ACTIVE" ||
        member.id === editingTask?.assignedUserId
    );
  }, [members, editingTask]);

  // Filtrar tareas.
  // Las tareas de proyectos archivados también permanecen visibles.
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const project = projects.find(
        (item) => item.id === task.projectId
      );

      const searchMatch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase()) ||
        (project?.name.toLowerCase().includes(search.toLowerCase()) ?? false);

      const statusMatch =
        statusFilter === "ALL" || task.status === statusFilter;

      const priorityMatch =
        priorityFilter === "ALL" || task.priority === priorityFilter;

      const projectMatch =
        projectFilter === "ALL" ||
        task.projectId === Number(projectFilter);

      return (
        searchMatch &&
        statusMatch &&
        priorityMatch &&
        projectMatch
      );
    });
  }, [
    tasks,
    projects,
    search,
    statusFilter,
    priorityFilter,
    projectFilter,
  ]);

  // Estadísticas.
  const pendingTasks = tasks.filter(
    (task) => task.status === "PENDING"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "IN_PROGRESS"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "DONE"
  ).length;

  // Comprobar que los datos necesarios ya se cargaron.
  const dataLoaded =
    tasksLoaded && membersLoaded && projectsLoaded;

  // Abrir formulario para crear una tarea.
  function handleNewTask() {
    if (!dataLoaded || activeProjects.length === 0) return;

    setEditingTask(null);
    setShowForm(true);
  }

  // Abrir formulario para editar una tarea.
  function handleEditTask(task: Task) {
    if (!dataLoaded) return;

    setEditingTask(task);
    setShowForm(true);
  }

  // Crear o actualizar una tarea.
  function handleSaveTask(data: Omit<Task, "id">) {
    if (editingTask) {
      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task.id === editingTask.id
            ? { ...data, id: editingTask.id }
            : task
        )
      );
    } else {
      const newTask: Task = {
        ...data,
        id: Date.now(),
      };

      setTasks((previousTasks) => [...previousTasks, newTask]);
    }

    setShowForm(false);
    setEditingTask(null);
  }

  // Cambiar estado desde la tarjeta.
  function handleStatusChange(
    taskId: number,
    newStatus: TaskStatus
  ) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId
          ? { ...task, status: newStatus }
          : task
      )
    );
  }

  // Cerrar formulario.
  function handleCancelForm() {
    setShowForm(false);
    setEditingTask(null);
  }

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <span className="breadcrumb">Gestión / Tareas</span>
          </div>

          <div className="topbar-right">
            <span className="user-name">Administrador</span>
            <div className="user-avatar">AD</div>
          </div>
        </header>

        <section className="dashboard-content">
          <div className="tasks-welcome">
            <div>
              <h1>Gestión de tareas</h1>
              <p>
                Organiza, asigna y realiza seguimiento de las tareas
                de tus proyectos.
              </p>
            </div>
          </div>

          {/* Estadísticas */}
          <div className="tasks-summary">
            <div className="tasks-summary-card">
              <span>
                <ClipboardList size={15} /> Total de tareas
              </span>
              <strong>{tasks.length}</strong>
            </div>

            <div className="tasks-summary-card">
              <span>
                <ListTodo size={15} /> Pendientes
              </span>
              <strong>{pendingTasks}</strong>
            </div>

            <div className="tasks-summary-card">
              <span>
                <Clock3 size={15} /> En progreso
              </span>
              <strong>{inProgressTasks}</strong>
            </div>

            <div className="tasks-summary-card">
              <span>
                <CircleCheck size={15} /> Completadas
              </span>
              <strong>{completedTasks}</strong>
            </div>
          </div>

          {/* Búsqueda, filtros y botón de creación */}
          <div className="tasks-toolbar">
            <div className="tasks-filters">
              <div className="project-search">
                <Search size={17} />
                <input
                  type="text"
                  className="tasks-search"
                  placeholder="Buscar tareas..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>

              <select
                className="tasks-filter"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                aria-label="Filtrar por estado"
              >
                <option value="ALL">Todos los estados</option>
                <option value="PENDING">Pendientes</option>
                <option value="IN_PROGRESS">En progreso</option>
                <option value="DONE">Completadas</option>
              </select>

              <select
                className="tasks-filter"
                value={priorityFilter}
                onChange={(event) => setPriorityFilter(event.target.value)}
                aria-label="Filtrar por prioridad"
              >
                <option value="ALL">Todas las prioridades</option>
                <option value="HIGH">Alta</option>
                <option value="MEDIUM">Media</option>
                <option value="LOW">Baja</option>
              </select>

              <select
                className="tasks-filter"
                value={projectFilter}
                onChange={(event) => setProjectFilter(event.target.value)}
                aria-label="Filtrar por proyecto"
              >
                <option value="ALL">Todos los proyectos</option>

                {projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                    {project.archived ? " (Archivado)" : ""}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              className="primary-button"
              onClick={handleNewTask}
              disabled={!dataLoaded || activeProjects.length === 0}
            >
              <Plus size={17} />
              Nueva tarea
            </button>
          </div>

          {/* Listado de tareas */}
          <div className="tasks-grid">
            {filteredTasks.map((task) => {
              const project = projects.find(
                (item) => item.id === task.projectId
              );

              const projectName = project
                ? `${project.name}${project.archived ? " (Archivado)" : ""}`
                : "Proyecto desconocido";

              return (
                <TaskCard
                  key={task.id}
                  task={task}
                  projectName={projectName}
                  members={members}
                  onEdit={handleEditTask}
                  onStatusChange={handleStatusChange}
                />
              );
            })}
          </div>

          {filteredTasks.length === 0 && (
            <div className="empty-tasks">
              <ClipboardList size={35} />
              <h3>No se encontraron tareas</h3>
              <p>
                Prueba cambiando los filtros o crea una nueva tarea.
              </p>
            </div>
          )}
        </section>
      </main>

      {/* Formulario modal */}
      {showForm && (
        <div className="modal-overlay">
          <TaskForm
            key={editingTask?.id ?? "new-task"}
            task={editingTask}
            members={assignableMembers}
            projects={formProjects.map((project) => ({
              id: project.id,
              name: project.name,
            }))}
            onSave={handleSaveTask}
            onCancel={handleCancelForm}
          />
        </div>
      )}
    </div>
  );
}
