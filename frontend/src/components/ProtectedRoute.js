import { Navigate } from 'react-router-dom';

// ProtectedRoute enforces that a user is logged in and optionally matches role(s)
export default function ProtectedRoute({ children, roles }) {
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null;
  if (!token || !user) return <Navigate to="/login" replace />;
  if (roles && roles.length && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}
