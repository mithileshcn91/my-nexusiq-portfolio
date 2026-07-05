import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../hooks';
import { Factory, LayoutDashboard, Zap, Database } from 'lucide-react';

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

const summaryStats = [
  { label: 'Systems Built', value: '15+' },
  { label: 'Businesses Served', value: '4' },
  { label: 'Lines of Code', value: '50K+' },
  { label: 'Years of Impact', value: '4' },
];

function TimelineItem({ item, index }: { item: typeof timeline[0]; index: number }) {
  const { ref, visible } = useIntersectionObserver(0.2);
  const Icon = item.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={visible ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="relative pl-8 pb-12 last:pb-0 group"
    >
      <div className="absolute left-0 top-0 bottom-0 w-px bg-black/5" />
      <div className="absolute left-[-7px] top-1 w-3.5 h-3.5 rounded-full border border-black/10 bg-white group-hover:border-[#4F46E5] group-hover:bg-[#4F46E5]/10 transition-all" />

      <div className="flex items-center gap-2 mb-2">
        <Icon size={12} className="text-[#71717A]" />
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#71717A]">{item.year}</span>
      </div>
      <h3 className="font-display text-lg text-[#0A0A0A] mb-1">
        {item.role}
      </h3>
      <p className="font-mono text-xs text-[#71717A] mb-3">{item.company}</p>
      <p className="text-sm text-[#3F3F46] leading-relaxed mb-4 max-w-xl">{item.description}</p>
      <div className="flex flex-wrap gap-1.5 mb-4">
        {item.highlights.map(h => (
          <span key={h} className="tag text-[10px]">{h}</span>
        ))}
      </div>
      <div className="inline-flex items-center gap-2 rounded-md border border-black/5 bg-[#F4F4F5] px-3 py-1.5">
        <span className="font-mono text-[10px] text-[#71717A] uppercase">{item.metric.label}</span>
        <span className="font-mono text-xs text-[#4F46E5] font-medium">{item.metric.value}</span>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const { ref, visible } = useIntersectionObserver(0.2);

  return (
    <section id="experience" className="relative py-32 md:py-40">
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="lg:sticky lg:top-32">
            <motion.div
              ref={ref}
              initial={{ opacity: 0, y: 10 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="section-label mb-6"
            >
              <span className="text-[#A1A1AA]">05</span>
              <span className="mx-2 text-[#D4D4D8]">/</span>
              <span>Experience</span>
            </motion.div>
            <h2 className="section-title mb-6">
              <span className="text-[#A1A1AA]">From observer</span>
              <br />
              <span className="text-gradient">to architect.</span>
            </h2>
            <p className="max-w-md text-[#3F3F46] leading-relaxed mb-10">
              Every project and every role has been driven by a single mission — building software that actually solves the problems businesses face every day.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="card p-6 mb-6"
            >
              <div className="relative">
                <div className="scanline" />
                <p className="text-sm text-[#3F3F46] italic leading-relaxed">
                  "I don't just write code. I understand business processes, identify inefficiencies, and engineer systems that make organizations run better."
                </p>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full border border-black/10 bg-[#F4F4F5] flex items-center justify-center text-[#0A0A0A] font-bold text-xs font-display">M</div>
                <span className="text-[#0A0A0A] font-medium text-sm">Mithilesh Singh</span>
                <span className="font-mono text-[10px] text-[#71717A]">— Architect of transformation</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="grid grid-cols-2 gap-3"
            >
              {summaryStats.map(stat => (
                <div key={stat.label} className="card p-4">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#71717A] mb-1">{stat.label}</div>
                  <div className="font-display text-xl font-semibold text-[#0A0A0A]">{stat.value}</div>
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
