import React, { useEffect, useState } from 'react';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { getAllTasks, createTask, updateTaskStatus, deleteTask } from '../api/taskApi';

function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showWarmupMessage, setShowWarmupMessage] = useState(false);

  const loadTasks = async () => {
    const timer = setTimeout(() => {
      setShowWarmupMessage(true);
    }, 2500);

    try {
      const data = await getAllTasks();
      setTasks(data);
    } catch (err) {
      console.error('Error loading tasks:', err);
    } finally {
      clearTimeout(timer);
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleAddTask = async (task) => {
    try {
      await createTask(task);
      await loadTasks();
    } catch (err) {
      console.error('Error adding task:', err);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateTaskStatus(id, status);
      await loadTasks();
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      await loadTasks();
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Loading tasks...</p>
        {showWarmupMessage && (
          <p className="warmup-helper">
            ⚡ Waking up backend server (Render free tier spin-up can take up to 30s)
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="tasks-page">
      <div className="page-header">
        <h1>My Tasks</h1>
        <p className="page-subtitle">Create, manage, and track your tasks</p>
      </div>
      <TaskForm onAddTask={handleAddTask} />
      <TaskList
        tasks={tasks}
        onStatusChange={handleStatusChange}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default TasksPage;
