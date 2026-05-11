/**
 * Local persistence layer — stands in for Supabase in mock mode and mirrors
 * the same shapes so swapping is mechanical.
 */
import { Project, StyleProfile, Thumbnail, FeedItem, Niche } from '@/types';
import { uid } from './utils';

const NS = 'thumb_ai_studio_v1';

interface Db {
  projects: Project[];
  thumbnails: Thumbnail[];
  styleProfiles: StyleProfile[];
}

function load(): Db {
  if (typeof localStorage === 'undefined') return { projects: [], thumbnails: [], styleProfiles: [] };
  const raw = localStorage.getItem(NS);
  if (!raw) return { projects: [], thumbnails: [], styleProfiles: [] };
  try { return JSON.parse(raw) as Db; }
  catch { return { projects: [], thumbnails: [], styleProfiles: [] }; }
}

function save(db: Db) {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(NS, JSON.stringify(db));
}

export const store = {
  listProjects(userId: string): Project[] {
    return load().projects.filter(p => p.user_id === userId).sort(byNewest);
  },
  createProject(p: Omit<Project, 'id' | 'created_at'>): Project {
    const db = load();
    const proj: Project = { ...p, id: uid('prj'), created_at: new Date().toISOString() };
    db.projects.unshift(proj);
    save(db);
    return proj;
  },
  listThumbnails(userId: string, projectId?: string): Thumbnail[] {
    const all = load().thumbnails.filter(t => t.user_id === userId);
    return (projectId ? all.filter(t => t.project_id === projectId) : all).sort(byNewest);
  },
  saveThumbnails(items: Thumbnail[]) {
    const db = load();
    db.thumbnails = [...items, ...db.thumbnails];
    save(db);
  },
  updateThumbnail(id: string, patch: Partial<Thumbnail>): Thumbnail | null {
    const db = load();
    const idx = db.thumbnails.findIndex(t => t.id === id);
    if (idx === -1) return null;
    db.thumbnails[idx] = { ...db.thumbnails[idx], ...patch };
    save(db);
    return db.thumbnails[idx];
  },
  getThumbnail(id: string): Thumbnail | null {
    return load().thumbnails.find(t => t.id === id) ?? null;
  },
  listStyleProfiles(userId: string): StyleProfile[] {
    return load().styleProfiles.filter(s => s.user_id === userId).sort(byNewest);
  },
  upsertStyleProfile(profile: Omit<StyleProfile, 'id' | 'created_at'> & { id?: string }): StyleProfile {
    const db = load();
    if (profile.id) {
      const idx = db.styleProfiles.findIndex(s => s.id === profile.id);
      if (idx !== -1) {
        db.styleProfiles[idx] = { ...db.styleProfiles[idx], ...profile } as StyleProfile;
        save(db);
        return db.styleProfiles[idx];
      }
    }
    const next: StyleProfile = {
      ...(profile as Omit<StyleProfile, 'id' | 'created_at'>),
      id: uid('sty'),
      created_at: new Date().toISOString(),
    };
    db.styleProfiles.unshift(next);
    save(db);
    return next;
  },
  deleteStyleProfile(id: string) {
    const db = load();
    db.styleProfiles = db.styleProfiles.filter(s => s.id !== id);
    save(db);
  },
  reset() {
    if (typeof localStorage !== 'undefined') localStorage.removeItem(NS);
  },
};

function byNewest(a: { created_at: string }, b: { created_at: string }) {
  return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
}

// ---------- demo feed (community thumbnails) ----------
const FEED_TITLES: Array<[string, Niche, string]> = [
  ['I Spent 24 Hours Inside a Vault', 'storytelling', 'Maya Khan'],
  ['Why This GPU Killed RTX', 'tech', 'Devon Park'],
  ['He Lost $1M In 30 Seconds', 'finance', 'Lukas Reyes'],
  ['The Last Boss Glitch', 'gaming', 'Theo Müller'],
  ['I Cooked Like a 3-Star Chef', 'food', 'Aiko Tanaka'],
  ['100 Days of No Sugar', 'fitness', 'Ben Cole'],
  ['Nobody Talks About This', 'commentary', 'Sasha Iyer'],
  ['Hidden Camera in Tokyo', 'vlog', 'River Wong'],
  ['The Algorithm Is Lying', 'education', 'Imani Brooks'],
  ['I Made a Beat in 5 Mins', 'music', 'Karim Saleh'],
  ['I Got Banned For This', 'gaming', 'Nora Vance'],
  ['Why Coffee Is Bankrupting You', 'finance', 'Jules Petit'],
];

export function getDemoFeed(renderOne: (title: string, niche: Niche) => string): FeedItem[] {
  return FEED_TITLES.map(([title, niche, author], i) => ({
    id: `feed_${i}`,
    title,
    niche,
    author,
    image_url: renderOne(title, niche),
    ctr: 60 + ((i * 7) % 35),
  }));
}
