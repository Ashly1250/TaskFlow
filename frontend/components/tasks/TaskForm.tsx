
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
    task?.assignedUserId != null
      ? String(task.assignedUserId)
      : ""
  );
  const [status, setStatus] = useState<TaskStatus>(
    task?.status ?? "PENDING"
  );
  const [priority, setPriority] = useState<TaskPriority>(
    task?.priority ?? "MEDIUM"
  );
  const [dueDate, setDueDate] = useState(task?.dueDate ?? "");
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    // Validar título.
    const cleanTitle = title.trim();

    if (cleanTitle.length < 3 || cleanTitle.length > 80) {
      setError("El título debe tener entre 3 y 80 caracteres.");
      return;
    }

    // Validar descripción.
    const cleanDescription = description.trim();

    if (cleanDescription.length > 300) {
      setError("La descripción no puede superar los 300 caracteres.");
      return;
    }

    // Validar proyecto.
    const selectedProjectId = Number(projectId);

    const selectedProject = projects.find(
      (project) => project.id === selectedProjectId
    );

    if (!projectId || !selectedProject) {
      setError("Debes seleccionar un proyecto válido.");
      return;
    }

    // Validar responsable.
    let selectedUserId: number | null = null;

    if (assignedUserId !== "") {
      selectedUserId = Number(assignedUserId);

      const selectedMember = members.find(
        (member) =>
          member.id === selectedUserId &&
          (member.status === "ACTIVE" ||
            member.id === task?.assignedUserId)
      );

      if (!selectedMember) {
        setError("El responsable seleccionado no está disponible.");
        return;
      }
    }

    // Validar fecha.
    if (!dueDate) {
      setError("Debes seleccionar una fecha límite.");
      return;
    }

    const selectedDate = new Date(`${dueDate}T00:00:00`);

    if (
      Number.isNaN(selectedDate.getTime()) ||
      selectedDate.toISOString().slice(0, 10) !== dueDate
    ) {
      setError("La fecha seleccionada no es válida.");
      return;
    }

    // Guardar tarea.
    onSave({
      title: cleanTitle,
      description: cleanDescription,
      projectId: selectedProjectId,
      assignedUserId: selectedUserId,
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

        {error && (
          <div className="form-error" role="alert">
            {error}
          </div>
        )}

        <div className="form-group">
          <label htmlFor="task-title">Nombre de la tarea *</label>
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
          <label htmlFor="task-project">Proyecto *</label>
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
                  {member.status === "INACTIVE" ? " (Inactivo)" : ""}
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
            <label htmlFor="task-date">Fecha límite *</label>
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
