import { lazy } from 'react';
import Loadable from '../Loadable';
import PublicGuard from '../PublicGuard';

const Login = Loadable(lazy(() => import('../../pages/Login')));

const PublicRoutes = {
  path: '/',
  element: <PublicGuard />,
  children: [
    {
      path: 'login',
      element: <Login />
    }
  ]
};

export default PublicRoutes;