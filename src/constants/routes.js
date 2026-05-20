export const ROUTES = {
  home: '/',
  login: '/login',
  signup: '/signup',
  dashboard: '/dashboard',
  tasks: '/tasks',
  projects: '/projects',
  projectDetail: (id) => `/projects/${id}`,
  users: '/users',
  unauthorized: '/unauthorized',
};
