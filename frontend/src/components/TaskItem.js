import React from 'react';

function TaskItem({ task, onStatusChange, onDelete }) {
  return (
    <tr>
      <td>{task.title}</td>
      <td>{task.description}</td>
      <td>{task.dueDate || '-'}</td>
      <td>
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
        >
          <option value="PENDING">Pending</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="DONE">Done</option>
        </select>
      </td>
      <td>
        <button className="delete-btn" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </td>
    </tr>
  );
}

export default TaskItem;
