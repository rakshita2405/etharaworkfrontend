import { ROUTES } from '../constants/routes';
import { ROLES } from '../constants/roles';
import { IconDashboard, IconFolder, IconTasks, IconUsers } from '../components/icons/Icons';

export const NAV_ITEMS = [
  {
    to: ROUTES.dashboard,
    label: 'Overview',
    icon: IconDashboard,
    roles: [ROLES.ADMIN, ROLES.MEMBER],
  },
  {
    to: ROUTES.tasks,
    label: 'My tasks',
    labelAdmin: 'All tasks',
    icon: IconTasks,
    roles: [ROLES.ADMIN, ROLES.MEMBER],
  },
  {
    to: ROUTES.projects,
    label: 'Projects',
    icon: IconFolder,
    roles: [ROLES.ADMIN],
  },
  {
    to: ROUTES.users,
    label: 'Team',
    icon: IconUsers,
    roles: [ROLES.ADMIN],
  },
];
