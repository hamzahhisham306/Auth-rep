import PublicRoutes from './paths/PublicRoutes';
import adminRoutes from './paths/adminRoutes';
import usersRoutes from './paths/usersRoutes';
import RedirectBasedOnRole from './RedirectBasedOnRole';

const routes = [
  PublicRoutes,
  adminRoutes,
  usersRoutes,
  {
    path: '/',
    element: <RedirectBasedOnRole />
  },
  {
    path: '*',
    element: <RedirectBasedOnRole />
  }
];

export default routes;