import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

export default function EmptyState({
  icon: Icon, title, body, action,
}: { icon: LucideIcon; title: string; body?: string; action?: ReactNode }) {
  return (
    <div className="card p-10 text-center flex flex-col items-center">
      <div className="h-12 w-12 rounded-2xl bg-white/[0.04] grid place-items-center mb-4">
        <Icon className="h-5 w-5 text-text-muted" />
      </div>
      <h3 className="text-lg font-medium">{title}</h3>
      {body && <p className="text-text-muted text-sm mt-2 max-w-sm">{body}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
