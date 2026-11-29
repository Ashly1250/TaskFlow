
"use client";
import { useEffect, useMemo, useState } from "react";
import {
  getStoredMembers,
  saveStoredMembers,
} from "@/lib/team-storage";
import {
  Plus,
  Search,
  Users,
  UserCheck,
  UserX,
} from "lucide-react";

import Sidebar from "@/components/layout/Sidebar";
import MemberCard from "@/components/team/MemberCard";
import MemberForm from "@/components/team/MemberForm";
import type { TeamMember } from "@/lib/tasks";

export default function TeamPage() {
  const [members, setMembers] = useState<TeamMember[]>([]);  
  const [membersLoaded, setMembersLoaded] = useState(false);

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [showForm, setShowForm] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);

  // Cargar integrantes al entrar a la página.
  useEffect(() => {
    const storedMembers = getStoredMembers();

    setMembers(storedMembers);
    setMembersLoaded(true);
  }, []);

  // Guardar integrantes cada vez que cambien.
  useEffect(() => {
    if (!membersLoaded) return;

    saveStoredMembers(members);
  }, [members, membersLoaded]);
  // Filtrar integrantes.
  const filteredMembers = useMemo(() => {
    return members.filter((member) => {
      const searchMatch =
        member.name.toLowerCase().includes(search.toLowerCase()) ||
        member.email.toLowerCase().includes(search.toLowerCase());

      const roleMatch =
        roleFilter === "ALL" || member.role === roleFilter;

      const statusMatch =
        statusFilter === "ALL" || member.status === statusFilter;

      return searchMatch && roleMatch && statusMatch;
    });
  }, [members, search, roleFilter, statusFilter]);

  // Estadísticas.
  const activeMembers = members.filter(
    (member) => member.status === "ACTIVE"
  ).length;

  const inactiveMembers = members.filter(
    (member) => member.status === "INACTIVE"
  ).length;

  // Abrir formulario para agregar.
  function handleNewMember() {
    if (!membersLoaded) return;
    setEditingMember(null);
    setShowForm(true);
  }

  // Abrir formulario para editar.
  function handleEditMember(member: TeamMember) {
    setEditingMember(member);
    setShowForm(true);
  }

  // Guardar integrante nuevo o actualizado.
  function handleSaveMember(data: Omit<TeamMember, "id">) {
    if (editingMember) {
      setMembers((previousMembers) =>
        previousMembers.map((member) =>
          member.id === editingMember.id
            ? { ...data, id: editingMember.id }
            : member
        )
      );
    } else {
      const newMember: TeamMember = {
        ...data,
        id: Date.now(),
      };

      setMembers((previousMembers) => [
        ...previousMembers,
        newMember,
      ]);
    }

    setShowForm(false);
    setEditingMember(null);
  }

  // Activar o desactivar integrante.
  function handleToggleStatus(memberId: number) {
    setMembers((previousMembers) =>
      previousMembers.map((member) =>
        member.id === memberId
          ? {
              ...member,
              status:
                member.status === "ACTIVE" ? "INACTIVE" : "ACTIVE",
            }
          : member
      )
    );
  }

  function handleCancelForm() {
    setShowForm(false);
    setEditingMember(null);
  }

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <span className="breadcrumb">Gestión / Equipo</span>
          </div>

          <div className="topbar-right">
            <span className="user-name">Administrador</span>
            <div className="user-avatar">AD</div>
          </div>
        </header>

        <section className="dashboard-content">
          <div className="team-welcome">
            <div>
              <h1>Equipo de trabajo</h1>
              <p>
                Administra los integrantes, sus roles y su participación
                en TaskFlow.
              </p>
            </div>
          </div>

          {/* Estadísticas */}
          <div className="team-summary">
            <div className="team-summary-card">
              <span>
                <Users size={15} /> Total de integrantes
              </span>
              <strong>{members.length}</strong>
            </div>

            <div className="team-summary-card">
              <span>
                <UserCheck size={15} /> Integrantes activos
              </span>
              <strong>{activeMembers}</strong>
            </div>

            <div className="team-summary-card">
              <span>
                <UserX size={15} /> Integrantes inactivos
              </span>
              <strong>{inactiveMembers}</strong>
            </div>
          </div>

          {/* Búsqueda y filtros */}
          <div className="team-toolbar">
            <div className="team-filters">
              <div className="project-search">
                <Search size={17} />
                <input
                  type="text"
                  className="team-search"
                  placeholder="Buscar por nombre o correo..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>

              <select
                className="team-filter"
                value={roleFilter}
                onChange={(event) => setRoleFilter(event.target.value)}
                aria-label="Filtrar por rol"
              >
                <option value="ALL">Todos los roles</option>
                <option value="ADMIN">Administrador</option>
                <option value="LEADER">Líder</option>
                <option value="MEMBER">Miembro</option>
              </select>

              <select
                className="team-filter"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                aria-label="Filtrar por estado"
              >
                <option value="ALL">Todos los estados</option>
                <option value="ACTIVE">Activos</option>
                <option value="INACTIVE">Inactivos</option>
              </select>
            </div>

            <button
              type="button"
              className="primary-button"
              onClick={handleNewMember}
              disabled={!membersLoaded}
            >
              <Plus size={17} />
              Nuevo integrante
            </button>
          </div>

          {/* Tarjetas de integrantes */}
          <div className="team-grid">
            {filteredMembers.map((member) => (
              <MemberCard
                key={member.id}
                member={member}
                onEdit={handleEditMember}
                onToggleStatus={handleToggleStatus}
              />
            ))}
          </div>

          {filteredMembers.length === 0 && (
            <div className="empty-team">
              <Users size={35} />
              <h3>No se encontraron integrantes</h3>
              <p>
                Prueba modificando los filtros o agrega un nuevo integrante.
              </p>
            </div>
          )}
        </section>
      </main>

      {/* Formulario modal */}
      {showForm && (
        <MemberForm
          member={editingMember}
          members={members}
          onSave={handleSaveMember}
          onCancel={handleCancelForm}
        />
      )}
    </div>
  );
}
