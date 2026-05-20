import api from './client';

export async function fetchProjects() {
  const { data } = await api.get('/projects');
  return data.data.projects;
}

export async function fetchProject(projectId) {
  const { data } = await api.get(`/projects/${projectId}`);
  return data.data.project;
}

export async function createProject(payload) {
  const { data } = await api.post('/projects', payload);
  return data.data.project;
}

export async function updateProject(projectId, payload) {
  const { data } = await api.patch(`/projects/${projectId}`, payload);
  return data.data.project;
}

export async function assignProjectMembers(projectId, memberIds) {
  const { data } = await api.put(`/projects/${projectId}/members`, { memberIds });
  return data.data.project;
}

export async function fetchProjectTasks(projectId, params = {}) {
  const { data } = await api.get(`/projects/${projectId}/tasks`, { params });
  return data.data.tasks;
}
