
"use client";

import { useState } from "react";
import { X } from "lucide-react";

import type { TeamMember, TeamRole } from "@/lib/tasks";

type MemberFormProps = {
  member?: TeamMember | null;
  members?: TeamMember[];
  onSave: (data: Omit<TeamMember, "id">) => void;
  onCancel: () => void;
};

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

export default function MemberForm({
  member,
  members = [],
  onSave,
  onCancel,
}: MemberFormProps) {
  const [name, setName] = useState(member?.name ?? "");
  const [email, setEmail] = useState(member?.email ?? "");
  const [role, setRole] = useState<TeamRole>(
    member?.role ?? "MEMBER"
  );
  const [status, setStatus] = useState<"ACTIVE" | "INACTIVE">(
    member?.status ?? "ACTIVE"
  );
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    // Validar nombre
    if (cleanName.length < 3 || cleanName.length > 60) {
      setError("El nombre debe tener entre 3 y 60 caracteres.");
      return;
    }

    const validName = /^[\p{L}\p{M}]+(?:[ '-][\p{L}\p{M}]+)*$/u;

    if (!validName.test(cleanName)) {
      setError(
        "El nombre solo puede contener letras, espacios, apóstrofes o guiones."
      );
      return;
    }

    // Validar correo
    if (cleanEmail.length > 100) {
      setError("El correo no puede superar los 100 caracteres.");
      return;
    }

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!validEmail.test(cleanEmail)) {
      setError("Ingresa un correo electrónico válido.");
      return;
    }

    // Evitar correos duplicados
    const emailAlreadyExists = members.some(
      (existingMember) =>
        existingMember.email.trim().toLowerCase() === cleanEmail &&
        existingMember.id !== member?.id
    );

    if (emailAlreadyExists) {
      setError("Ya existe un integrante registrado con ese correo.");
      return;
    }

    onSave({
      name: cleanName,
      initials: getInitials(cleanName),
      email: cleanEmail,
      role,
      status,
    });
  }

  return (
    <div className="modal-overlay">
      <form className="member-form" onSubmit={handleSubmit}>
        <div className="form-header">
          <div>
            <h2>{member ? "Editar integrante" : "Nuevo integrante"}</h2>
            <p>Completa la información del integrante del equipo.</p>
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
          <label htmlFor="member-name">Nombre completo</label>
          <input
            id="member-name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Ej. Ana Martínez"
            minLength={3}
            maxLength={60}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="member-email">Correo electrónico</label>
          <input
            id="member-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="nombre@correo.com"
            maxLength={100}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="member-role">Rol del integrante</label>
          <select
            id="member-role"
            value={role}
            onChange={(event) =>
              setRole(event.target.value as TeamRole)
            }
          >
            <option value="ADMIN">Administrador</option>
            <option value="LEADER">Líder</option>
            <option value="MEMBER">Miembro</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="member-status">Estado</label>
          <select
            id="member-status"
            value={status}
            onChange={(event) =>
              setStatus(event.target.value as "ACTIVE" | "INACTIVE")
            }
          >
            <option value="ACTIVE">Activo</option>
            <option value="INACTIVE">Inactivo</option>
          </select>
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
            {member ? "Guardar cambios" : "Agregar integrante"}
          </button>
        </div>
      </form>
    </div>
  );
}
