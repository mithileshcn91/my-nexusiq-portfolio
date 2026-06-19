import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../hooks';
import { Zap, Brain, TrendingUp, Shield, Clock, Users } from 'lucide-react';

const principles = [
  {
    icon: Zap,
    title: 'Reduce Manual Work',
    description: 'Every hour spent on copy-paste, report generation, or data entry is an hour stolen from growth. I build systems that eliminate repetitive work.',
    stat: '80%',
    statLabel: 'Manual Work Reduced',
  },
  {
    icon: Brain,
    title: 'Improve Decision Making',
    description: 'Businesses should not make decisions based on gut feeling. I build dashboards and analytics that give owners real-time intelligence.',
    stat: '10x',
    statLabel: 'Decision Speed Increase',
  },
  {
    icon: TrendingUp,
    title: 'Automate Everything',
    description: 'If a task is repetitive, it should be automated. If a report is manual, it should be generated. If a workflow is complex, it should be orchestrated.',
    stat: '15+',
    statLabel: 'Hours Saved Weekly',
  },
  {
    icon: Shield,
    title: 'Build Scalable Systems',
    description: 'Software should grow with the business. I design systems that handle more data, more users, and more complexity without breaking.',
    stat: '3x',
    statLabel: 'Revenue Growth Enabled',
  },
  {
    icon: Clock,
    title: 'Create Time Intelligence',
    description: 'Data is only valuable when it is fresh. I build systems that process information in real-time, so decisions are always based on current reality.',
    stat: 'Real-time',
    statLabel: 'Data Processing',
  },
  {
    icon: Users,
    title: 'Empower Business Owners',
    description: 'Technology should serve people, not the other way around. I build systems that non-technical users can understand, use, and benefit from.',
    stat: '96%',
    statLabel: 'User Satisfaction',
  },
];

function PrincipleCard({ principle, index }: { principle: typeof principles[0]; index: number }) {
  const { ref, visible } = useIntersectionObserver(0.15);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="skill-card group relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(139,92,246,0.04),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-6">
          <div className="w-12 h-12 rounded-xl bg-[rgba(139,92,246,0.1)] border border-[rgba(139,92,246,0.2)] flex items-center justify-center transition-all group-hover:bg-[rgba(139,92,246,0.2)] group-hover:border-[rgba(139,92,246,0.3)]">
            <principle.icon size={22} className="text-[#8B5CF6]" />
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-[#8B5CF6] font-['Space_Grotesk']">{principle.stat}</div>
            <div className="text-[9px] text-[#64748B] font-mono uppercase tracking-widest">{principle.statLabel}</div>
          </div>
        </div>

        <h3 className="text-lg font-bold text-white font-['Space_Grotesk'] mb-3 group-hover:text-[#8B5CF6] transition-colors">
          {principle.title}
        </h3>

        <p className="text-[#94A3B8] text-sm leading-relaxed">
          {principle.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Philosophy() {
  const { ref: titleRef, visible: titleVisible } = useIntersectionObserver(0.2);

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(139,92,246,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.015) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_40%_60%,rgba(139,92,246,0.04),transparent_70%)]" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <div ref={titleRef} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={titleVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="section-subtitle">Philosophy</p>
            <h2 className="section-title text-white mb-6">
              Why I Build <span className="text-gradient-primary">Systems</span>
            </h2>
            <p className="section-description mx-auto">
              I believe technology should work for business, not against it. Every system I build is designed to reduce manual work, improve decisions, and create competitive advantage.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {principles.map((principle, i) => (
            <PrincipleCard key={principle.title} principle={principle} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={titleVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="glass-card max-w-3xl mx-auto p-8 border border-[rgba(139,92,246,0.1)]">
            <p className="text-lg text-[#94A3B8] leading-relaxed italic">
              "I do not build software to impress. I build software to transform. Every line of code, every dashboard, every automation — it is all designed to make a business run better, smarter, and faster."
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#0284C7] flex items-center justify-center text-[#050505] font-bold text-sm">M</div>
              <span className="text-white font-semibold">Mithilesh Singh</span>
              <span className="text-[#64748B] text-sm">— Business Systems Architect</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
