import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useIntersectionObserver } from '../hooks';
import { Factory, LayoutDashboard, Zap, Database, ArrowRight } from 'lucide-react';

const timeline = [
  {
    year: '2020',
    role: 'Business Observer',
    company: 'Textile Industry, Varanasi',
    icon: Factory,
    description: 'Immersed in a family textile business. Every day was a lesson in inefficiency — manual ledgers, delayed payments, zero visibility into cash flow, and inventory tracked in memory.',
    highlights: ['Process analysis', 'Stakeholder communication', 'Business requirement gathering'],
    metric: { label: 'Manual Work', value: '88%' },
  },
  {
    year: '2021',
    role: 'Dashboard Developer',
    company: 'Self-Driven Projects',
    icon: LayoutDashboard,
    description: 'Built the first dashboards using Google Sheets. KPIs tracked, revenue visualized. For the first time, the business owner could see what was happening without asking a person.',
    highlights: ['KPI tracking systems', 'Google Sheets automation', 'Data visualization'],
    metric: { label: 'Insight Speed', value: '+40%' },
  },
  {
    year: '2022',
    role: 'Automation Engineer',
    company: 'Google Workspace Ecosystem',
    icon: Zap,
    description: 'Engineered comprehensive automation systems. Emails auto-sent, reports auto-generated, data auto-synced. The business started saving hours every single day.',
    highlights: ['Email automation', 'Workflow orchestration', 'API integrations'],
    metric: { label: 'Hours Saved', value: '15/wk' },
  },
  {
    year: '2023 — Present',
    role: 'ERP & AI Systems Developer',
    company: 'NexusIQ & AI Projects',
    icon: Database,
    description: 'Architected NexusIQ — a full-stack business system handling payments, inventory, customers, and analytics. Now integrating AI to make the system predict, not just record.',
    highlights: ['ERP architecture', 'AI integration', 'System design', 'Full-stack development'],
    metric: { label: 'Efficiency', value: '80%' },
  },
];

function TimelineItem({ item, index }: { item: typeof timeline[0]; index: number }) {
  const { ref, visible } = useIntersectionObserver(0.2);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={visible ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="experience-item group"
    >
      <span className="text-[#8B5CF6] text-[10px] font-mono uppercase tracking-[0.2em] block mb-2">
        {item.year}
      </span>
      <div className="flex items-start gap-3 mb-3">
        <div>
          <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] group-hover:text-[#8B5CF6] transition-colors">
            {item.role}
          </h3>
          <p className="text-[#94A3B8] text-sm">{item.company}</p>
        </div>
      </div>
      <p className="text-[#94A3B8] text-sm leading-relaxed mb-4 max-w-xl">{item.description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {item.highlights.map((h) => (
          <span key={h} className="tag">{h}</span>
        ))}
      </div>
      <div className="inline-flex items-center gap-2 bg-[#0a0a0a] rounded-lg px-3 py-2 border border-[rgba(255,255,255,0.04)]">
        <span className="text-[10px] text-[#64748B] font-mono uppercase">{item.metric.label}</span>
        <span className="text-sm font-bold text-[#8B5CF6] font-['Space_Grotesk']">{item.metric.value}</span>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const { ref: titleRef, visible: titleVisible } = useIntersectionObserver(0.2);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(139,92,246,0.01) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.01) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_50%,rgba(139,92,246,0.04),transparent_70%)]" />
      </motion.div>

      <div className="max-w-7xl mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div ref={titleRef} className="lg:sticky lg:top-32">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={titleVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <p className="section-subtitle">Journey</p>
              <h2 className="section-title text-white mb-6">
                From <span className="text-[#64748B]">Observer</span> to <span className="text-gradient-primary">Architect</span>
              </h2>
              <p className="section-description">
                Every project and every role has been driven by a single mission — building software that actually solves the problems businesses face every day.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={titleVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-10 glass-card p-6 border border-[rgba(139,92,246,0.08)]"
            >
              <div className="relative">
                <div className="scanline" />
                <p className="text-[#94A3B8] text-sm italic leading-relaxed">
                  "I don't just write code. I understand business processes, identify inefficiencies, and engineer systems that make organizations run better."
                </p>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#0284C7] flex items-center justify-center text-[#050505] font-bold text-sm">M</div>
                <span className="text-white font-semibold text-sm">Mithilesh Singh</span>
                <span className="text-[#64748B] text-xs">— Architect of transformation</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={titleVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-6 grid grid-cols-2 gap-3"
            >
              {[
                { label: 'Systems Built', value: '15+' },
                { label: 'Businesses Served', value: '4' },
                { label: 'Lines of Code', value: '50K+' },
                { label: 'Years of Impact', value: '4' },
              ].map((stat) => (
                <div key={stat.label} className="bg-[#0a0a0a] rounded-xl p-4 border border-[rgba(255,255,255,0.04)]">
                  <div className="text-[10px] text-[#64748B] font-mono uppercase tracking-widest mb-1">{stat.label}</div>
                  <div className="text-lg font-bold text-[#8B5CF6] font-['Space_Grotesk']">{stat.value}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="pt-2">
            {timeline.map((item, i) => (
              <TimelineItem key={item.role} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
