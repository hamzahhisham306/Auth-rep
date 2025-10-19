import { lazy } from 'react';
import Loadable from '../Loadable';
import AuthGuard from '../AuthGuard';
import UsersLayout from '../../layouts/UsersLayout';

const UserHome = Loadable(lazy(() => import('../../pages/UserHome')));

const usersRoutes = {
  path: 'user',
  element: <AuthGuard allowedRoles={['user']} />,
  children: [
    {
      path: '',
      element: <UsersLayout />,
      children: [
        {
          path: 'home',
          element: <UserHome />
        },
        {
            path:'hometwo',
            element: <div><h2>User Home Two</h2></div>
        }
      ]
    }
  ]
};

export default usersRoutes;