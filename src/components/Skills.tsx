import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../hooks';
import { Globe, Monitor, Palette, LayoutDashboard, Zap, Database, Brain, ArrowRight, Code2, Layers } from 'lucide-react';

const capabilities = [
  {
    icon: Globe,
    title: 'Web Development',
    impact: 'Building modern, responsive websites and web applications that load fast and look incredible',
    description: 'React, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS. Full-stack systems designed for performance and user experience.',
    examples: ['20+ digital products', 'Mobile-first design', 'Sub-second load times'],
  },
  {
    icon: Monitor,
    title: 'Frontend Engineering',
    impact: 'Creating interactive, scalable frontends that power modern web applications',
    description: 'Component architecture, state management, API integration, and modern development patterns that scale with your business.',
    examples: ['Production-grade code', 'TypeScript mastery', 'Modern React patterns'],
  },
  {
    icon: Palette,
    title: 'UI/UX & Product Design',
    impact: 'Designing premium visual experiences that users love to interact with',
    description: 'Modern design systems, premium aesthetics, smooth animations, and intuitive interfaces that feel like $10,000 products.',
    examples: ['Design systems', 'Premium aesthetics', 'Smooth animations'],
  },
  {
    icon: LayoutDashboard,
    title: 'Dashboard Engineering',
    impact: 'Transforming raw data into real-time decision-making intelligence',
    description: 'Real-time KPI dashboards, business analytics, revenue visualization, trend analysis, and predictive alerts.',
    examples: ['Real-time insights', '50K+ data points', '100% adoption'],
  },
  {
    icon: Zap,
    title: 'Business Automation',
    impact: 'Reducing manual work by 80% through intelligent workflow automation',
    description: 'Google Apps Script, process automation, data sync, email orchestration, and automated reporting.',
    examples: ['15+ hours saved', 'Zero manual reports', '99.5% accuracy'],
  },
  {
    icon: Database,
    title: 'ERP Development',
    impact: 'Centralizing business operations into NexusIQ — an intelligent operating system',
    description: 'End-to-end ERP architecture with payment tracking, customer management, analytics, and workflow automation.',
    examples: ['NexusIQ flagship', '8 modules', 'Centralized data'],
  },
  {
    icon: Brain,
    title: 'AI Workflow Design',
    impact: 'Integrating AI to make business systems predict, not just record',
    description: 'OpenAI API integration, natural language queries, predictive analytics, and intelligent assistants.',
    examples: ['Natural queries', 'Predictive insights', '40% automated'],
  },
  {
    icon: Layers,
    title: 'Analytics Systems',
    impact: 'Turning business data into competitive advantage through intelligence',
    description: 'Business intelligence, data processing, KPI tracking, and automated insights for decision-makers.',
    examples: ['3x faster reporting', 'Data-driven', 'Automated insights'],
  },
];

function CapabilityCard({ cap, index }: { cap: typeof capabilities[0]; index: number }) {
  const { ref, visible } = useIntersectionObserver(0.15);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="skill-card group relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(139,92,246,0.04),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-6">
          <div className="w-12 h-12 rounded-xl bg-[rgba(139,92,246,0.1)] border border-[rgba(139,92,246,0.2)] flex items-center justify-center transition-all group-hover:bg-[rgba(139,92,246,0.2)] group-hover:border-[rgba(139,92,246,0.3)]">
            <cap.icon size={22} className="text-[#8B5CF6]" />
          </div>
          <span className="text-[10px] font-mono text-[#8B5CF6] uppercase tracking-widest border border-[rgba(139,92,246,0.2)] px-3 py-1 rounded-full">{String(index + 1).padStart(2, '0')}</span>
        </div>

        <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-2 group-hover:text-[#8B5CF6] transition-colors">
          {cap.title}
        </h3>

        <p className="text-[#8B5CF6] text-sm font-medium mb-3 leading-relaxed">
          {cap.impact}
        </p>

        <p className="text-[#94A3B8] text-sm leading-relaxed mb-5">
          {cap.description}
        </p>

        <div className="space-y-2 mb-4">
          {cap.examples.map((ex) => (
            <div key={ex} className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" />
              <span className="text-xs text-[#94A3B8] font-mono">{ex}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 text-[#8B5CF6] text-sm font-medium opacity-0 group-hover:opacity-100 transition-all transform translate-x-[-8px] group-hover:translate-x-0">
          <span className="text-xs font-mono">EXPLORE</span>
          <ArrowRight size={14} />
        </div>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const { ref: titleRef, visible: titleVisible } = useIntersectionObserver(0.2);

  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(139,92,246,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.015) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_50%,rgba(139,92,246,0.03),transparent_70%)]" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <div ref={titleRef} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={titleVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="section-subtitle">Technical Arsenal</p>
            <h2 className="section-title text-white mb-6">
              Real <span className="text-gradient-primary">Capabilities</span>
            </h2>
            <p className="section-description mx-auto">
              Every capability here has been tested on real projects. Not theoretical skills — production-proven expertise.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {capabilities.map((cap, i) => (
            <CapabilityCard key={cap.title} cap={cap} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
