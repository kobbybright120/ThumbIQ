import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  TrendingUp, Eye, Sparkles, Heart, ArrowRight, BarChart3, Activity,
} from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import EmptyState from '@/components/ui/EmptyState';
import { useAuth } from '@/contexts/AuthContext';
import { store } from '@/lib/store';
import { Thumbnail } from '@/types';
import { hashString, timeAgo } from '@/lib/utils';

export default function Analytics() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [thumbs, setThumbs] = useState<Thumbnail[]>([]);

  useEffect(() => {
    if (!user) return;
    setThumbs(store.listThumbnails(user.id));
  }, [user]);

  const stats = useMemo(() => {
    if (thumbs.length === 0) {
      return { total: 0, avgCtr: 0, bestCtr: 0, byTag: [], byEmotion: [], series: [] };
    }
    const total = thumbs.length;
    const avgCtr = Math.round(thumbs.reduce((s, t) => s + (t.ctr_score ?? 0), 0) / total);
    const bestCtr = Math.max(...thumbs.map((t) => t.ctr_score ?? 0));

    const tagCount = new Map<string, { sum: number; n: number }>();
    thumbs.forEach((t) => {
      t.style_tags?.forEach((tag) => {
        const cur = tagCount.get(tag) ?? { sum: 0, n: 0 };
        cur.sum += t.ctr_score ?? 0;
        cur.n += 1;
        tagCount.set(tag, cur);
      });
    });
    const byTag = Array.from(tagCount.entries())
      .map(([tag, { sum, n }]) => ({ tag, avg: Math.round(sum / n), count: n }))
      .sort((a, b) => b.avg - a.avg)
      .slice(0, 6);

    const emotionCount = new Map<string, { sum: number; n: number }>();
    thumbs.forEach((t) => {
      const key = (t.expression || 'unknown').split(' ').slice(0, 2).join(' ');
      const cur = emotionCount.get(key) ?? { sum: 0, n: 0 };
      cur.sum += t.ctr_score ?? 0;
      cur.n += 1;
      emotionCount.set(key, cur);
    });
    const byEmotion = Array.from(emotionCount.entries())
      .map(([k, { sum, n }]) => ({ tag: k, avg: Math.round(sum / n), count: n }))
      .sort((a, b) => b.avg - a.avg)
      .slice(0, 5);

    // Bucket by day for the last 14 days
    const days = 14;
    const buckets = Array.from({ length: days }).map((_, i) => {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() - (days - 1 - i));
      return { d, sum: 0, n: 0 };
    });
    thumbs.forEach((t) => {
      const td = new Date(t.created_at);
      td.setHours(0, 0, 0, 0);
      const idx = buckets.findIndex((b) => b.d.getTime() === td.getTime());
      if (idx >= 0) {
        buckets[idx].sum += t.ctr_score ?? 0;
        buckets[idx].n += 1;
      }
    });
    const series = buckets.map((b) => ({
      label: b.d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      value: b.n > 0 ? Math.round(b.sum / b.n) : null,
    }));

    return { total, avgCtr, bestCtr, byTag, byEmotion, series };
  }, [thumbs]);

  const topThumbs = useMemo(() => {
    return [...thumbs].sort((a, b) => (b.ctr_score ?? 0) - (a.ctr_score ?? 0)).slice(0, 6);
  }, [thumbs]);

  if (thumbs.length === 0) {
    return (
      <div>
        <PageHeader eyebrow="Analytics" title="Performance" />
        <EmptyState
          icon={BarChart3}
          title="No analytics yet"
          body="Generate a few thumbnails and your performance dashboard will fill in here."
          action={<button onClick={() => navigate('/create')} className="btn-primary">Create your first</button>}
        />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Analytics"
        title="Performance"
        subtitle="Which thumbnails are winning, which styles convert, where to push next."
      />

      {/* Top stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Stat icon={Sparkles} label="Generated" value={String(stats.total)} />
        <Stat icon={TrendingUp} label="Avg IQ score" value={`${stats.avgCtr}`} accent />
        <Stat icon={Activity} label="Top score" value={`${stats.bestCtr}`} />
        <Stat icon={Eye} label="Last 7 days" value={`${countLastDays(thumbs, 7)}`} hint="new thumbnails" />
      </section>

      {/* IQ score over time */}
      <section className="card p-6 md:p-7">
        <div className="flex items-end justify-between gap-3 mb-5">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-text-muted">IQ score over time</div>
            <h2 className="font-display mt-1.5 text-xl md:text-2xl font-[700] tracking-[-0.015em]">
              Last 14 days
            </h2>
          </div>
          <div className="chip border-accent/30 bg-accent/[0.06] text-accent">
            avg {stats.avgCtr}
          </div>
        </div>
        <LineChart series={stats.series} />
      </section>

      {/* Two-column: tags + emotions */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <div className="text-[11px] uppercase tracking-[0.22em] text-text-muted">Winning styles</div>
          <h3 className="font-display mt-1.5 text-lg font-[600] tracking-tight">Top style tags by score</h3>
          <BarRows rows={stats.byTag} />
        </div>
        <div className="card p-6">
          <div className="text-[11px] uppercase tracking-[0.22em] text-text-muted flex items-center gap-2">
            <Heart className="h-3 w-3" /> Best-performing emotions
          </div>
          <h3 className="font-display mt-1.5 text-lg font-[600] tracking-tight">Expression → avg IQ</h3>
          <BarRows rows={stats.byEmotion} />
        </div>
      </section>

      {/* Top thumbnails */}
      <section>
        <div className="flex items-end justify-between mb-5">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-text-muted">Top thumbnails</div>
            <h2 className="font-display mt-1.5 text-xl md:text-2xl font-[700] tracking-[-0.015em]">
              Your highest-scoring concepts
            </h2>
          </div>
          <Link to="/history" className="text-sm text-text-muted hover:text-text inline-flex items-center gap-1">
            See all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {topThumbs.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.04 }}
              onClick={() => navigate(`/editor/${t.id}`)}
              className="card p-3 cursor-pointer card-hover"
            >
              <div className="aspect-video rounded-xl overflow-hidden border border-white/[0.06]">
                <img src={t.image_url} alt="" className="h-full w-full object-cover" />
              </div>
              <div className="mt-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-sm font-medium truncate">{t.text_overlay}</div>
                  <div className="text-[11px] text-text-muted">{timeAgo(t.created_at)}</div>
                </div>
                <div className="chip border-accent/40 bg-accent/10 text-accent">
                  {t.ctr_score} IQ
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

function countLastDays(thumbs: Thumbnail[], days: number) {
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
  return thumbs.filter((t) => new Date(t.created_at).getTime() > cutoff).length;
}

function Stat({
  icon: Icon, label, value, hint, accent,
}: { icon: typeof Sparkles; label: string; value: string; hint?: string; accent?: boolean }) {
  return (
    <div className="card p-5">
      <div className="flex items-center gap-2 text-text-muted text-[10px] uppercase tracking-[0.18em]">
        <Icon className="h-3.5 w-3.5" /> {label}
      </div>
      <div className={`mt-3 text-2xl md:text-3xl font-display font-[700] tracking-[-0.02em] ${accent ? 'text-accent' : ''}`}>
        {value}
      </div>
      {hint && <div className="mt-1 text-xs text-text-dim">{hint}</div>}
    </div>
  );
}

/* ============================================================
   LineChart — SVG, no deps. Renders nulls as gaps, smooths edges.
   ============================================================ */
function LineChart({ series }: { series: { label: string; value: number | null }[] }) {
  const W = 800;
  const H = 200;
  const pad = { l: 32, r: 12, t: 14, b: 28 };
  const max = 100;
  const min = 40;

  const points = series.map((s, i) => {
    const x = pad.l + (i / (series.length - 1)) * (W - pad.l - pad.r);
    if (s.value === null) return { x, y: null as number | null };
    const t = (s.value - min) / (max - min);
    const y = pad.t + (1 - t) * (H - pad.t - pad.b);
    return { x, y };
  });

  // build path with gaps
  let path = '';
  let started = false;
  for (const p of points) {
    if (p.y === null) { started = false; continue; }
    path += `${started ? 'L' : 'M'}${p.x},${p.y} `;
    started = true;
  }

  // area path under the line
  const areaSegments: string[] = [];
  let segOpen = false;
  let segStart = 0;
  points.forEach((p, i) => {
    if (p.y !== null) {
      if (!segOpen) { segOpen = true; segStart = i; }
    } else if (segOpen) {
      areaSegments.push(buildArea(points.slice(segStart, i), H - pad.b));
      segOpen = false;
    }
  });
  if (segOpen) areaSegments.push(buildArea(points.slice(segStart), H - pad.b));

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" preserveAspectRatio="none">
      {/* gridlines */}
      {[40, 60, 80, 100].map((v) => {
        const t = (v - min) / (max - min);
        const y = pad.t + (1 - t) * (H - pad.t - pad.b);
        return (
          <g key={v}>
            <line x1={pad.l} y1={y} x2={W - pad.r} y2={y} stroke="rgba(255,255,255,0.05)" />
            <text x={pad.l - 6} y={y + 3} fill="#5C5C5C" fontSize="9" textAnchor="end">{v}</text>
          </g>
        );
      })}
      {/* area */}
      {areaSegments.map((d, i) => (
        <path key={i} d={d} fill="url(#fill)" opacity="0.6" />
      ))}
      <defs>
        <linearGradient id="fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#F5C400" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#F5C400" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* line */}
      <motion.path
        d={path}
        fill="none"
        stroke="#F5C400"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{ filter: 'drop-shadow(0 4px 12px rgba(245,196,0,0.3))' }}
      />
      {/* dots */}
      {points.map((p, i) =>
        p.y === null ? null : (
          <circle key={i} cx={p.x} cy={p.y} r="3" fill="#F5C400" />
        ),
      )}
      {/* x labels — every 3rd */}
      {series.map((s, i) =>
        i % 3 === 0 ? (
          <text
            key={s.label}
            x={pad.l + (i / (series.length - 1)) * (W - pad.l - pad.r)}
            y={H - 8}
            fill="#5C5C5C"
            fontSize="9"
            textAnchor="middle"
          >
            {s.label}
          </text>
        ) : null,
      )}
    </svg>
  );
}

