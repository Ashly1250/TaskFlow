
import {
  CalendarDays,
  Pencil,
  UserRound,
  CircleCheck,
} from "lucide-react";

import type { Task, TeamMember } from "@/lib/tasks";

type TaskCardProps = {
  task: Task;
  projectName: string;
  members: TeamMember[];
  onEdit: (task: Task) => void;
  onStatusChange: (taskId: number, status: Task["status"]) => void;
};

const statusLabels = {
  PENDING: "Pendiente",
  IN_PROGRESS: "En progreso",
  DONE: "Completada",
};

const priorityLabels = {
  LOW: "Baja",
  MEDIUM: "Media",
  HIGH: "Alta",
};

export default function TaskCard({
  task,
  projectName,
  members,
  onEdit,
  onStatusChange,
}: TaskCardProps) {
  const assignedMember = members.find(
    (member) => member.id === task.assignedUserId
  );

  return (
    <article className="task-card">
      <div className="task-card-top">
        <span className={`task-priority priority-${task.priority.toLowerCase()}`}>
          {priorityLabels[task.priority]}
        </span>

        <button
          type="button"
          className="task-edit-button"
          onClick={() => onEdit(task)}
          aria-label={`Editar ${task.title}`}
          title="Editar tarea"
        >
          <Pencil size={16} />
        </button>
      </div>

      <div className="task-card-content">
        <h3>{task.title}</h3>
        <p>{task.description}</p>
        <span className="task-project">{projectName}</span>
      </div>

      <div className="task-card-footer">
        <div className="task-assignee">
          <UserRound size={15} />

          {assignedMember ? (
            <span>
              <span className="task-avatar">
                {assignedMember.initials}
              </span>
              {assignedMember.name}
            </span>
          ) : (
            <span className="unassigned-label">Sin asignar</span>
          )}
        </div>

        <div className="task-due-date">
          <CalendarDays size={15} />
          {task.dueDate}
        </div>
      </div>

      <div className="task-card-bottom">
        <label htmlFor={`status-${task.id}`}>Estado</label>

        <select
          id={`status-${task.id}`}
          value={task.status}
          onChange={(event) =>
            onStatusChange(
              task.id,
              event.target.value as Task["status"]
            )
          }
        >
          <option value="PENDING">Pendiente</option>
          <option value="IN_PROGRESS">En progreso</option>
          <option value="DONE">Completada</option>
        </select>

        {task.status === "DONE" && (
          <CircleCheck size={17} className="task-completed-icon" />
        )}
      </div>
    </article>
  );
}
