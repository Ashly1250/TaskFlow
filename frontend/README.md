# TaskFlow – Gestión de proyectos y tareas

## 1. Descripción del proyecto

TaskFlow es una aplicación web diseñada para facilitar la organización y administración de proyectos, tareas e integrantes de un equipo de trabajo.

Su objetivo es centralizar la información, facilitar el seguimiento de actividades y ofrecer una interfaz sencilla, intuitiva y moderna.

## 2. Tecnologías utilizadas

- **Next.js 16:** framework para el desarrollo de la aplicación web.
- **React:** construcción de interfaces mediante componentes.
- **TypeScript:** tipado estático para mejorar la calidad del código.
- **Tailwind CSS:** herramientas para estilos y diseño.
- **Lucide React:** biblioteca de iconos.
- **Sonner:** visualización de mensajes y notificaciones emergentes.
- **LocalStorage:** almacenamiento local de la información en el navegador.

## 3. Funcionalidades implementadas

### Dashboard
- Resumen de proyectos activos.
- Cantidad de tareas pendientes y completadas.
- Número de integrantes activos.
- Visualización de proyectos y tareas recientes.
- Acceso rápido a las diferentes secciones.

### Proyectos
- Crear proyectos.
- Editar información.
- Consultar el progreso.
- Archivar proyectos.
- Restaurar proyectos archivados.
- Buscar y filtrar proyectos.

### Mis tareas
- Crear y editar tareas.
- Asignar tareas a proyectos e integrantes.
- Establecer prioridades y fechas de entrega.
- Actualizar el estado de las tareas.
- Buscar y filtrar tareas.

### Equipo
- Registrar integrantes.
- Editar información de los integrantes.
- Asignar roles: administrador, líder y miembro.
- Activar o desactivar integrantes.
- Buscar y filtrar integrantes.

### Configuración
- Personalizar el nombre del espacio de trabajo.
- Modificar el nombre del administrador.
- Configurar la preferencia de notificaciones.

### Otras características
- Diseño adaptable a dispositivos móviles.
- Menú lateral de navegación.
- Centro de ayuda con instrucciones de uso.
- Validación de formularios y mensajes de error.
- Persistencia de información mediante LocalStorage.

## 4. Estructura del proyecto

La estructura principal es la siguiente:

```text
TaskFlow/
│
├── frontend/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── projects/
│   │   ├── tasks/
│   │   ├── team/
│   │   ├── settings/
│   │   ├── layout.tsx
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── projects/
│   │   ├── tasks/
│   │   └── team/
│   │
│   ├── lib/
│   ├── public/
│   ├── package.json
│   └── tsconfig.json
│
└── README.md
```

## 5. Requisitos para ejecutar el proyecto

Antes de ejecutar la aplicación se necesita:

- Node.js instalado.
- npm (incluido con Node.js).
- Visual Studio Code u otro editor de código.

## 6. Instalación y ejecución

**Paso 1.** Clonar el repositorio:

```bash
git clone https://github.com/Ashly1250/TaskFlow.git
```

**Paso 2.** Entrar a la carpeta del proyecto:

```bash
cd TaskFlow/frontend
```

**Paso 3.** Instalar las dependencias:

```bash
npm install
```

**Paso 4.** Iniciar el servidor de desarrollo:

```bash
npm run dev
```

**Paso 5.** Abrir la aplicación en el navegador:

```text
http://localhost:3000
```

## 7. Validación y compilación

Para comprobar los tipos de TypeScript:

```bash
npx tsc --noEmit
```

Para generar la compilación de producción:

```bash
npm run build
```

## 8. Almacenamiento de información

En esta primera etapa, TaskFlow utiliza LocalStorage para conservar los datos de proyectos, tareas, integrantes y configuración en el navegador.

Esto permite mantener la información después de recargar la página en el mismo navegador.

La información no se sincroniza entre diferentes dispositivos ni usuarios.

## 9. Mejoras previstas

Para la siguiente etapa del proyecto se contempla:

- Implementación de una API REST.
- Integración con PostgreSQL.
- Desarrollo del backend con NestJS.
- Implementación de autenticación mediante JWT.
- Gestión de permisos según los roles de usuario.
- Persistencia centralizada de la información.
- Documentación de la API mediante Swagger.

## 10. Estado del proyecto

Primera etapa: desarrollo del frontend y sus funcionalidades principales.

Proyecto académico desarrollado para la asignatura de Aplicaciones Web.