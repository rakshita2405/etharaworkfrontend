import api from './client';

export async function fetchTasks(params = {}) {
  const { data } = await api.get('/tasks', { params });
  return data.data.tasks;
}

export async function createTask(payload) {
  const { data } = await api.post('/tasks', payload);
  return data.data.task;
}

export async function updateTask(taskId, payload) {
  const { data } = await api.patch(`/tasks/${taskId}`, payload);
  return data.data.task;
}

export async function updateTaskStatus(taskId, status) {
  const { data } = await api.patch(`/tasks/${taskId}/status`, { status });
  return data.data.task;
}

export async function deleteTask(taskId) {
  const { data } = await api.delete(`/tasks/${taskId}`);
  return data.data;
}
