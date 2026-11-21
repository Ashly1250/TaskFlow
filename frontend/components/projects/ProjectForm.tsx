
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
  const [members, setMembers] = useState(project?.members.join(", ") ?? "AM");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    onSave({
      name: name.trim(),
      description: description.trim(),
      category,
      dueDate,
      progress,
      members: members
        .split(",")
        .map((member) => member.trim().toUpperCase())
        .filter(Boolean),
      status: progress === 100 ? "Completado" : project?.status === "En pausa" ? "En pausa" : "Activo",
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

          <button type="button" className="form-close" onClick={onCancel}>
            ×
          </button>
        </div>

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
          <button type="button" className="secondary-button" onClick={onCancel}>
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
