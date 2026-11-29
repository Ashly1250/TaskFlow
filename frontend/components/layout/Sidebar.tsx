
"use client";

import { useEffect, useState } from "react";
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

interface SettingsData {
  workspaceName: string;
  adminName: string;
  notifications: boolean;
}

const DEFAULT_SETTINGS: SettingsData = {
  workspaceName: "Mi espacio",
  adminName: "Administrador",
  notifications: true,
};

const STORAGE_KEY = "taskflow-settings";

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/" },
  { label: "Proyectos", icon: FolderKanban, href: "/projects" },
  { label: "Mis tareas", icon: CheckSquare, href: "/tasks" },
  { label: "Equipo", icon: Users, href: "/team" },
];

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);

  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  return (words[0] || "A").substring(0, 2).toUpperCase();
}

function getStoredSettings(): SettingsData {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) return DEFAULT_SETTINGS;

    const parsed: unknown = JSON.parse(stored);

    if (
      parsed !== null &&
      typeof parsed === "object" &&
      "workspaceName" in parsed &&
      "adminName" in parsed &&
      "notifications" in parsed &&
      typeof parsed.workspaceName === "string" &&
      typeof parsed.adminName === "string" &&
      typeof parsed.notifications === "boolean"
    ) {
      return {
        workspaceName: parsed.workspaceName,
        adminName: parsed.adminName,
        notifications: parsed.notifications,
      };
    }

    return DEFAULT_SETTINGS;
  } catch (error) {
    console.error("Error al cargar la configuración:", error);
    return DEFAULT_SETTINGS;
  }
}

export default function Sidebar() {
  const pathname = usePathname();

  const [settings, setSettings] = useState<SettingsData>(
    DEFAULT_SETTINGS
  );

  useEffect(() => {
    const updateSettings = () => {
      setSettings(getStoredSettings());
    };

    // Cargar configuración al abrir el Sidebar.
    updateSettings();

    // Escuchar cambios guardados desde Configuración.
    window.addEventListener("taskflow-settings-updated", updateSettings);

    // Escuchar cambios realizados en otras pestañas.
    window.addEventListener("storage", updateSettings);

    return () => {
      window.removeEventListener(
        "taskflow-settings-updated",
        updateSettings
      );

      window.removeEventListener("storage", updateSettings);
    };
  }, []);

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <Zap size={21} fill="currentColor" />
        </div>
        <span>TaskFlow</span>
      </div>

      <div className="workspace">
        <div className="workspace-avatar">
          {getInitials(settings.workspaceName).charAt(0)}
        </div>

        <div>
          <strong>{settings.workspaceName}</strong>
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
          <div className="user-avatar">
            {getInitials(settings.adminName)}
          </div>

          <div className="user-info">
            <strong>{settings.adminName}</strong>
            <small>admin@taskflow.com</small>
          </div>

          <LogOut size={17} className="logout-icon" />
        </div>
      </div>
    </aside>
  );
}
