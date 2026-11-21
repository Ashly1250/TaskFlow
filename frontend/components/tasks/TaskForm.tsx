
"use client";

import { useState } from "react";
import { X } from "lucide-react";

import type {
  Task,
  TeamMember,
  TaskStatus,
  TaskPriority,
} from "@/lib/tasks";

type ProjectOption = {
  id: number;
  name: string;
};

type TaskFormProps = {
  task?: Task | null;
  members: TeamMember[];
  projects: ProjectOption[];
  onSave: (data: Omit<Task, "id">) => void;
  onCancel: () => void;
};

export default function TaskForm({
  task,
  members,
  projects,
  onSave,
  onCancel,
}: TaskFormProps) {
  const [title, setTitle] = useState(task?.title ?? "");
  const [description, setDescription] = useState(
    task?.description ?? ""
  );
  const [projectId, setProjectId] = useState(
    String(task?.projectId ?? "")
  );
  const [assignedUserId, setAssignedUserId] = useState(
    task?.assignedUserId ? String(task.assignedUserId) : ""
  );
  const [status, setStatus] = useState<TaskStatus>(
    task?.status ?? "PENDING"
  );
  const [priority, setPriority] = useState<TaskPriority>(
    task?.priority ?? "MEDIUM"
  );
  const [dueDate, setDueDate] = useState(task?.dueDate ?? "");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    onSave({
      title: title.trim(),
      description: description.trim(),
      projectId: Number(projectId),
      assignedUserId: assignedUserId
        ? Number(assignedUserId)
        : null,
      status,
      priority,
      dueDate,
    });
  }

  return (
    <div className="modal-overlay">
      <form className="task-form" onSubmit={handleSubmit}>
        <div className="form-header">
          <div>
            <h2>{task ? "Editar tarea" : "Nueva tarea"}</h2>
            <p>Completa la información de la tarea.</p>
          </div>

          <button
            type="button"
            className="form-close"
            onClick={onCancel}
            aria-label="Cerrar formulario"
          >
            <X size={20} />
          </button>
        </div>

        <div className="form-group">
          <label htmlFor="task-title">Nombre de la tarea</label>
          <input
            id="task-title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Ej. Diseñar pantalla de inicio"
            minLength={3}
            maxLength={80}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="task-description">Descripción</label>
          <textarea
            id="task-description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Describe brevemente la tarea..."
            maxLength={300}
            rows={3}
          />
        </div>

        <div className="form-group">
          <label htmlFor="task-project">Proyecto</label>
          <select
            id="task-project"
            value={projectId}
            onChange={(event) => setProjectId(event.target.value)}
            required
          >
            <option value="">Selecciona un proyecto</option>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="task-assignee">Responsable</label>
            <select
              id="task-assignee"
              value={assignedUserId}
              onChange={(event) =>
                setAssignedUserId(event.target.value)
              }
            >
              <option value="">Sin asignar</option>
              {members.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="task-priority">Prioridad</label>
            <select
              id="task-priority"
              value={priority}
              onChange={(event) =>
                setPriority(event.target.value as TaskPriority)
              }
            >
              <option value="LOW">Baja</option>
              <option value="MEDIUM">Media</option>
              <option value="HIGH">Alta</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="task-status">Estado</label>
            <select
              id="task-status"
              value={status}
              onChange={(event) =>
                setStatus(event.target.value as TaskStatus)
              }
            >
              <option value="PENDING">Pendiente</option>
              <option value="IN_PROGRESS">En progreso</option>
              <option value="DONE">Completada</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="task-date">Fecha límite</label>
            <input
              id="task-date"
              type="date"
              value={dueDate}
              onChange={(event) => setDueDate(event.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="secondary-button"
            onClick={onCancel}
          >
            Cancelar
          </button>

          <button type="submit" className="primary-button">
            {task ? "Guardar cambios" : "Crear tarea"}
          </button>
        </div>
      </form>
    </div>
  );
}
