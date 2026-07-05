import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../hooks';
import { Github, Star, GitFork, ArrowUpRight, Circle, GitCommit } from 'lucide-react';

const repos = [
  { name: 'nexusiq', desc: 'Analytics & Intelligent Operations Platform', stars: 24, forks: 5, lang: 'TypeScript', langColor: '#3178C6' },
  { name: 'portfolio-v7', desc: 'Personal portfolio with interactive developer experience', stars: 18, forks: 3, lang: 'TypeScript', langColor: '#3178C6' },
  { name: 'analytics-dashboard', desc: 'Real-time business analytics dashboard', stars: 12, forks: 2, lang: 'JavaScript', langColor: '#F7DF1E' },
  { name: 'automation-engine', desc: 'Workflow orchestration with Google Apps Script', stars: 9, forks: 1, lang: 'JavaScript', langColor: '#F7DF1E' },
  { name: 'ui-components', desc: 'Premium React component library', stars: 7, forks: 2, lang: 'TypeScript', langColor: '#3178C6' },
  { name: 'python-utils', desc: 'Backend utilities and data processing tools', stars: 4, forks: 1, lang: 'Python', langColor: '#3572A5' },
];

const stats = [
  { label: 'Repositories', value: '24' },
  { label: 'Contributions', value: '2,400+' },
  { label: 'Pull Requests', value: '180+' },
  { label: 'Streak', value: '142d' },
];

const recentCommits = [
  { repo: 'nexusiq', message: 'feat: add real-time payment tracking', time: '2h ago' },
  { repo: 'portfolio-v7', message: 'fix: cursor state detection on mobile', time: '5h ago' },
  { repo: 'ui-components', message: 'refactor: simplify card hover transitions', time: '1d ago' },
  { repo: 'analytics-dashboard', message: 'perf: optimize chart re-renders', time: '2d ago' },
];

const langStats = [
  { name: 'TypeScript', pct: 42, color: '#3178C6' },
  { name: 'JavaScript', pct: 28, color: '#F7DF1E' },
  { name: 'Python', pct: 15, color: '#3572A5' },
  { name: 'CSS', pct: 10, color: '#A1A1AA' },
  { name: 'Other', pct: 5, color: '#D4D4D8' },
];

function ContributionGraph() {
  const weeks = 26;
  const days = 7;
  const [cells, setCells] = useState<number[]>([]);

  useEffect(() => {
    setCells(Array.from({ length: weeks * days }, () => {
      const r = Math.random();
      return r < 0.3 ? 0 : r < 0.5 ? 1 : r < 0.7 ? 2 : r < 0.85 ? 3 : 4;
    }));
  }, []);

  const levelBg = [
    'bg-black/5',
    'bg-[#4F46E5]/20',
    'bg-[#4F46E5]/40',
    'bg-[#4F46E5]/60',
    'bg-[#4F46E5]',
  ];

  if (cells.length === 0) return null;

  return (
    <div className="overflow-x-auto pb-2">
      <div
        className="grid gap-0.5"
        style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${days}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: weeks }, (_, w) =>
          Array.from({ length: days }, (_, d) => {
            const idx = w * days + d;
            const level = cells[idx];
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.001, duration: 0.3 }}
                className={`rounded-[2px] aspect-square ${levelBg[level]} cursor-hover`}
                title={`${level} contributions`}
              />
            );
          })
        )}
      </div>
      <div className="flex items-center gap-2 mt-3 font-mono text-[10px] text-[#71717A]">
        <span>Less</span>
        {levelBg.map((bg, i) => (
          <div key={i} className={`w-3 h-3 rounded-[2px] ${bg}`} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}

export default function GitHubSection() {
  const { ref, visible } = useIntersectionObserver(0.2);

  return (
    <section id="github" className="relative py-32 md:py-40">
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 10 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-label mb-6"
        >
          <span className="text-[#A1A1AA]">06</span>
          <span className="mx-2 text-[#D4D4D8]">/</span>
          <span>GitHub</span>
        </motion.div>
        <h2 className="section-title mb-6">
          <span className="text-gradient">Open source</span>
        </h2>
        <p className="max-w-xl text-[#3F3F46] leading-relaxed mb-16">
          My activity across open source and personal projects. Every commit tells a story.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="p-5 rounded-xl border border-black/5 bg-white shadow-sm"
            >
              <div className="font-display text-2xl font-semibold text-[#0A0A0A]">{s.value}</div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#71717A] mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="lg:col-span-2 card p-6 md:p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-display text-base text-[#0A0A0A]">Contribution Activity</h3>
                <p className="font-mono text-[10px] text-[#71717A] mt-1">Last 26 weeks</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] pulse-dot" />
                <span className="font-mono text-[10px] text-[#71717A]">active</span>
              </div>
            </div>
            <ContributionGraph />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="card p-6"
          >
            <h3 className="font-display text-base text-[#0A0A0A] mb-4">Languages</h3>
            <div className="flex h-2 rounded-full overflow-hidden mb-4">
              {langStats.map(lang => (
                <div
                  key={lang.name}
                  style={{ width: `${lang.pct}%`, backgroundColor: lang.color }}
                  className="transition-all"
                />
              ))}
            </div>
            <div className="space-y-2">
              {langStats.map(lang => (
                <div key={lang.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: lang.color }} />
                    <span className="text-[#3F3F46]">{lang.name}</span>
                  </div>
                  <span className="font-mono text-[10px] text-[#71717A]">{lang.pct}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="card p-6 md:p-8 mb-8"
        >
          <div className="flex items-center gap-2 mb-4">
            <GitCommit size={14} className="text-[#4F46E5]" />
            <h3 className="font-display text-base text-[#0A0A0A]">Recent Commits</h3>
          </div>
          <div className="space-y-2">
            {recentCommits.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={visible ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.6 + i * 0.05, duration: 0.4 }}
                className="flex items-center gap-3 py-2 border-b border-black/5 last:border-0"
              >
                <span className="font-mono text-[10px] text-[#4F46E5] bg-[#4F46E5]/8 px-2 py-0.5 rounded">{c.repo}</span>
                <span className="text-sm text-[#3F3F46] flex-1">{c.message}</span>
                <span className="font-mono text-[10px] text-[#A1A1AA]">{c.time}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {repos.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 + i * 0.07, duration: 0.5 }}
              className="card card-hover p-5 cursor-hover group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Github size={14} className="text-[#71717A]" />
                  <span className="font-mono text-sm text-[#0A0A0A]">{r.name}</span>
                </div>
                <ArrowUpRight size={12} className="text-[#A1A1AA] group-hover:text-[#4F46E5] transition-colors" />
              </div>
              <p className="text-xs text-[#3F3F46] leading-relaxed mb-4">{r.desc}</p>
              <div className="flex items-center gap-4 font-mono text-[10px] text-[#71717A]">
                <div className="flex items-center gap-1.5">
                  <Circle size={8} style={{ fill: r.langColor, color: r.langColor }} />
                  <span>{r.lang}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star size={10} />
                  <span>{r.stars}</span>
                </div>
                <div className="flex items-center gap-1">
                  <GitFork size={10} />
                  <span>{r.forks}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.5 }}
          className="mt-8 flex justify-center"
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost cursor-link"
          >
            <Github size={14} />
            <span>View GitHub Profile</span>
            <ArrowUpRight size={12} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
