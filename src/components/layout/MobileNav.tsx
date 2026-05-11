import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Sparkles, Image as ImageIcon, Palette, BarChart3,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { LogoMark, Wordmark } from '@/components/ui/Logo';

const ITEMS = [
  { to: '/dashboard', label: 'Home', icon: LayoutDashboard },
  { to: '/create', label: 'Create', icon: Sparkles },
  { to: '/history', label: 'Library', icon: ImageIcon },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/style', label: 'Style', icon: Palette },
];

export default function MobileNav() {
  return (
    <>
      <div className="sticky top-0 z-40 px-5 py-3 glass border-b border-white/[0.05] flex items-center gap-2">
        <LogoMark size={28} />
        <Wordmark className="text-sm" />
      </div>
      <nav className="fixed bottom-3 inset-x-3 z-40 glass-strong rounded-2xl px-2 py-2 grid grid-cols-5">
        {ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'relative flex flex-col items-center justify-center py-2 text-[10px] uppercase tracking-wider gap-1 rounded-xl transition-colors',
                isActive ? 'text-text' : 'text-text-muted',
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-pill"
                    className="absolute inset-0 rounded-xl bg-white/[0.06] border border-white/[0.08]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon className={cn('relative h-[18px] w-[18px]', isActive && 'text-accent')} />
                <span className="relative">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
      <div className="h-20 md:hidden" />
    </>
  );
}
