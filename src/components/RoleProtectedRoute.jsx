import { Navigate } from 'react-router-dom';
import { authService } from '../services/authService';

function RoleProtectedRoute({ children, requiredRole }) {
  const user = authService.getCurrentUser();
  
  if (!user || !authService.isAuthenticated()) {
    return <Navigate to="/login" />;
  }
  
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/'} />;
  }
  
  return children;
}

export default RoleProtectedRoute;