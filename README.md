# ThumbIQ

**Thumbnails with an IQ.** AI that generates high-CTR YouTube thumbnails that look human-made (not AI-looking) in seconds, with an objective CTR score on every concept.

Premium creator-focused UI inspired by Linear / Framer / Raycast. Matte black + warm yellow accent. Built around iteration.

## Stack

- **Vite + React 18 + TypeScript**
- **TailwindCSS** (custom theme: `#0A0A0A`, `#111111`, `#F5C400`)
- **Framer Motion** for animations
- **Supabase** for auth + persistence (demo mode falls back to localStorage)
- **Mock canvas image generator** — provider-agnostic interface, swap with SDXL / Flux / OpenAI later

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:5173

The app runs in **demo mode** out of the box (no Supabase needed). Sign up with any email/password — your data persists locally.

To enable real Supabase auth + storage:

```bash
cp .env.example .env.local
# fill in:
# VITE_SUPABASE_URL=
# VITE_SUPABASE_ANON_KEY=
```

## What's inside

### Pages
- `/` — Landing page with hero, live community feed, features, CTA
- `/auth` — Sign in / sign up
- `/onboarding` — 3-step (name → niche → goal)
- `/dashboard` — Stats, latest work, inspiration feed
- `/create` — Input → 6 generated concepts with CTR principles sidebar
- `/editor/:id` — Live preview + chat-based refinement (`make face shocked`, `more MrBeast`, etc.)
- `/history` — Search + tag-filter your archive
- `/style` — Create style profiles (palette / composition / text / tone)
- `/settings` — Profile, AI provider switcher, danger zone

### Architecture

```
src/
├── lib/
│   ├── supabase.ts          # client (null in demo mode)
│   ├── ai.ts                # ImageProvider interface + mockProvider + humanLookPostProcess
│   ├── prompt-engine.ts     # buildBrief(), refineBrief() — provider-agnostic
│   └── store.ts             # localStorage mirror of Supabase tables
├── contexts/AuthContext.tsx # signIn/signUp/signOut, demo + Supabase
├── components/
│   ├── layout/              # Sidebar, MobileNav, DashboardLayout
│   └── ui/                  # PageHeader, ThumbnailCard, EmptyState
└── pages/                   # one per route
```

### Swapping the AI provider

Implement the `ImageProvider` interface in `src/lib/ai.ts`:

```ts
export const mySdxlProvider: ImageProvider = {
  name: 'sdxl',
  async generate(brief) {
    const r = await fetch('/api/sdxl', { method: 'POST', body: JSON.stringify(brief) });
    const { url } = await r.json();
    return url;
  },
};

setProvider(mySdxlProvider);
```

The **human-look post-process pipeline** lives in `humanLookPostProcess()` — extend it with skin-detail / lighting / composition refiners as you bring real models online.

### Supabase schema

```sql
create table users (
  id uuid primary key default uuid_generate_v4(),
  email text unique not null,
  created_at timestamptz default now()
);

create table projects (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade,
  title text not null,
  description text,
  niche text not null,
  created_at timestamptz default now()
);

create table thumbnails (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid references projects(id) on delete cascade,
  user_id uuid references users(id) on delete cascade,
  image_url text not null,
  prompt_used text not null,
  style_tags text[],
  created_at timestamptz default now()
);

create table style_profiles (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade,
  name text not null,
  reference_images text[],
  extracted_style jsonb,
  created_at timestamptz default now()
);
```

## Design system

| Token | Hex |
|-------|-----|
| Primary (matte black) | `#0A0A0A` |
| Secondary (charcoal) | `#111111` |
| Accent (warm yellow) | `#F5C400` |
| Text | `#EDEDED` |
| Muted | `#8A8A8A` |

Rounded corners 2xl–3xl. Soft shadows only. Subtle glow on accent.
