const API_URL = 'http://localhost:3000/api/tasks';

const handleResponse = async (res) => {
  const data = await res.json();
  if (!data.success) throw new Error(data.error || 'Something went wrong');
  return data;
};

export const fetchTasks = () => fetch(API_URL).then(handleResponse);

export const createTask = (task) =>
  fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task),
  }).then(handleResponse);

export const updateTask = (id, task) =>
  fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task),
  }).then(handleResponse);

export const deleteTask = (id) =>
  fetch(`${API_URL}/${id}`, { method: 'DELETE' });
