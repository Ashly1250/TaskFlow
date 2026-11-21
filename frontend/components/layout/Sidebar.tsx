
"use client";

import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  Users,
  Settings,
  HelpCircle,
  LogOut,
  Zap,
} from "lucide-react";

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "Proyectos", icon: FolderKanban, active: false },
  { label: "Mis tareas", icon: CheckSquare, active: false },
  { label: "Equipo", icon: Users, active: false },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <Zap size={21} fill="currentColor" />
        </div>
        <span>TaskFlow</span>
      </div>

      <div className="workspace">
        <div className="workspace-avatar">T</div>
        <div>
          <strong>Mi espacio</strong>
          <small>Espacio de trabajo</small>
        </div>
      </div>

      <div className="menu-section">
        <span className="menu-label">MENÚ PRINCIPAL</span>

        <nav className="navigation">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.label}
                href="#"
                className={`nav-link ${item.active ? "active" : ""}`}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-bottom">
        <a href="#" className="nav-link">
          <Settings size={19} />
          <span>Configuración</span>
        </a>

        <a href="#" className="nav-link">
          <HelpCircle size={19} />
          <span>Ayuda</span>
        </a>

        <div className="sidebar-user">
          <div className="user-avatar">AM</div>
          <div className="user-info">
            <strong>Administrador</strong>
            <small>admin@taskflow.com</small>
          </div>
          <LogOut size={17} className="logout-icon" />
        </div>
      </div>
    </aside>
  );
}
