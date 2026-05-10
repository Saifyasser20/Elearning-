import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function ProtectedRoute({ children, roles }) {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  if (roles && !roles.includes(user?.role)) {
    const redirects = { Admin: '/admin', Instructor: '/instructor', Student: '/courses' };
    return <Navigate to={redirects[user?.role] || '/'} replace />;
  }

  return children;
}
