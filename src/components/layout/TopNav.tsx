import { FormEvent, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search, Bell, Plus, ChevronDown, LogOut, Settings as SettingsIcon, User as UserIcon,
  Zap,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { store } from '@/lib/store';
import { cn } from '@/lib/utils';

const QUOTA = 100; // mock plan quota
const TIPS = [
  'Press ⌘K to search anywhere in ThumbIQ',
  'Tip: "more MrBeast" works as a chat command',
  'Pro tip: pin your best Style Profile for one-tap generations',
];

export default function TopNav() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState<null | 'notif' | 'profile'>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const tipIdx = Math.floor((Date.now() / 60_000) % TIPS.length);

  const used = user ? store.listThumbnails(user.id).length : 0;
  const pct = Math.min(100, Math.round((used / QUOTA) * 100));
  const initials = (user?.name?.[0] || user?.email?.[0] || 'U').toUpperCase();

  // ⌘/Ctrl + K focuses search
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
      }
      if (e.key === 'Escape' && document.activeElement === searchRef.current) {
        searchRef.current?.blur();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const t = e.target as HTMLElement;
      if (!t.closest('[data-topnav-popover]')) setOpen(null);
    }
    if (open) window.addEventListener('mousedown', onClick);
    return () => window.removeEventListener('mousedown', onClick);
  }, [open]);

  function onSearchSubmit(e: FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (q) navigate(`/history?q=${encodeURIComponent(q)}`);
  }

  return (
    <header className="sticky top-0 z-30 px-5 md:px-10 pt-4 pb-3 bg-ink-950/85 backdrop-blur-sm">
      <div className="max-w-[1400px] mx-auto flex items-center gap-3">
        {/* search */}
        <form onSubmit={onSearchSubmit} className="relative flex-1 max-w-xl">
          <Search className="h-4 w-4 absolute left-4 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
          <input
            ref={searchRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search thumbnails, styles, prompts…"
            className="input pl-10 pr-16 py-2.5 text-sm"
          />
          <kbd className="hidden sm:inline-flex items-center gap-1 absolute right-3 top-1/2 -translate-y-1/2 chip py-0.5 px-1.5 text-[10px] tracking-normal">
            ⌘K
          </kbd>
        </form>

        {/* spacer */}
        <div className="hidden lg:block flex-1 text-xs text-text-dim truncate px-4">
          {TIPS[tipIdx]}
        </div>

        {/* credits */}
        <CreditsBadge used={used} quota={QUOTA} pct={pct} onUpgrade={() => navigate('/pricing')} />

        {/* notifications */}
        <div className="relative" data-topnav-popover>
          <button
            onClick={() => setOpen(open === 'notif' ? null : 'notif')}
            className="btn-icon relative"
            title="Notifications"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_rgba(245,196,0,0.7)]" />
          </button>
          <AnimatePresence>
            {open === 'notif' && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-2 w-80 card p-3 z-50"
              >
                <div className="text-[11px] uppercase tracking-[0.18em] text-text-muted px-2 pt-1">
                  Notifications
                </div>
                <ul className="mt-2 space-y-1">
                  {NOTIFS.map((n, i) => (
                    <li key={i} className="flex gap-3 px-2 py-2 rounded-xl hover:bg-white/[0.04] transition-colors">
                      <div className="h-8 w-8 rounded-lg bg-accent/15 grid place-items-center shrink-0">
                        <n.icon className="h-4 w-4 text-accent" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm text-text leading-tight">{n.title}</div>
                        <div className="text-xs text-text-muted mt-0.5">{n.time}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Generate CTA */}
        <button
          onClick={() => navigate('/create')}
          className="btn-primary px-4 py-2.5"
        >
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Generate</span>
        </button>

        {/* Profile */}
        <div className="relative" data-topnav-popover>
          <button
            onClick={() => setOpen(open === 'profile' ? null : 'profile')}
            className={cn(
              'flex items-center gap-2 rounded-xl pl-1 pr-2 py-1 transition-colors',
              open === 'profile' ? 'bg-white/[0.04]' : 'hover:bg-white/[0.03]',
            )}
          >
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-accent-warm to-accent text-ink-900 grid place-items-center text-sm font-bold">
              {initials}
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-text-muted" />
          </button>
          <AnimatePresence>
            {open === 'profile' && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-2 w-64 card p-2 z-50"
              >
                <div className="px-3 py-2 border-b border-white/[0.05] mb-1">
                  <div className="text-xs text-text-muted">Signed in as</div>
                  <div className="text-sm truncate">{user?.email}</div>
                </div>
                <MenuItem icon={UserIcon} label="Profile" onClick={() => { setOpen(null); navigate('/settings'); }} />
                <MenuItem icon={SettingsIcon} label="Settings" onClick={() => { setOpen(null); navigate('/settings'); }} />
                <MenuItem icon={Zap} label="Upgrade plan" hint="Pro" onClick={() => { setOpen(null); navigate('/pricing'); }} />
                <div className="my-1 border-t border-white/[0.05]" />
                <MenuItem icon={LogOut} label="Sign out" onClick={() => { setOpen(null); signOut(); navigate('/'); }} danger />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}

function CreditsBadge({
  used, quota, pct, onUpgrade,
}: { used: number; quota: number; pct: number; onUpgrade: () => void }) {
  const low = quota - used <= 5;
  return (
    <button
      onClick={onUpgrade}
      className="hidden md:flex items-center gap-2.5 rounded-xl px-3 py-1.5 border border-white/[0.07] bg-white/[0.025] hover:bg-white/[0.05] transition-colors"
      title={`${used}/${quota} thumbnails this month — click to upgrade`}
    >
      <div className="relative h-1.5 w-16 rounded-full bg-white/[0.06] overflow-hidden">
        <div
          className={cn(
            'absolute inset-y-0 left-0 rounded-full transition-all',
            low ? 'bg-[#FF5A5A]' : 'bg-accent',
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="text-xs leading-tight">
        <div className="text-text font-medium">{used}<span className="text-text-muted">/{quota}</span></div>
        <div className="text-[10px] text-text-muted -mt-0.5">credits</div>
      </div>
    </button>
  );
}

function MenuItem({
  icon: Icon, label, onClick, hint, danger,
}: { icon: typeof UserIcon; label: string; onClick: () => void; hint?: string; danger?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors',
        danger ? 'text-[#FF8080] hover:bg-[#FF5A5A]/10' : 'text-text hover:bg-white/[0.05]',
      )}
    >
      <Icon className="h-4 w-4 opacity-80" />
      <span className="flex-1 text-left">{label}</span>
      {hint && <span className="chip text-[9px] py-0 border-accent/40 bg-accent/10 text-accent">{hint}</span>}
    </button>
  );
}

const NOTIFS = [
  { icon: Zap, title: 'You generated 6 new thumbnails for "He Lost $1M In 30 Seconds"', time: '2 min ago' },
  { icon: Bell, title: 'Your Style Profile picked up a new palette signal', time: '1 hr ago' },
  { icon: Plus, title: 'New: ThumbIQ now supports the Viral Shorts preset', time: 'Yesterday' },
];
