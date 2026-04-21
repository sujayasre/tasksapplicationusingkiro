export default function TaskCard({ task, onEdit, onDelete }) {
  return (
    <article className={`task-card priority-${task.priority}`}>
      <div className="task-header">
        <h3>{task.title}</h3>
        <span className={`badge status-${task.status}`}>{task.status}</span>
      </div>
      {task.description && <p className="task-desc">{task.description}</p>}
      <div className="task-footer">
        <span className={`badge priority-badge-${task.priority}`}>{task.priority}</span>
        <div className="task-actions">
          <button className="btn btn-sm btn-edit" onClick={() => onEdit(task)} aria-label={`Edit ${task.title}`}>Edit</button>
          <button className="btn btn-sm btn-delete" onClick={() => onDelete(task._id)} aria-label={`Delete ${task.title}`}>Delete</button>
        </div>
      </div>
    </article>
  );
}
