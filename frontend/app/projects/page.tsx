
"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus, Search, FolderKanban, Archive, X } from "lucide-react";

import Sidebar from "@/components/layout/Sidebar";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectForm from "@/components/projects/ProjectForm";

import { type Project } from "@/lib/projects";
import {
  getStoredProjects,
  saveStoredProjects,
} from "@/lib/projects-storage";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [projectsLoaded, setProjectsLoaded] = useState(false);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Todos");
  const [showArchived, setShowArchived] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  // Cargar proyectos guardados al entrar a la página.
  useEffect(() => {
    const storedProjects = getStoredProjects();

    setProjects(storedProjects);
    setProjectsLoaded(true);
  }, []);

  // Guardar los proyectos cada vez que cambien.
  useEffect(() => {
    if (!projectsLoaded) return;

    saveStoredProjects(projects);
  }, [projects, projectsLoaded]);

  // Filtrar proyectos por búsqueda, estado y archivado.
  const visibleProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.name.toLowerCase().includes(search.toLowerCase()) ||
        project.category.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        filter === "Todos" || project.status === filter;

      return (
        matchesSearch &&
        matchesStatus &&
        project.archived === showArchived
      );
    });
  }, [projects, search, filter, showArchived]);

  // Crear o editar un proyecto.
  function saveProject(data: Omit<Project, "id" | "archived">) {
    if (editingProject) {
      setProjects((current) =>
        current.map((project) =>
          project.id === editingProject.id
            ? { ...project, ...data }
            : project
        )
      );
    } else {
      const newProject: Project = {
        ...data,
        id: Date.now(),
        archived: false,
      };

      setProjects((current) => [...current, newProject]);
    }

    setShowForm(false);
    setEditingProject(null);
  }

  // Archivar o restaurar un proyecto.
  function archiveProject(id: number) {
    const project = projects.find((item) => item.id === id);

    if (!project) return;

    const message = project.archived
      ? "¿Deseas restaurar este proyecto?"
      : "¿Deseas archivar este proyecto?";

    if (!window.confirm(message)) return;

    setProjects((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, archived: !item.archived }
          : item
      )
    );
  }

  // Abrir formulario de edición.
  function openEdit(project: Project) {
    setEditingProject(project);
    setShowForm(true);
  }

  // Abrir formulario de creación.
  function openCreate() {
    setEditingProject(null);
    setShowForm(true);
  }

  return (
    <div className="app-container">
      <Sidebar />

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Workspace</span>
            <span>/</span>
            <strong>Proyectos</strong>
          </div>
        </header>

        <div className="dashboard-content">
          <section className="projects-welcome">
            <div>
              <p className="eyebrow">GESTIÓN DE PROYECTOS</p>
              <h1>Mis proyectos</h1>
              <p className="welcome-description">
                Organiza, administra y supervisa el trabajo de tu equipo.
              </p>
            </div>

            {!showArchived && (
              <button className="primary-button" onClick={openCreate}>
                <Plus size={18} />
                Nuevo proyecto
              </button>
            )}
          </section>

          {/* Estadísticas */}
          <section className="project-summary">
            <article className="project-summary-card">
              <div className="stat-icon purple-bg">
                <FolderKanban size={20} />
              </div>
              <div>
                <span>Total de proyectos</span>
                <h2>{projects.filter((p) => !p.archived).length}</h2>
              </div>
            </article>

            <article className="project-summary-card">
              <div className="stat-icon green-bg">
                <FolderKanban size={20} />
              </div>
              <div>
                <span>Proyectos activos</span>
                <h2>
                  {
                    projects.filter(
                      (p) => !p.archived && p.status === "Activo"
                    ).length
                  }
                </h2>
              </div>
            </article>

            <article className="project-summary-card">
              <div className="stat-icon orange-bg">
                <Archive size={20} />
              </div>
              <div>
                <span>Archivados</span>
                <h2>{projects.filter((p) => p.archived).length}</h2>
              </div>
            </article>
          </section>

          {/* Búsqueda y filtros */}
          <section className="projects-toolbar">
            <div className="project-search">
              <Search size={18} />

              <input
                type="search"
                placeholder="Buscar proyectos..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              {search && (
                <button
                  onClick={() => setSearch("")}
                  aria-label="Limpiar búsqueda"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <select
              className="project-filter"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="Todos">Todos los estados</option>
              <option value="Activo">Activos</option>
              <option value="En pausa">En pausa</option>
              <option value="Completado">Completados</option>
            </select>

            <button
              className={`archive-toggle ${showArchived ? "selected" : ""}`}
              onClick={() => setShowArchived(!showArchived)}
            >
              <Archive size={16} />
              {showArchived ? "Ver proyectos" : "Archivados"}
            </button>
          </section>

          {/* Listado de proyectos */}
          <section className="projects-grid">
            {visibleProjects.length > 0 ? (
              visibleProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onEdit={openEdit}
                  onArchive={archiveProject}
                />
              ))
            ) : (
              <div className="empty-projects">
                <FolderKanban size={35} />
                <h3>No se encontraron proyectos</h3>
                <p>
                  Prueba con otra búsqueda o crea un nuevo proyecto.
                </p>

                {showArchived && (
                  <button
                    className="secondary-button"
                    onClick={() => setShowArchived(false)}
                  >
                    Volver a proyectos
                  </button>
                )}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Formulario de creación y edición */}
      {showForm && (
        <ProjectForm
          key={editingProject?.id ?? "new-project"}
          project={editingProject}
          onSave={saveProject}
          onCancel={() => {
            setShowForm(false);
            setEditingProject(null);
          }}
        />
      )}
    </div>
  );
}
