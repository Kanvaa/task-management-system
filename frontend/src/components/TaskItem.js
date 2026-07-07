import React from 'react';

function TaskItem({ task, onStatusChange, onDelete }) {
  const getStatusClass = (status) => {
    switch (status) {
      case 'DONE':
        return 'status-badge status-done';
      case 'IN_PROGRESS':
        return 'status-badge status-in-progress';
      case 'PENDING':
      default:
        return 'status-badge status-pending';
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <tr className="task-row">
      <td className="task-title-cell">
        <span className="task-title-text">{task.title}</span>
      </td>
      <td className="task-desc-cell">{task.description || '—'}</td>
      <td>{formatDate(task.dueDate)}</td>
      <td>
        <div className="status-cell">
          <span className={getStatusClass(task.status)}>
            {task.status === 'DONE' ? '✓ Done' : task.status === 'IN_PROGRESS' ? '● In Progress' : '○ Pending'}
          </span>
          <select
            className="status-select"
            value={task.status}
            onChange={(e) => onStatusChange(task.id, e.target.value)}
          >
            <option value="PENDING">Pending</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="DONE">Done</option>
          </select>
        </div>
      </td>
      <td>
        <button className="btn-danger btn-sm" onClick={() => onDelete(task.id)}>
          🗑️ Delete
        </button>
      </td>
    </tr>
  );
}

export default TaskItem;
