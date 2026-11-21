
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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
  { label: "Dashboard", icon: LayoutDashboard, href: "/" },
  { label: "Proyectos", icon: FolderKanban, href: "/projects" },
  { label: "Mis tareas", icon: CheckSquare, href: "/tasks" },
  { label: "Equipo", icon: Users, href: "/team" },
];

export default function Sidebar() {
  const pathname = usePathname();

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
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${active ? "active" : ""}`}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-bottom">
        <Link
          href="/settings"
          className={`nav-link ${pathname === "/settings" ? "active" : ""}`}
        >
          <Settings size={19} />
          <span>Configuración</span>
        </Link>

        <a href="mailto:soporte@taskflow.com" className="nav-link">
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
