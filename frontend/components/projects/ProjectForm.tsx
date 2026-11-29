
"use client";

import { useState } from "react";
import { Project } from "@/lib/projects";

type ProjectFormProps = {
  project?: Project | null;
  onSave: (data: Omit<Project, "id" | "archived">) => void;
  onCancel: () => void;
};

export default function ProjectForm({
  project,
  onSave,
  onCancel,
}: ProjectFormProps) {
  const [name, setName] = useState(project?.name ?? "");
  const [description, setDescription] = useState(project?.description ?? "");
  const [category, setCategory] = useState(project?.category ?? "Desarrollo");
  const [dueDate, setDueDate] = useState(project?.dueDate ?? "");
  const [progress, setProgress] = useState(project?.progress ?? 0);
  const [members, setMembers] = useState(
    project?.members.join(", ") ?? "AM"
  );
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    // Validar nombre.
    const cleanName = name.trim();

    if (cleanName.length < 3 || cleanName.length > 60) {
      setError("El nombre debe tener entre 3 y 60 caracteres.");
      return;
    }

    // Validar descripción.
    const cleanDescription = description.trim();

    if (cleanDescription.length < 5 || cleanDescription.length > 250) {
      setError("La descripción debe tener entre 5 y 250 caracteres.");
      return;
    }

    // Validar fecha.
    if (!dueDate) {
      setError("Debes seleccionar una fecha de entrega.");
      return;
    }

    const selectedDate = new Date(`${dueDate}T00:00:00`);
    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    if (Number.isNaN(selectedDate.getTime())) {
      setError("La fecha de entrega no es válida.");
      return;
    }

    if (selectedDate < currentDate && !project) {
      setError("La fecha de entrega no puede estar en el pasado.");
      return;
    }

    // Validar progreso.
    if (!Number.isInteger(progress) || progress < 0 || progress > 100) {
      setError("El progreso debe ser un número entero entre 0 y 100.");
      return;
    }

    // Limpiar y eliminar integrantes repetidos.
    const cleanMembers = [
      ...new Set(
        members
          .split(",")
          .map((member) => member.trim().toUpperCase())
          .filter(Boolean)
      ),
    ];

    // Determinar estado según progreso.
    const status =
      progress === 100
        ? "Completado"
        : project?.status === "En pausa"
          ? "En pausa"
          : "Activo";

    onSave({
      name: cleanName,
      description: cleanDescription,
      category,
      dueDate,
      progress,
      members: cleanMembers,
      status,
    });
  }

  return (
    <div className="modal-overlay">
      <form className="project-form" onSubmit={handleSubmit}>
        <div className="form-header">
          <div>
            <h2>{project ? "Editar proyecto" : "Nuevo proyecto"}</h2>
            <p>Completa la información del proyecto.</p>
          </div>

          <button
            type="button"
            className="form-close"
            onClick={onCancel}
            aria-label="Cerrar formulario"
          >
            ×
          </button>
        </div>

        {error && (
          <div className="form-error" role="alert">
            {error}
          </div>
        )}

        <label>
          Nombre del proyecto *
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej. Plataforma web"
            required
            minLength={3}
            maxLength={60}
          />
        </label>

        <label>
          Descripción *
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe brevemente el proyecto"
            required
            minLength={5}
            maxLength={250}
            rows={3}
          />
        </label>

        <label>
          Categoría
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Desarrollo</option>
            <option>Diseño UI/UX</option>
            <option>Marketing</option>
            <option>Investigación</option>
            <option>Otro</option>
          </select>
        </label>

        <div className="form-row">
          <label>
            Fecha de entrega *
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              required
            />
          </label>

          <label>
            Progreso (%)
            <input
              type="number"
              min="0"
              max="100"
              step="1"
              value={progress}
              onChange={(e) => setProgress(Number(e.target.value))}
              required
            />
          </label>
        </div>

        <label>
          Integrantes (separados por coma)
          <input
            value={members}
            onChange={(e) => setMembers(e.target.value)}
            placeholder="AM, JC, LP"
          />
        </label>

        <div className="form-actions">
          <button
            type="button"
            className="secondary-button"
            onClick={onCancel}
          >
            Cancelar
          </button>

          <button type="submit" className="primary-button">
            {project ? "Guardar cambios" : "Crear proyecto"}
          </button>
        </div>
      </form>
    </div>
  );
}
