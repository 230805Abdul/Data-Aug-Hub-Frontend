import { Navigate } from 'react-router-dom';
import { useAuth } from '../context';

const PrivateRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const token = localStorage.getItem('token');

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        backgroundColor: '#F8F8F8'
      }}>
        <p style={{
          fontFamily: 'Inter',
          fontSize: 'clamp(16px, 2vw, 18px)',
          color: '#000100'
        }}>Loading...</p>
      </div>
    );
  }

  // Redirect to login if no token or not authenticated
  if (!token || !isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default PrivateRoute;
