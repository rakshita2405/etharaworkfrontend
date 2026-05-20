import { Route, Routes } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { ThemeProvider } from '../context/ThemeContext';
import { GuestRoute, ProtectedRoute } from '../components/ProtectedRoute';
import { RoleRoute } from '../components/RoleRoute';
import { AuthLayout } from '../layouts/AppLayouts';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { ROLES } from '../constants/roles';
import HomeRedirect from '../pages/HomeRedirect';
import LoginPage from '../pages/LoginPage';
import SignupPage from '../pages/SignupPage';
import DashboardPage from '../pages/DashboardPage';
import TasksPage from '../pages/TasksPage';
import ProjectsPage from '../pages/ProjectsPage';
import ProjectDetailPage from '../pages/ProjectDetailPage';
import UsersPage from '../pages/UsersPage';
import UnauthorizedPage from '../pages/UnauthorizedPage';
import NotFoundPage from '../pages/NotFoundPage';
import { ROUTES } from '../constants/routes';

export default function AppRouter() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Routes>
          <Route path={ROUTES.home} element={<HomeRedirect />} />

          <Route element={<GuestRoute />}>
            <Route element={<AuthLayout />}>
              <Route path={ROUTES.login} element={<LoginPage />} />
              <Route path={ROUTES.signup} element={<SignupPage />} />
            </Route>
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route path={ROUTES.dashboard} element={<DashboardPage />} />
              <Route path={ROUTES.tasks} element={<TasksPage />} />

              <Route element={<RoleRoute roles={[ROLES.ADMIN]} />}>
                <Route path={ROUTES.projects} element={<ProjectsPage />} />
                <Route path="/projects/:projectId" element={<ProjectDetailPage />} />
                <Route path={ROUTES.users} element={<UsersPage />} />
              </Route>

              <Route path={ROUTES.unauthorized} element={<UnauthorizedPage />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
    </ThemeProvider>
  );
}
