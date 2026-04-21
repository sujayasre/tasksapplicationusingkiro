import { useState } from 'react';
import { useTasks } from '../hooks/useTasks';
import TaskForm from './TaskForm';
import TaskCard from './TaskCard';

export default function Dashboard() {
  const { tasks, loading, error, add, update, remove } = useTasks();
  const [editing, setEditing] = useState(null);

  const handleSubmit = async (form) => {
    try {
      if (editing) {
        await update(editing._id, form);
        setEditing(null);
      } else {
        await add(form);
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const stats = {
    total: tasks.length,
    pending: tasks.filter((t) => t.status === 'pending').length,
    inProgress: tasks.filter((t) => t.status === 'in-progress').length,
    completed: tasks.filter((t) => t.status === 'completed').length,
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Task Manager</h1>
        <p className="subtitle">Manage your tasks efficiently</p>
      </header>

      <section className="stats" aria-label="Task statistics">
        <div className="stat-card"><span className="stat-number">{stats.total}</span><span className="stat-label">Total</span></div>
        <div className="stat-card stat-pending"><span className="stat-number">{stats.pending}</span><span className="stat-label">Pending</span></div>
        <div className="stat-card stat-progress"><span className="stat-number">{stats.inProgress}</span><span className="stat-label">In Progress</span></div>
        <div className="stat-card stat-completed"><span className="stat-number">{stats.completed}</span><span className="stat-label">Completed</span></div>
      </section>

      <div className="main-content">
        <aside className="form-panel">
          <TaskForm onSubmit={handleSubmit} editingTask={editing} onCancel={() => setEditing(null)} />
        </aside>

        <section className="tasks-panel" aria-label="Tasks list">
          {loading && <p className="loading">Loading tasks...</p>}
          {error && <p className="error-msg">{error}</p>}
          {!loading && !tasks.length && <p className="empty">No tasks yet. Create one!</p>}
          <div className="tasks-grid">
            {tasks.map((task) => (
              <TaskCard key={task._id} task={task} onEdit={setEditing} onDelete={remove} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
