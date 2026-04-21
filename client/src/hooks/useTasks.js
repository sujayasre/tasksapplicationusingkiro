import { useState, useEffect, useCallback } from 'react';
import * as api from '../services/api';

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const { data } = await api.fetchTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const add = async (task) => {
    const { data } = await api.createTask(task);
    setTasks((prev) => [data, ...prev]);
  };

  const update = async (id, task) => {
    const { data } = await api.updateTask(id, task);
    setTasks((prev) => prev.map((t) => (t._id === id ? data : t)));
  };

  const remove = async (id) => {
    await api.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t._id !== id));
  };

  return { tasks, loading, error, add, update, remove, reload: load };
};
