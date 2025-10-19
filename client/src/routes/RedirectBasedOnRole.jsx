import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

const RedirectBasedOnRole = () => {
  const { isAuthenticated, role } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (role === 'admin') {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return <Navigate to="/user/home" replace />;
};

export default RedirectBasedOnRole;