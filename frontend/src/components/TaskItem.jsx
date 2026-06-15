const statusLabels = {
  pending: 'Pending',
  'in-progress': 'In Progress',
  completed: 'Completed',
};

const TaskItem = ({ task, onEdit, onDelete, onToggleStatus }) => {
  return (
    <div className={`task-card priority-${task.priority}`}>
      <div className="task-card-header">
        <h4 className={task.status === 'completed' ? 'task-title done' : 'task-title'}>
          {task.title}
        </h4>
        <span className={`badge badge-${task.priority}`}>{task.priority}</span>
      </div>

      {task.description && <p className="task-description">{task.description}</p>}

      <div className="task-meta">
        <span className={`status status-${task.status}`}>{statusLabels[task.status]}</span>
        {task.dueDate && (
          <span className="due-date">
            Due: {new Date(task.dueDate).toLocaleDateString()}
          </span>
        )}
      </div>

      <div className="task-actions">
        <select value={task.status} onChange={(e) => onToggleStatus(task, e.target.value)}>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <button className="btn btn-small btn-outline" onClick={() => onEdit(task)}>Edit</button>
        <button className="btn btn-small btn-danger" onClick={() => onDelete(task._id)}>Delete</button>
      </div>
    </div>
  );
};

export default TaskItem;
