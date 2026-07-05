import { useState } from 'react';
import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../hooks';

const clusters = [
  {
    id: 'frontend',
    name: 'Frontend',
    skills: [
      { name: 'React', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'JavaScript', level: 95 },
      { name: 'Tailwind', level: 92 },
      { name: 'Framer Motion', level: 88 },
      { name: 'HTML5', level: 95 },
      { name: 'CSS3', level: 92 },
      { name: 'Vite', level: 85 },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    skills: [
      { name: 'Node.js', level: 80 },
      { name: 'Python', level: 78 },
      { name: 'PostgreSQL', level: 75 },
      { name: 'MongoDB', level: 72 },
      { name: 'REST API', level: 85 },
      { name: 'Socket.io', level: 70 },
    ],
  },
  {
    id: 'tools',
    name: 'Tools & Platforms',
    skills: [
      { name: 'Git', level: 90 },
      { name: 'GitHub', level: 92 },
      { name: 'VS Code', level: 95 },
      { name: 'Figma', level: 80 },
      { name: 'Google Workspace', level: 88 },
      { name: 'Apps Script', level: 92 },
    ],
  },
  {
    id: 'design',
    name: 'Design & UX',
    skills: [
      { name: 'UI/UX Design', level: 85 },
      { name: 'Design Systems', level: 82 },
      { name: 'Prototyping', level: 80 },
      { name: 'Motion Design', level: 78 },
      { name: 'Accessibility', level: 75 },
    ],
  },
];

const capabilities = [
  { label: 'Web Development', desc: 'Modern, responsive websites and web apps' },
  { label: 'Frontend Engineering', desc: 'Component architecture, state management' },
  { label: 'UI/UX & Product Design', desc: 'Premium visual experiences' },
  { label: 'Analytics Systems', desc: 'Real-time dashboards and intelligence' },
  { label: 'Business Automation', desc: 'Workflow orchestration and process automation' },
  { label: 'Dashboard Engineering', desc: 'Data-driven visual systems' },
  { label: 'ERP Development', desc: 'End-to-end business management' },
  { label: 'AI Workflow Systems', desc: 'AI-powered predictions and assistants' },
];

function SkillNode({ name, level, index }: { name: string; level: number; index: number }) {
  const [hover, setHover] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.04, duration: 0.4 }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="relative flex items-center justify-between p-3 rounded-lg border border-black/5 bg-[#F4F4F5] hover:bg-white hover:border-black/10 transition-all cursor-hover group"
    >
      <div className="flex items-center gap-3">
        <div className="w-1.5 h-1.5 rounded-full bg-[#A1A1AA] group-hover:bg-[#4F46E5] transition-colors" />
        <span className="text-sm text-[#3F3F46] group-hover:text-[#0A0A0A] transition-colors">{name}</span>
      </div>
      <span className="font-mono text-[10px] text-[#A1A1AA] tabular-nums">{level}</span>
      {hover && (
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          className="absolute bottom-0 left-3 right-3 h-px bg-[#4F46E5] origin-left"
        />
      )}
    </motion.div>
  );
}

export default function Skills() {
  const { ref: observerRef, visible } = useIntersectionObserver(0.2);
  const [active, setActive] = useState(clusters[0].id);
  const current = clusters.find(c => c.id === active)!;

  return (
    <section id="skills" className="relative py-32 md:py-40">
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          ref={observerRef}
          initial={{ opacity: 0, y: 10 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-label mb-6"
        >
          <span className="text-[#A1A1AA]">04</span>
          <span className="mx-2 text-[#D4D4D8]">/</span>
          <span>Skills</span>
        </motion.div>
        <h2 className="section-title mb-6">
          <span className="text-gradient">Capabilities</span>
        </h2>
        <p className="max-w-xl text-[#3F3F46] leading-relaxed mb-16">
          An interactive map of what I work with. Hover any node to inspect. Switch clusters to explore different layers of the stack.
        </p>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <div className="flex flex-col gap-2">
              {clusters.map((c, i) => (
                <motion.button
                  key={c.id}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setActive(c.id)}
                  className={`flex items-center justify-between p-4 rounded-lg border text-left transition-all cursor-button ${
                    active === c.id
                      ? 'border-[#4F46E5]/20 bg-[#4F46E5]/5'
                      : 'border-black/5 bg-transparent hover:bg-[#F4F4F5]'
                  }`}
                >
                  <div>
                    <div className="font-display text-base text-[#0A0A0A]">{c.name}</div>
                    <div className="font-mono text-[10px] text-[#71717A] mt-0.5">
                      {c.skills.length} skills
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${active === c.id ? 'bg-[#4F46E5]' : 'bg-[#A1A1AA]'}`} />
                    <span className="font-mono text-[10px] text-[#A1A1AA]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="card p-6 md:p-8"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-display text-xl text-[#0A0A0A]">{current.name}</h3>
                  <p className="font-mono text-[10px] text-[#71717A] mt-1">
                    Cluster · {current.skills.length} technologies
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] pulse-dot" />
                  <span className="font-mono text-[10px] text-[#71717A]">active</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {current.skills.map((s, i) => (
                  <SkillNode key={s.name} name={s.name} level={s.level} index={i} />
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-3">
          {capabilities.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="p-4 rounded-lg border border-black/5 bg-[#F4F4F5] hover:bg-white hover:border-black/10 transition-all cursor-hover"
            >
              <div className="font-mono text-[10px] text-[#A1A1AA] mb-2">
                {String(i + 1).padStart(2, '0')}
              </div>
              <div className="text-sm text-[#0A0A0A] font-medium">{c.label}</div>
              <div className="text-xs text-[#71717A] mt-1 leading-relaxed">{c.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
