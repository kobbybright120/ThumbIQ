import { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Sparkles, Image as ImageIcon, Palette, BarChart3, Compass,
  Settings as SettingsIcon, LogOut, Plus, PanelLeftClose, PanelLeftOpen,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { LogoMark, Wordmark } from '@/components/ui/Logo';

const NAV = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/create', label: 'Create', icon: Sparkles },
  { to: '/history', label: 'My Thumbnails', icon: ImageIcon },
  { to: '/style', label: 'Style Profiles', icon: Palette },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/inspirations', label: 'Inspirations', icon: Compass },
  { to: '/settings', label: 'Settings', icon: SettingsIcon },
];

const COLLAPSE_KEY = 'thumb_ai_sidebar_collapsed';

export default function Sidebar() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState<boolean>(() => {
    if (typeof localStorage === 'undefined') return false;
    return localStorage.getItem(COLLAPSE_KEY) === '1';
  });

  useEffect(() => {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(COLLAPSE_KEY, collapsed ? '1' : '0');
  }, [collapsed]);

  const initials = (user?.email ?? 'U').slice(0, 1).toUpperCase();

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 76 : 264 }}
      transition={{ type: 'spring', stiffness: 320, damping: 36 }}
      className="hidden md:flex shrink-0 flex-col glass-rail z-30 sticky top-0 h-screen overflow-hidden"
    >
      <div
        className={cn(
          'pt-5 pb-4 flex items-center gap-2 transition-[padding] duration-200',
          collapsed ? 'px-4 justify-center' : 'px-5',
        )}
      >
        <LogoMark size={collapsed ? 32 : 28} />
        {!collapsed && (
          <>
            <Wordmark className="text-sm" />
            <button
              onClick={() => setCollapsed(true)}
              className="ml-auto btn-icon"
              title="Collapse sidebar"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          </>
        )}
      </div>

      {collapsed && (
        <button
          onClick={() => setCollapsed(false)}
          className="mx-auto mb-3 btn-icon"
          title="Expand sidebar"
        >
          <PanelLeftOpen className="h-4 w-4" />
        </button>
      )}

      {/* Generate CTA */}
      <div className={cn('transition-[padding] duration-200', collapsed ? 'px-3' : 'px-4')}>
        <button
          onClick={() => navigate('/create')}
          className={cn(
            'btn-primary w-full',
            collapsed ? 'justify-center !px-0 h-11' : 'justify-center',
          )}
          title="New Thumbnail"
        >
          <Plus className="h-4 w-4" />
          {!collapsed && <span>New Thumbnail</span>}
        </button>
      </div>

      <nav className={cn('flex-1 py-6 space-y-0.5', collapsed ? 'px-2' : 'px-3')}>
        {NAV.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            title={collapsed ? label : undefined}
            className={({ isActive }) =>
              cn(
                'group relative flex items-center rounded-xl text-sm transition-colors duration-200',
                collapsed ? 'justify-center px-2 py-2.5' : 'gap-3 px-3 py-2.5',
                isActive ? 'text-text' : 'text-text-muted hover:text-text',
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded-xl glass border-white/[0.08]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {isActive && !collapsed && (
                  <motion.span
                    layoutId="nav-accent"
                    className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-accent shadow-[0_0_12px_rgba(245,196,0,0.5)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <Icon className={cn('relative h-4 w-4 shrink-0', isActive && 'text-accent')} />
                {!collapsed && <span className="relative">{label}</span>}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer card */}
      <div className={cn('pb-4 transition-[padding] duration-200', collapsed ? 'px-2' : 'px-3')}>
        {collapsed ? (
          <button
            onClick={signOut}
            title={`Sign out (${user?.email})`}
            className="w-full grid place-items-center h-11 rounded-xl bg-gradient-to-br from-accent-warm to-accent text-ink-900 font-bold text-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.4)]"
          >
            {initials}
          </button>
        ) : (
          <div className="card p-3 flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-accent-warm to-accent text-ink-900 grid place-items-center text-sm font-bold shadow-[inset_0_1px_0_0_rgba(255,255,255,0.4),0_4px_12px_-2px_rgba(245,196,0,0.4)]">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[10px] uppercase tracking-[0.16em] text-text-muted">Signed in</div>
              <div className="truncate text-sm">{user?.email}</div>
            </div>
            <button onClick={signOut} className="btn-icon" title="Sign out">
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </motion.aside>
  );
}
