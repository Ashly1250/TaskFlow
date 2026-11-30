
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/layout/Sidebar";
import { toast } from "sonner";

import {
  Search,
  Bell,
  Plus,
  ArrowUpRight,
  Clock3,
  CheckCircle2,
  Circle,
  MoreHorizontal,
  CalendarDays,
  Users,
  FolderKanban,
} from "lucide-react";

import { getStoredProjects } from "@/lib/projects-storage";
import { getStoredTasks } from "@/lib/tasks-storage";
import { getStoredMembers } from "@/lib/team-storage";

import type { Project } from "@/lib/projects";
import type { Task, TeamMember } from "@/lib/tasks";

export default function Home() {
  // Estados principales
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [currentDate, setCurrentDate] = useState("");

  // Configuración del espacio de trabajo
  const [workspaceName, setWorkspaceName] = useState("Mi espacio");
  const [adminName, setAdminName] = useState("Administrador");

  // Cargar información y configuración después del montaje
  useEffect(() => {
    setProjects(getStoredProjects());
    setTasks(getStoredTasks());
    setMembers(getStoredMembers());

    // Actualizar configuración
    const updateSettings = () => {
      try {
        const storedSettings = localStorage.getItem("taskflow-settings");

        if (storedSettings) {
          const parsed: unknown = JSON.parse(storedSettings);

          if (
            parsed !== null &&
            typeof parsed === "object" &&
            "workspaceName" in parsed &&
            "adminName" in parsed &&
            typeof parsed.workspaceName === "string" &&
            typeof parsed.adminName === "string"
          ) {
            setWorkspaceName(parsed.workspaceName);
            setAdminName(parsed.adminName);
          } else {
            setWorkspaceName("Mi espacio");
            setAdminName("Administrador");
          }
        } else {
          setWorkspaceName("Mi espacio");
          setAdminName("Administrador");
        }
      } catch (error) {
        console.error("Error al cargar la configuración:", error);
      }
    };

    updateSettings();

    window.addEventListener(
      "taskflow-settings-updated",
      updateSettings
    );

    window.addEventListener("storage", updateSettings);

    // Obtener fecha actual
    const today = new Date();

    const formattedDate = new Intl.DateTimeFormat("es-CO", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(today);

    setCurrentDate(
      formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1)
    );

    setDataLoaded(true);

    // Limpiar eventos al desmontar el componente
    return () => {
      window.removeEventListener(
        "taskflow-settings-updated",
        updateSettings
      );

      window.removeEventListener("storage", updateSettings);
    };
  }, []);

  // Estadísticas
  const activeProjects = projects.filter(
    (project) => !project.archived && project.status === "Activo"
  );

  const pendingTasks = tasks.filter(
    (task) => task.status === "PENDING"
  );

  const completedTasks = tasks.filter(
    (task) => task.status === "DONE"
  );

  const activeMembers = members.filter(
    (member) => member.status === "ACTIVE"
  );

  // Información reciente
  const recentProjects = activeProjects.slice(0, 3);

  const recentTasks = [...tasks]
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 3);

  const projectColors = ["purple", "blue", "orange"];

  // Formato de fechas
  const formatDate = (date: string) => {
    if (!date) return "Sin fecha";

    const parsedDate = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Fecha inválida";
    }

    return new Intl.DateTimeFormat("es-CO", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(parsedDate);
  };

  // Iniciales del administrador
  const adminInitials = adminName
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  // Etiquetas de prioridad
  const getPriorityLabel = (priority: Task["priority"]) => {
    switch (priority) {
      case "HIGH":
        return "Alta";
      case "MEDIUM":
        return "Media";
      case "LOW":
        return "Baja";
    }
  };

  // Colores de prioridad
  const getPriorityColor = (priority: Task["priority"]) => {
    switch (priority) {
      case "HIGH":
        return "purple";
      case "MEDIUM":
        return "orange";
      case "LOW":
        return "green";
    }
  };

  // Etiquetas de estado
  const getStatusLabel = (status: Task["status"]) => {
    switch (status) {
      case "PENDING":
        return "Pendiente";
      case "IN_PROGRESS":
        return "En progreso";
      case "DONE":
        return "Completada";
    }
  };

  return (
    <div className="app-container">
      <Sidebar />

      <main className="main-content">
        {/* Barra superior */}
        <header className="topbar">
          <div className="breadcrumb">
            <span>{workspaceName}</span>
            <span>/</span>
            <strong>Dashboard</strong>
          </div>

          <div className="topbar-actions">
            {/* Buscar */}
            <Link
              href="/tasks"
              className="icon-button"
              aria-label="Buscar tareas"
              title="Ir a mis tareas"
            >
              <Search size={19} />
            </Link>

            {/* Notificaciones */}
            <button
              className="icon-button notification"
              aria-label="Notificaciones"
              title="Notificaciones"
              onClick={() => {
                toast.info(
                  "Las notificaciones estarán disponibles próximamente."
                );
              }}
            >
              <Bell size={19} />
              <span />
            </button>

            <div className="topbar-avatar">
              {adminInitials || "A"}
            </div>
          </div>
        </header>

        <div className="dashboard-content">
          {/* Bienvenida */}
          <section className="welcome-section">
            <div>
              <p className="eyebrow">
                {currentDate || "Cargando fecha..."}
              </p>

              <h1>
                ¡Hola, {adminName}! <span>👋</span>
              </h1>

              <p className="welcome-description">
                Aquí tienes un resumen de lo que está pasando en tu espacio
                de trabajo.
              </p>
            </div>

            <Link href="/projects" className="primary-button">
              <Plus size={18} />
              Nuevo proyecto
            </Link>
          </section>

          {/* Estadísticas */}
          <section className="stats-grid">
            <article className="stat-card">
              <div className="stat-top">
                <span>Proyectos activos</span>

                <div className="stat-icon purple-bg">
                  <FolderKanban size={20} />
                </div>
              </div>

              <h2>{dataLoaded ? activeProjects.length : "—"}</h2>
              <p>Proyectos en ejecución</p>
            </article>

            <article className="stat-card">
              <div className="stat-top">
                <span>Tareas pendientes</span>

                <div className="stat-icon orange-bg">
                  <Clock3 size={20} />
                </div>
              </div>

              <h2>{dataLoaded ? pendingTasks.length : "—"}</h2>
              <p>Por comenzar o atender</p>
            </article>

            <article className="stat-card">
              <div className="stat-top">
                <span>Tareas completadas</span>

                <div className="stat-icon green-bg">
                  <CheckCircle2 size={20} />
                </div>
              </div>

              <h2>{dataLoaded ? completedTasks.length : "—"}</h2>
              <p>Tareas finalizadas</p>
            </article>

            <article className="stat-card">
              <div className="stat-top">
                <span>Miembros del equipo</span>

                <div className="stat-icon blue-bg">
                  <Users size={20} />
                </div>
              </div>

              <h2>{dataLoaded ? activeMembers.length : "—"}</h2>
              <p>Integrantes activos</p>
            </article>
          </section>

          {/* Paneles principales */}
          <section className="content-grid">
            {/* Proyectos recientes */}
            <div className="panel projects-panel">
              <div className="panel-header">
                <div>
                  <h3>Proyectos recientes</h3>
                  <p>Seguimiento de tus proyectos activos</p>
                </div>

                <Link href="/projects" className="text-button">
                  Ver todos <ArrowUpRight size={16} />
                </Link>
              </div>

              <div className="projects-list">
                {recentProjects.length > 0 ? (
                  recentProjects.map((project, index) => {
                    const color =
                      projectColors[index % projectColors.length];

                    return (
                      <article className="project-item" key={project.id}>
                        <div className="project-heading">
                          <div>
                            <span className={`project-dot ${color}`} />

                            <strong>{project.name}</strong>

                            <small>{project.category}</small>
                          </div>

                          <Link
                            href="/projects"
                            className="more-button"
                            aria-label={`Ver proyectos: ${project.name}`}
                            title="Ver proyectos"
                          >
                            <MoreHorizontal size={20} />
                          </Link>
                        </div>

                        <div className="progress-info">
                          <span>Progreso</span>
                          <strong>{project.progress}%</strong>
                        </div>

                        <div className="progress-track">
                          <div
                            className={`progress-fill ${color}`}
                            style={{
                              width: `${project.progress}%`,
                            }}
                          />
                        </div>

                        <div className="project-footer">
                          <div className="member-stack">
                            {project.members.map(
                              (member, memberIndex) => (
                                <span
                                  key={`${project.id}-${memberIndex}`}
                                >
                                  {member}
                                </span>
                              )
                            )}
                          </div>

                          <span className="project-date">
                            <CalendarDays size={14} />
                            {formatDate(project.dueDate)}
                          </span>
                        </div>
                      </article>
                    );
                  })
                ) : (
                  <p className="empty-state">
                    No hay proyectos activos para mostrar.
                  </p>
                )}
              </div>
            </div>

            {/* Tareas recientes */}
            <div className="panel tasks-panel">
              <div className="panel-header">
                <div>
                  <h3>Mis tareas</h3>
                  <p>Actividades próximas según su fecha</p>
                </div>

                <Link
                  href="/tasks"
                  className="more-button"
                  aria-label="Ver todas las tareas"
                  title="Ver tareas"
                >
                  <MoreHorizontal size={20} />
                </Link>
              </div>

              <div className="tasks-list">
                {recentTasks.length > 0 ? (
                  recentTasks.map((task) => {
                    const project = projects.find(
                      (item) => item.id === task.projectId
                    );

                    return (
                      <article className="task-item" key={task.id}>
                        <div className="task-check">
                          {task.status === "DONE" ? (
                            <CheckCircle2
                              size={20}
                              className="completed-check"
                            />
                          ) : (
                            <Circle size={20} />
                          )}
                        </div>

                        <div className="task-details">
                          <strong>{task.title}</strong>

                          <small>
                            {project?.name ?? "Proyecto no disponible"}
                          </small>

                          <div className="task-tags">
                            <span
                              className={`priority ${getPriorityColor(
                                task.priority
                              )}`}
                            >
                              {getPriorityLabel(task.priority)}
                            </span>

                            <span className="task-status">
                              {getStatusLabel(task.status)}
                            </span>
                          </div>
                        </div>
                      </article>
                    );
                  })
                ) : (
                  <p className="empty-state">
                    Todavía no hay tareas registradas.
                  </p>
                )}
              </div>

              <Link href="/tasks" className="all-tasks-button">
                Ver todas las tareas
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
