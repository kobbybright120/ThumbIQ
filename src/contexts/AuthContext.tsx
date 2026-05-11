import {
  createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode,
} from 'react';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

export interface AppUser {
  id: string;
  email: string;
  name?: string;
  onboarded?: boolean;
}

interface AuthState {
  user: AppUser | null;
  loading: boolean;
  signIn(email: string, password: string): Promise<void>;
  signUp(email: string, password: string): Promise<void>;
  signOut(): Promise<void>;
  setOnboarded(): void;
  updateProfile(patch: Partial<AppUser>): void;
}

const Ctx = createContext<AuthState | null>(null);
const LS_KEY = 'thumb_ai_user';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function init() {
      if (isSupabaseConfigured && supabase) {
        const { data } = await supabase.auth.getUser();
        if (!cancelled && data.user) {
          setUser({ id: data.user.id, email: data.user.email ?? '', onboarded: true });
        }
      } else {
        const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(LS_KEY) : null;
        if (!cancelled && raw) setUser(JSON.parse(raw));
      }
      if (!cancelled) setLoading(false);
    }
    init();
    return () => { cancelled = true; };
  }, []);

  const persist = useCallback((u: AppUser | null) => {
    setUser(u);
    if (typeof localStorage === 'undefined') return;
    if (u) localStorage.setItem(LS_KEY, JSON.stringify(u));
    else localStorage.removeItem(LS_KEY);
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      persist({ id: data.user!.id, email: data.user!.email ?? email, onboarded: true });
      return;
    }
    if (!email || !password) throw new Error('Email and password are required');
    persist({ id: 'local_' + btoa(email).slice(0, 12), email, onboarded: true });
  }, [persist]);

  const signUp = useCallback(async (email: string, password: string) => {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) throw error;
      persist({ id: data.user!.id, email: data.user!.email ?? email, onboarded: false });
      return;
    }
    if (!email || !password) throw new Error('Email and password are required');
    persist({ id: 'local_' + btoa(email).slice(0, 12), email, onboarded: false });
  }, [persist]);

  const signOut = useCallback(async () => {
    if (isSupabaseConfigured && supabase) await supabase.auth.signOut();
    persist(null);
  }, [persist]);

  const setOnboarded = useCallback(() => {
    if (!user) return;
    persist({ ...user, onboarded: true });
  }, [persist, user]);

  const updateProfile = useCallback((patch: Partial<AppUser>) => {
    if (!user) return;
    persist({ ...user, ...patch });
  }, [persist, user]);

  const value = useMemo<AuthState>(() => ({
    user, loading, signIn, signUp, signOut, setOnboarded, updateProfile,
  }), [user, loading, signIn, signUp, signOut, setOnboarded, updateProfile]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useAuth must be used within AuthProvider');
  return v;
}
