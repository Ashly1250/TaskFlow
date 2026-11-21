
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
  type TaskPriority,
  type TeamMember,
} from "@/lib/tasks";

import { initialProjects } from "@/lib/projects";
import { getStoredMembers } from "@/lib/team-storage";

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const [members, setMembers] = useState<TeamMember[]>(initialMembers);
  const [membersLoaded, setMembersLoaded] = useState(false);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [priorityFilter, setPriorityFilter] = useState("ALL");
  const [projectFilter, setProjectFilter] = useState("ALL");

  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Cargar integrantes compartidos desde localStorage.
  useEffect(() => {
    const storedMembers = getStoredMembers();

    setMembers(storedMembers);
    setMembersLoaded(true);
  }, []);

  // Solo mostrar proyectos que no estén archivados.
  const activeProjects = initialProjects.filter(
    (project) => !project.archived
  );

  // Mostrar integrantes activos para asignaciones nuevas.
  // Si editamos una tarea, conservamos su integrante actual,
  // aunque esté inactivo.
  const assignableMembers = members.filter(
    (member) =>
      member.status === "ACTIVE" ||
      member.id === editingTask?.assignedUserId
  );

  // Filtrar tareas según los criterios seleccionados.
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const project = initialProjects.find(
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

      const activeProjectMatch = activeProjects.some(
        (item) => item.id === task.projectId
      );

      return (
        searchMatch &&
        statusMatch &&
        priorityMatch &&
        projectMatch &&
        activeProjectMatch
      );
    });
  }, [tasks, search, statusFilter, priorityFilter, projectFilter]);

  // Calcular estadísticas.
  const pendingTasks = tasks.filter(
    (task) => task.status === "PENDING"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "IN_PROGRESS"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "DONE"
  ).length;

  // Abrir formulario para crear una tarea.
  function handleNewTask() {
    setEditingTask(null);
    setShowForm(true);
  }

  // Abrir formulario para editar una tarea.
  function handleEditTask(task: Task) {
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

  // Cambiar el estado directamente desde la tarjeta.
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
                {activeProjects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              className="primary-button"
              onClick={handleNewTask}
            >
              <Plus size={17} />
              Nueva tarea
            </button>
          </div>

          {/* Listado de tareas */}
          <div className="tasks-grid">
            {filteredTasks.map((task) => {
              const project = initialProjects.find(
                (item) => item.id === task.projectId
              );

              return (
                <TaskCard
                  key={task.id}
                  task={task}
                  projectName={project?.name ?? "Proyecto desconocido"}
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
            projects={activeProjects.map((project) => ({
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
