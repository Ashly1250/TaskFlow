
import {
  Mail,
  Pencil,
  UserRound,
  ShieldCheck,
  Users,
  CircleUserRound,
} from "lucide-react";

import type { TeamMember } from "@/lib/tasks";

type MemberCardProps = {
  member: TeamMember;
  onEdit: (member: TeamMember) => void;
  onToggleStatus: (memberId: number) => void;
};

const roleLabels = {
  ADMIN: "Administrador",
  LEADER: "Líder",
  MEMBER: "Miembro",
};

export default function MemberCard({
  member,
  onEdit,
  onToggleStatus,
}: MemberCardProps) {
  const roleIcons = {
    ADMIN: ShieldCheck,
    LEADER: Users,
    MEMBER: CircleUserRound,
  };

  const RoleIcon = roleIcons[member.role];

  return (
    <article className="member-card">
      <div className="member-card-header">
        <div className="member-avatar">
          {member.initials}
        </div>

        <button
          type="button"
          className="member-edit-button"
          onClick={() => onEdit(member)}
          title="Editar integrante"
          aria-label={`Editar ${member.name}`}
        >
          <Pencil size={16} />
        </button>
      </div>

      <div className="member-card-info">
        <h3>{member.name}</h3>

        <p className="member-email">
          <Mail size={14} />
          {member.email}
        </p>
      </div>

      <div className="member-card-details">
        <span className={`member-role role-${member.role.toLowerCase()}`}>
          <RoleIcon size={14} />
          {roleLabels[member.role]}
        </span>

        <span
          className={`member-status ${
            member.status === "ACTIVE" ? "status-active" : "status-inactive"
          }`}
        >
          <span className="status-dot" />
          {member.status === "ACTIVE" ? "Activo" : "Inactivo"}
        </span>
      </div>

      <div className="member-card-footer">
        <div className="member-id">
          <UserRound size={14} />
          Integrante #{member.id}
        </div>

        <button
          type="button"
          className="member-status-button"
          onClick={() => onToggleStatus(member.id)}
        >
          {member.status === "ACTIVE" ? "Desactivar" : "Activar"}
        </button>
      </div>
    </article>
  );
}
