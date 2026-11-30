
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
  Menu,
  X,
  BookOpen,
  CircleHelp,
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

  const [menuOpen, setMenuOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  useEffect(() => {
    const updateSettings = () => {
      setSettings(getStoredSettings());
    };

    updateSettings();

    window.addEventListener("taskflow-settings-updated", updateSettings);
    window.addEventListener("storage", updateSettings);

    return () => {
      window.removeEventListener(
        "taskflow-settings-updated",
        updateSettings
      );
      window.removeEventListener("storage", updateSettings);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Cerrar ventana de ayuda con Escape.
  useEffect(() => {
    if (!helpOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setHelpOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [helpOpen]);

  return (
    <>
      <div className="mobile-menu-header">
        <div className="brand">
          <div className="brand-icon">
            <Zap size={21} fill="currentColor" />
          </div>
          <span>TaskFlow</span>
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {menuOpen && (
        <button
          type="button"
          className="mobile-menu-overlay"
          onClick={() => setMenuOpen(false)}
          aria-label="Cerrar menú de navegación"
        />
      )}

      <aside className={`sidebar ${menuOpen ? "mobile-open" : ""}`}>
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
                  onClick={() => setMenuOpen(false)}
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
            className={`nav-link ${
              pathname === "/settings" ? "active" : ""
            }`}
            onClick={() => setMenuOpen(false)}
          >
            <Settings size={19} />
            <span>Configuración</span>
          </Link>

          <button
            type="button"
            className="nav-link help-button"
            onClick={() => {
              setMenuOpen(false);
              setHelpOpen(true);
            }}
          >
            <HelpCircle size={19} />
            <span>Ayuda</span>
          </button>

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

      {/* Ventana de ayuda */}
      {helpOpen && (
        <div
          className="help-overlay"
          onClick={() => setHelpOpen(false)}
        >
          <section
            className="help-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="help-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="help-modal-header">
              <div className="help-modal-heading">
                <div className="help-modal-icon">
                  <BookOpen size={22} />
                </div>

                <div>
                  <h2 id="help-title">Centro de ayuda</h2>
                  <p>Conoce cómo utilizar TaskFlow</p>
                </div>
              </div>

              <button
                type="button"
                className="help-close-button"
                onClick={() => setHelpOpen(false)}
                aria-label="Cerrar ayuda"
              >
                <X size={21} />
              </button>
            </div>

            <div className="help-content">
              <div className="help-intro">
                <CircleHelp size={20} />
                <p>
                  TaskFlow te permite organizar proyectos, administrar
                  tareas y coordinar el trabajo de tu equipo desde un
                  solo lugar.
                </p>
              </div>

              <div className="help-section">
                <h3><FolderKanban size={18} /> Proyectos</h3>
                <p>
                  Ingresa a Proyectos para crear, editar y consultar
                  proyectos. Puedes actualizar su progreso, cambiar
                  su estado y archivarlos cuando sea necesario.
                </p>
              </div>

              <div className="help-section">
                <h3><CheckSquare size={18} /> Mis tareas</h3>
                <p>
                  Crea tareas, asígnalas a un proyecto y a un integrante
                  del equipo. También puedes establecer prioridades,
                  fechas de entrega y actualizar sus estados.
                </p>
              </div>

              <div className="help-section">
                <h3><Users size={18} /> Equipo</h3>
                <p>
                  Registra integrantes, asigna roles de administrador,
                  líder o miembro y administra su estado de actividad.
                </p>
              </div>

              <div className="help-section">
                <h3><Settings size={18} /> Configuración</h3>
                <p>
                  Personaliza el nombre de tu espacio de trabajo,
                  actualiza el nombre del administrador y configura
                  tus preferencias de notificaciones.
                </p>
              </div>

              <div className="help-note">
                <strong>Consejo:</strong> Los cambios realizados en
                proyectos, tareas e integrantes se conservan en este
                navegador mediante almacenamiento local.
              </div>
            </div>

            <div className="help-modal-footer">
              <button
                type="button"
                className="primary-button"
                onClick={() => setHelpOpen(false)}
              >
                Entendido
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
