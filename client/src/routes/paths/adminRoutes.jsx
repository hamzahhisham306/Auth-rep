import { lazy } from 'react';
import Loadable from '../Loadable';
import AuthGuard from '../AuthGuard';
import AdminLayout from '../../layouts/AdminLayout';
import NotificationPage from '../../pages/NotifcationPage';
import FullForm from '../../pages/FullForm';
const AdminDashboard = Loadable(lazy(() => import('../../pages/AdminDashboard')));

const adminRoutes = {
  path: 'admin',
  element: <AuthGuard allowedRoles={['admin']} />,
  children: [
    {
      path: '',
      element: <AdminLayout />,
      children: [
        {
          path: 'dashboard',
          element: <AdminDashboard />
        },
        {
          path:'notifications',
          element:<NotificationPage />
        },
        {
          path:"form",
          element:<FullForm />
        }
      ]
    }
  ]
};

export default adminRoutes;