function buildArea(pts: { x: number; y: number | null }[], baseline: number) {
  let d = '';
  pts.forEach((p, i) => {
    if (p.y === null) return;
    d += `${i === 0 ? 'M' : 'L'}${p.x},${p.y} `;
  });
  const first = pts[0];
  const last = pts[pts.length - 1];
  if (!first || !last || first.y === null || last.y === null) return d;
  d += `L${last.x},${baseline} L${first.x},${baseline} Z`;
  return d;
}

/* ============================================================
   BarRows — horizontal bar chart for top tags / emotions
   ============================================================ */
function BarRows({ rows }: { rows: { tag: string; avg: number; count: number }[] }) {
  const max = Math.max(...rows.map((r) => r.avg), 100);
  return (
    <div className="mt-5 space-y-3">
      {rows.map((r, i) => (
        <motion.div
          key={r.tag}
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ delay: i * 0.05 }}
        >
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-text capitalize">{r.tag}</span>
            <span className="text-text-muted">
              <span className="text-text font-display font-[700]">{r.avg}</span>
              <span className="text-text-dim"> · {r.count}×</span>
            </span>
          </div>
          <div className="relative h-2 rounded-full bg-white/[0.05] overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${(r.avg / max) * 100}%` }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-accent/80 to-accent rounded-full"
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
