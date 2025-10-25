import { lazy } from 'react';
import { Navigate } from 'react-router-dom';
import Loadable from '../Loadable';
import PublicGuard from '../PublicGuard';

const Login = Loadable(lazy(() => import('../../pages/Login')));

const PublicRoutes = {
  path: '/',
  element: <PublicGuard />,
  children: [
    {
      index: true,
      element: <Navigate to="/login" replace />
    },
    {
      path: 'login',
      element: <Login />
    }
  ]
};

export default PublicRoutes;