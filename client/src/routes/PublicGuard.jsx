import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';

const PublicGuard = () => {
  const { isAuthenticated, role, isInitialized, loading } = useSelector((state) => state.auth);

  if (!isInitialized || loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh' 
      }}>
        <h2>Loading...</h2>
      </div>
    );
  }

  if (isAuthenticated) {
    if (role === 'admin') {
      return <Navigate to="/admin/dashboard" replace />;
    }
    return <Navigate to="/user/home" replace />;
  }

  return <Outlet />;
};

export default PublicGuard;