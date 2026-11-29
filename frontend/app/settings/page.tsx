
"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import {
  UserRound,
  Bell,
  Database,
  Save,
  CheckCircle2,
} from "lucide-react";

interface Settings {
  workspaceName: string;
  adminName: string;
  notifications: boolean;
}

const DEFAULT_SETTINGS: Settings = {
  workspaceName: "Mi espacio",
  adminName: "Administrador",
  notifications: true,
};

const STORAGE_KEY = "taskflow-settings";

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [loaded, setLoaded] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const storedSettings = localStorage.getItem(STORAGE_KEY);

      if (storedSettings) {
        const parsed: unknown = JSON.parse(storedSettings);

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
          setSettings({
            workspaceName: parsed.workspaceName,
            adminName: parsed.adminName,
            notifications: parsed.notifications,
          });
        }
      }
    } catch (err) {
      console.error("Error al cargar la configuración:", err);
      setError("No se pudo cargar la configuración guardada.");
    } finally {
      setLoaded(true);
    }
  }, []);

  const handleChange = (
    field: keyof Settings,
    value: string | boolean
  ) => {
    setSettings((previous) => ({
      ...previous,
      [field]: value,
    }));

    setSaved(false);
    setError("");
  };

  const handleSave = () => {
    const workspaceName = settings.workspaceName.trim();
    const adminName = settings.adminName.trim();

    if (workspaceName.length < 3 || workspaceName.length > 50) {
      setError("El nombre del espacio debe tener entre 3 y 50 caracteres.");
      return;
    }

    if (adminName.length < 3 || adminName.length > 60) {
      setError("El nombre del administrador debe tener entre 3 y 60 caracteres.");
      return;
    }

    try {
      const updatedSettings = {
        ...settings,
        workspaceName,
        adminName,
      };

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedSettings)
      );
      window.dispatchEvent(new Event("taskflow-settings-updated"));


      setSettings(updatedSettings);
      setSaved(true);
      setError("");
    } catch (err) {
      console.error("Error al guardar la configuración:", err);
      setSaved(false);
      setError("No se pudo guardar la configuración. Inténtalo nuevamente.");
    }
  };

  if (!loaded) {
    return (
      <div className="app-container">
        <Sidebar />
        <main className="main-content">
          <p>Cargando configuración...</p>
        </main>
      </div>
    );
  }

  
 return (
  <div className="app-container">
    <Sidebar />

    <main className="main-content">
      <header className="topbar">
        <div className="breadcrumb">
          <span>Workspace</span>
          <span>/</span>
          <strong>Configuración</strong>
        </div>
      </header>

      <div className="dashboard-content settings-page">
        <section className="welcome-section">
          <div>
            <p className="eyebrow">PREFERENCIAS</p>
            <h1>Configuración</h1>
            <p className="welcome-description">
              Personaliza tu espacio de trabajo y administra tus preferencias.
            </p>
          </div>
        </section>

        {/* Perfil */}
        <section className="settings-card">
          <div className="settings-card-header">
            <div className="settings-icon">
              <UserRound size={21} />
            </div>
            <div>
              <h3>Perfil del espacio de trabajo</h3>
              <p>Actualiza la información principal de tu espacio.</p>
            </div>
          </div>

          <div className="settings-fields">
            <div className="settings-field">
              <label htmlFor="workspaceName">
                Nombre del espacio de trabajo
              </label>
              <input
                id="workspaceName"
                type="text"
                value={settings.workspaceName}
                maxLength={50}
                onChange={(e) =>
                  handleChange("workspaceName", e.target.value)
                }
                placeholder="Ej. Mi espacio"
              />
            </div>

            <div className="settings-field">
              <label htmlFor="adminName">
                Nombre del administrador
              </label>
              <input
                id="adminName"
                type="text"
                value={settings.adminName}
                maxLength={60}
                onChange={(e) =>
                  handleChange("adminName", e.target.value)
                }
                placeholder="Ej. Administrador"
              />
            </div>
          </div>
        </section>

        {/* Notificaciones */}
        <section className="settings-card">
          <div className="settings-card-header">
            <div className="settings-icon">
              <Bell size={21} />
            </div>
            <div>
              <h3>Notificaciones</h3>
              <p>Administra tus preferencias de notificación.</p>
            </div>
          </div>

          <div className="settings-notification">
            <div>
              <strong>Notificaciones activadas</strong>
              <small>
                Preferencia para futuras notificaciones de TaskFlow.
              </small>
            </div>

            <label className="settings-switch" htmlFor="notifications">
              <input
                id="notifications"
                type="checkbox"
                checked={settings.notifications}
                onChange={(e) =>
                  handleChange("notifications", e.target.checked)
                }
              />
              <span />
            </label>
          </div>
        </section>

        {/* Información */}
        <section className="settings-card">
          <div className="settings-card-header">
            <div className="settings-icon">
              <Database size={21} />
            </div>
            <div>
              <h3>Información de TaskFlow</h3>
              <p>Detalles generales de la aplicación.</p>
            </div>
          </div>

          <div className="settings-info-grid">
            <div className="settings-info-item">
              <span>Aplicación</span>
              <strong>TaskFlow</strong>
            </div>

            <div className="settings-info-item">
              <span>Versión</span>
              <strong>1.0.0</strong>
            </div>

            <div className="settings-info-item">
              <span>Tipo de plataforma</span>
              <strong>Gestión de proyectos</strong>
            </div>
          </div>
        </section>

        {error && (
          <p className="settings-error" role="alert">
            {error}
          </p>
        )}

        <div className="settings-actions">
          {saved && (
            <span className="settings-save-message" role="status">
              <CheckCircle2 size={18} />
              Cambios guardados correctamente
            </span>
          )}

          <button
            className="primary-button"
            onClick={handleSave}
          >
            <Save size={18} />
            Guardar cambios
          </button>
        </div>
      </div>
    </main>
  </div>
 
);
}