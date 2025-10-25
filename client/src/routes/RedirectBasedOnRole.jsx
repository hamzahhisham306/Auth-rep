import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

const RedirectBasedOnRole = () => {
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

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (role === 'admin') {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return <Navigate to="/user/home" replace />;
};

export default RedirectBasedOnRole;