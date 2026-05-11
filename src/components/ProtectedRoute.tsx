import { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const loc = useLocation();
  if (loading) {
    return (
      <div className="h-screen w-screen grid place-items-center bg-ink-900">
        <div className="h-8 w-8 rounded-full border-2 border-white/10 border-t-accent animate-spin" />
      </div>
    );
  }
  if (!user) return <Navigate to="/auth" state={{ from: loc.pathname }} replace />;
  if (user.onboarded === false) return <Navigate to="/onboarding" replace />;
  return <>{children}</>;
}
