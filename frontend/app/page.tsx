
"use client";

import Sidebar from "@/components/layout/Sidebar";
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
} from "lucide-react";

const projects = [
  {
    name: "Rediseño de plataforma",
    category: "Diseño UI/UX",
    progress: 75,
    color: "purple",
    members: ["AM", "JC", "LP"],
    date: "28 Nov, 2026",
  },
  {
    name: "Aplicación móvil",
    category: "Desarrollo",
    progress: 45,
    color: "blue",
    members: ["AM", "MR"],
    date: "02 Dic, 2026",
  },
  {
    name: "Estrategia de marketing",
    category: "Marketing",
    progress: 90,
    color: "orange",
    members: ["JC", "LP", "MR"],
    date: "25 Nov, 2026",
  },
];

const tasks = [
  {
    title: "Diseñar la página de inicio",
    project: "Rediseño de plataforma",
    priority: "Alta",
    status: "En progreso",
    color: "purple",
  },
  {
    title: "Revisar los requisitos del proyecto",
    project: "Aplicación móvil",
    priority: "Media",
    status: "Pendiente",
    color: "orange",
  },
  {
    title: "Preparar presentación de avances",
    project: "Estrategia de marketing",
    priority: "Baja",
    status: "Completada",
    color: "green",
  },
];

export default function Home() {
  return (
    <div className="app-container">
      <Sidebar />

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Workspace</span>
            <span>/</span>
            <strong>Dashboard</strong>
          </div>

          <div className="topbar-actions">
            <button className="icon-button" aria-label="Buscar">
              <Search size={19} />
            </button>
            <button className="icon-button notification" aria-label="Notificaciones">
              <Bell size={19} />
              <span />
            </button>
            <div className="topbar-avatar">AM</div>
          </div>
        </header>

        <div className="dashboard-content">
          <section className="welcome-section">
            <div>
              <p className="eyebrow">VIERNES, 21 DE NOVIEMBRE DE 2026</p>
              <h1>¡Hola, Administrador! <span>👋</span></h1>
              <p className="welcome-description">
                Aquí tienes un resumen de lo que está pasando en tu espacio de trabajo.
              </p>
            </div>

            <button className="primary-button">
              <Plus size={18} />
              Nuevo proyecto
            </button>
          </section>

          <section className="stats-grid">
            <article className="stat-card">
              <div className="stat-top">
                <span>Proyectos activos</span>
                <div className="stat-icon purple-bg">
                  <FolderKanbanIcon />
                </div>
              </div>
              <h2>12</h2>
              <p><span className="positive">+2</span> respecto al mes pasado</p>
            </article>

            <article className="stat-card">
              <div className="stat-top">
                <span>Tareas pendientes</span>
                <div className="stat-icon orange-bg">
                  <Clock3 size={20} />
                </div>
              </div>
              <h2>24</h2>
              <p><span className="positive">8 tareas</span> para esta semana</p>
            </article>

            <article className="stat-card">
              <div className="stat-top">
                <span>Tareas completadas</span>
                <div className="stat-icon green-bg">
                  <CheckCircle2 size={20} />
                </div>
              </div>
              <h2>48</h2>
              <p><span className="positive">+12%</span> de productividad</p>
            </article>

            <article className="stat-card">
              <div className="stat-top">
                <span>Miembros del equipo</span>
                <div className="stat-icon blue-bg">
                  <Users size={20} />
                </div>
              </div>
              <h2>08</h2>
              <p>En tu espacio de trabajo</p>
            </article>
          </section>

          <section className="content-grid">
            <div className="panel projects-panel">
              <div className="panel-header">
                <div>
                  <h3>Proyectos recientes</h3>
                  <p>Seguimiento de tus proyectos activos</p>
                </div>
                <button className="text-button">
                  Ver todos <ArrowUpRight size={16} />
                </button>
              </div>

              <div className="projects-list">
                {projects.map((project) => (
                  <article className="project-item" key={project.name}>
                    <div className="project-heading">
                      <div>
                        <span className={`project-dot ${project.color}`} />
                        <strong>{project.name}</strong>
                        <small>{project.category}</small>
                      </div>
                      <button className="more-button" aria-label="Más opciones">
                        <MoreHorizontal size={20} />
                      </button>
                    </div>

                    <div className="progress-info">
                      <span>Progreso</span>
                      <strong>{project.progress}%</strong>
                    </div>

                    <div className="progress-track">
                      <div
                        className={`progress-fill ${project.color}`}
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>

                    <div className="project-footer">
                      <div className="member-stack">
                        {project.members.map((member) => (
                          <span key={member}>{member}</span>
                        ))}
                      </div>
                      <span className="project-date">
                        <CalendarDays size={14} />
                        {project.date}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="panel tasks-panel">
              <div className="panel-header">
                <div>
                  <h3>Mis tareas</h3>
                  <p>Actividades recientes</p>
                </div>
                <button className="more-button" aria-label="Más opciones">
                  <MoreHorizontal size={20} />
                </button>
              </div>

              <div className="tasks-list">
                {tasks.map((task) => (
                  <article className="task-item" key={task.title}>
                    <div className="task-check">
                      {task.status === "Completada" ? (
                        <CheckCircle2 size={20} className="completed-check" />
                      ) : (
                        <Circle size={20} />
                      )}
                    </div>

                    <div className="task-details">
                      <strong>{task.title}</strong>
                      <small>{task.project}</small>
                      <div className="task-tags">
                        <span className={`priority ${task.color}`}>
                          {task.priority}
                        </span>
                        <span className="task-status">{task.status}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <button className="all-tasks-button">
                Ver todas las tareas
                <ArrowUpRight size={16} />
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

function FolderKanbanIcon() {
  return <CalendarDays size={20} />;
}
