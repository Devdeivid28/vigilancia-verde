import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
export function PermissionGate({ permission, children, route = false }: { permission: string; children: React.ReactNode; route?: boolean }) {
  const { hasPermission } = useAuth();
  return hasPermission(permission) ? <>{children}</> : route ? <Navigate to="/acesso-negado" replace /> : null;
}
