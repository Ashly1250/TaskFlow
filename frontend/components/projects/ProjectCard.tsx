
import { CalendarDays, MoreHorizontal, Pencil, Archive } from "lucide-react";
import { Project } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
  onEdit: (project: Project) => void;
  onArchive: (id: number) => void;
};

export default function ProjectCard({
  project,
  onEdit,
  onArchive,
}: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className={`project-status ${project.status.toLowerCase().replace(" ", "-")}`}>
          {project.status}
        </span>

        <div className="project-card-actions">
          <button
            className="more-button"
            title="Editar proyecto"
            onClick={() => onEdit(project)}
          >
            <Pencil size={16} />
          </button>

          <button
            className="more-button"
            title="Archivar proyecto"
            onClick={() => onArchive(project.id)}
          >
            <Archive size={16} />
          </button>
        </div>
      </div>

      <div className="project-card-heading">
        <span className="project-category">{project.category}</span>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
      </div>

      <div className="project-card-progress">
        <div className="progress-info">
          <span>Progreso</span>
          <strong>{project.progress}%</strong>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill purple"
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </div>

      <div className="project-card-footer">
        <div className="member-stack">
          {project.members.map((member, index) => (
            <span key={`${member}-${index}`}>{member}</span>
          ))}
        </div>

        <span className="project-date">
          <CalendarDays size={14} />
          {project.dueDate}
        </span>
      </div>
    </article>
  );
}
