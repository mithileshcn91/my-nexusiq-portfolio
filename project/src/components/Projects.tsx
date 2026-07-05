import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useIntersectionObserver } from '../hooks';
import { ArrowUpRight, X, Github, ExternalLink, Cpu, Layers, Zap, AlertCircle, CheckCircle2 } from 'lucide-react';

const projects = [
  {
    id: 'nexusiq',
    name: 'NexusIQ',
    tagline: 'Where Data Becomes Decisions',
    subtitle: 'Analytics & Intelligent Operations Platform',
    year: '2023 — Present',
    role: 'Creator · Full-stack',
    status: 'Active',
    overview: 'An intelligent business operating system that centralizes data, tracks payments, analyzes customer behavior, and automates workflows. A single source of truth for decision-makers.',
    problem: 'A textile business running on paper ledgers, WhatsApp messages, and memory. Every payment tracked by hand. Reports took entire workdays. Customer data was scattered.',
    solution: 'A unified platform connecting every part of the business — from customer orders to payment collection to inventory management — with a real-time intelligence layer.',
    architecture: ['React frontend', 'Python backend', 'PostgreSQL', 'REST API', 'AI integration', 'Apps Script'],
    features: ['Payment Intelligence', 'Party Profiles', 'Outstanding Analysis', 'Executive Dashboards', 'Workflow Automation', 'AI Insights'],
    stack: ['React', 'TypeScript', 'Python', 'PostgreSQL', 'REST', 'AI'],
    metrics: [
      { label: 'Data Accuracy', value: '99.5%' },
      { label: 'Reporting', value: '3x faster' },
      { label: 'Manual Work', value: '-80%' },
      { label: 'Revenue', value: '+34%' },
    ],
  },
  {
    id: 'portfolio',
    name: 'Portfolio V7',
    tagline: 'An interactive developer experience',
    subtitle: 'Frontend Engineering Showcase',
    year: '2024',
    role: 'Designer · Engineer',
    status: 'Live',
    overview: 'A cinematic developer portfolio with custom cursor, command palette, scroll storytelling, and interactive project showcases. Built to feel like a software product.',
    problem: 'Most developer portfolios feel like templates. They do not communicate engineering quality or design taste.',
    solution: 'A completely custom experience with layered motion, smart cursor states, keyboard shortcuts, and a command palette. Every interaction is intentional.',
    architecture: ['React + TypeScript', 'Vite', 'Framer Motion', 'Lenis smooth scroll', 'Canvas API', 'Custom cursor'],
    features: ['Command palette', 'Smart cursor', 'Scroll storytelling', 'Interactive projects', 'GitHub integration', 'Easter eggs'],
    stack: ['React', 'TypeScript', 'Vite', 'Framer Motion', 'Tailwind', 'Lenis'],
    metrics: [
      { label: 'Load Time', value: '<1s' },
      { label: 'Animations', value: '60+' },
      { label: 'Interactions', value: '20+' },
      { label: 'Bundle', value: '116KB' },
    ],
  },
  {
    id: 'analytics',
    name: 'Analytics Dashboard',
    tagline: 'Real-time decision intelligence',
    subtitle: 'Web Application',
    year: '2023',
    role: 'Frontend Engineer',
    status: 'Production',
    overview: 'A comprehensive analytics platform with real-time KPI tracking, trend analysis, revenue visualization, and predictive alerts. Transforms raw data into decisions.',
    problem: 'Business owners had zero visibility into which products were selling, which customers were profitable, or where money was leaking.',
    solution: 'A real-time analytics platform with KPI tracking, trend analysis, revenue visualization, and predictive alerts.',
    architecture: ['React frontend', 'Chart.js', 'Node.js', 'MongoDB', 'Socket.io', 'TypeScript'],
    features: ['Real-time KPIs', 'Trend analysis', 'Revenue viz', 'Predictive alerts', 'Custom reports', 'Data export'],
    stack: ['React', 'Chart.js', 'Node.js', 'MongoDB', 'Socket.io', 'TypeScript'],
    metrics: [
      { label: 'Decision Speed', value: '+60%' },
      { label: 'Data Points', value: '50K+' },
      { label: 'Adoption', value: '100%' },
      { label: 'Latency', value: '<50ms' },
    ],
  },
  {
    id: 'automation',
    name: 'Automation Engine',
    tagline: 'Workflow orchestration system',
    subtitle: 'Process Automation',
    year: '2022',
    role: 'Automation Engineer',
    status: 'Production',
    overview: 'A comprehensive automation engine using Google Apps Script. Automated emails, data sync, report generation, inventory alerts, and workflow orchestration.',
    problem: 'Repetitive tasks consumed 15+ hours per week. Copying data between sheets, sending emails, generating reports — all done by hand.',
    solution: 'An automation engine that orchestrates emails, data sync, report generation, inventory alerts, and workflows.',
    architecture: ['Apps Script', 'Sheets API', 'Gmail API', 'Drive API', 'Calendar API', 'Triggers'],
    features: ['Email automation', 'Data sync', 'Report generation', 'Inventory alerts', 'Workflow orchestration', 'Triggers'],
    stack: ['Apps Script', 'Sheets API', 'Gmail API', 'Drive API', 'Calendar API'],
    metrics: [
      { label: 'Hours Saved', value: '15/wk' },
      { label: 'Errors', value: '-95%' },
      { label: 'Processes', value: '12+' },
      { label: 'ROI', value: '4x' },
    ],
  },
];

function ProjectModal({ project, onClose }: { project: typeof projects[0]; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[150] flex items-start justify-center pt-[5vh] px-4 pb-10"
    >
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.98 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-3xl bg-white border border-black/10 rounded-2xl overflow-hidden max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/90 backdrop-blur-sm border-b border-black/5">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#71717A]">
              Project / {project.id}
            </span>
            <span className="font-mono text-[10px] text-[#10B981] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] pulse-dot" />
              {project.status}
            </span>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-md hover:bg-[#F4F4F5] text-[#71717A] hover:text-[#0A0A0A] cursor-button">
            <X size={16} />
          </button>
        </div>

        <div className="px-6 md:px-10 py-8">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-[#0A0A0A]"
          >
            {project.name}
          </motion.h2>
          <p className="mt-2 text-[#3F3F46] text-lg">{project.tagline}</p>
          <p className="mt-1 font-mono text-xs text-[#71717A]">{project.subtitle} · {project.year} · {project.role}</p>

          <p className="mt-8 text-[#3F3F46] leading-relaxed">{project.overview}</p>

          <div className="mt-10 grid md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle size={12} className="text-[#EF4444]" />
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#71717A]">Problem</span>
              </div>
              <p className="text-sm text-[#3F3F46] leading-relaxed">{project.problem}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Zap size={12} className="text-[#4F46E5]" />
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#71717A]">Solution</span>
              </div>
              <p className="text-sm text-[#3F3F46] leading-relaxed">{project.solution}</p>
            </div>
          </div>

          <div className="mt-8">
            <div className="flex items-center gap-2 mb-3">
              <Layers size={12} className="text-[#4F46E5]" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#71717A]">Architecture</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.architecture.map(a => (
                <span key={a} className="tag">{a}</span>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <div className="flex items-center gap-2 mb-3">
              <Cpu size={12} className="text-[#4F46E5]" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#71717A]">Features</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {project.features.map(f => (
                <div key={f} className="flex items-center gap-2 text-sm text-[#3F3F46]">
                  <CheckCircle2 size={12} className="text-[#4F46E5] shrink-0" />
                  {f}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
            {project.metrics.map(m => (
              <div key={m.label} className="p-4 rounded-lg border border-black/5 bg-[#F4F4F5]">
                <div className="font-display text-xl font-semibold text-[#0A0A0A]">{m.value}</div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#71717A] mt-1">{m.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {project.stack.map(s => (
              <span key={s} className="tag">{s}</span>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-black/5 flex flex-wrap gap-3">
            <button className="btn btn-primary cursor-button">
              <ExternalLink size={14} />
              Live Demo
            </button>
            <button className="btn btn-ghost cursor-button">
              <Github size={14} />
              Source
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({ project, index, onOpen }: { project: typeof projects[0]; index: number; onOpen: () => void }) {
  const { ref, visible } = useIntersectionObserver(0.15);
  const cardRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useRef(window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const onMove = (e: React.MouseEvent) => {
    if (reducedMotion.current) return;
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1000px) rotateX(${py * -6}deg) rotateY(${px * 6}deg) translateZ(0)`;
  };

  const onLeave = () => {
    const el = cardRef.current;
    if (el) el.style.transform = '';
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <button
        ref={cardRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        onClick={onOpen}
        data-cursor-label="Open"
        className="cursor-project group relative w-full text-left card card-hover overflow-hidden p-6 md:p-8"
      >
        <div className="absolute top-0 left-0 right-0 h-px gradient-line opacity-0 group-hover:opacity-100 transition-opacity" />

        <div className="relative flex items-start justify-between mb-6">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA]">
            {String(index + 1).padStart(2, '0')} / {project.year}
          </span>
          <span className="font-mono text-[10px] text-[#10B981] flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] pulse-dot" />
            {project.status}
          </span>
        </div>

        <h3 className="relative font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#0A0A0A]">
          {project.name}
        </h3>
        <p className="relative mt-2 text-[#3F3F46]">{project.tagline}</p>
        <p className="relative mt-1 font-mono text-xs text-[#71717A]">{project.subtitle}</p>

        <p className="relative mt-6 text-sm text-[#3F3F46] leading-relaxed line-clamp-2">
          {project.overview}
        </p>

        <div className="relative mt-6 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map(s => (
            <span key={s} className="tag text-[10px]">{s}</span>
          ))}
        </div>

        <div className="relative mt-6 pt-6 border-t border-black/5 flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#71717A]">
            {project.role}
          </span>
          <div className="flex items-center gap-1 font-mono text-xs text-[#3F3F46] group-hover:text-[#0A0A0A] transition-colors">
            <span>View</span>
            <ArrowUpRight size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </div>
      </button>
    </motion.div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<typeof projects[0] | null>(null);
  const { ref: observerRef, visible } = useIntersectionObserver(0.2);
  const headerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: headerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section id="projects" className="relative py-32 md:py-40">
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div ref={headerRef} style={{ y }} className="mb-16 md:mb-24">
          <motion.div
            ref={observerRef}
            initial={{ opacity: 0, y: 10 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="section-label mb-6"
          >
            <span className="text-[#A1A1AA]">03</span>
            <span className="mx-2 text-[#D4D4D8]">/</span>
            <span>Projects</span>
          </motion.div>
          <h2 className="section-title">
            <span className="text-gradient">Selected work</span>
          </h2>
          <p className="mt-6 max-w-xl text-[#3F3F46] leading-relaxed">
            A curated set of products I have designed and engineered. Click any project to explore the architecture, features, and impact.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} onOpen={() => setSelected(p)} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
