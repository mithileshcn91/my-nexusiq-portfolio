import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../hooks';
import { DashboardMockup } from './DashboardMockup';
import { CheckCircle2, Layers, ShieldCheck, Zap, BarChart3, Users, Brain, FileText, Workflow, LineChart } from 'lucide-react';

const modules = [
  { icon: Zap, name: 'Payment Intelligence', desc: 'Automated payment recording, dues management, and real-time collection tracking' },
  { icon: Users, name: 'Party Intelligence', desc: 'Complete customer profiles with transaction history, credit limits, and behavioral insights' },
  { icon: BarChart3, name: 'Outstanding Analysis', desc: 'Real-time aging analysis with automated reminders and collection forecasting' },
  { icon: LineChart, name: 'Executive Dashboards', desc: 'Business intelligence dashboards with KPIs, trends, and decision-ready insights' },
  { icon: Brain, name: 'Business Analytics', desc: 'Predictive analytics, revenue forecasting, and performance benchmarking' },
  { icon: Workflow, name: 'Workflow Automation', desc: 'Automated report generation, data sync, and operational workflow orchestration' },
  { icon: FileText, name: 'Reports & Insights', desc: 'Auto-generated reports with contextual insights delivered to decision-makers' },
  { icon: ShieldCheck, name: 'Decision Support', desc: 'AI-powered recommendations and alerts for critical business decisions' },
];

export default function PankajERP() {
  const { ref: titleRef, visible: titleVisible } = useIntersectionObserver(0.2);
  const { ref: dashRef, visible: dashVisible } = useIntersectionObserver(0.1);
  const { ref: modulesRef, visible: modulesVisible } = useIntersectionObserver(0.1);

  return (
    <section className="relative overflow-hidden" style={{ paddingTop: '160px', paddingBottom: '160px' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(139,92,246,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.015) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(139,92,246,0.04),transparent_70%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        <div ref={titleRef} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={titleVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="section-subtitle">Flagship Product</p>
            <h2 className="section-title text-white mb-6">
              <span className="text-gradient-primary">NexusIQ</span>
            </h2>
            <p className="text-xl text-[#94A3B8] font-['Space_Grotesk'] max-w-2xl mx-auto mb-4">
              Where Data Becomes Decisions
            </p>
            <p className="section-description mx-auto">
              An Intelligent Business Operating System designed to centralize business data, track payments, analyze customer behavior, generate insights, and automate workflows.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={titleVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="glass-card p-6 border border-[rgba(139,92,246,0.1)]">
              <div className="text-[#64748B] text-[10px] font-mono uppercase tracking-widest mb-2">The Problem</div>
              <p className="text-[#94A3B8] text-sm leading-relaxed">
                A textile business drowning in paper ledgers, mismatched data, delayed payments, and zero visibility into actual performance.
              </p>
            </div>
            <div className="glass-card p-6 border border-[rgba(139,92,246,0.2)]">
              <div className="text-[#8B5CF6] text-[10px] font-mono uppercase tracking-widest mb-2">The Solution</div>
              <p className="text-[#94A3B8] text-sm leading-relaxed">
                NexusIQ — a unified platform that connects every part of the business, from customer orders to payment collection to inventory management.
              </p>
            </div>
            <div className="glass-card p-6 border border-[rgba(139,92,246,0.3)]">
              <div className="text-[#8B5CF6] text-[10px] font-mono uppercase tracking-widest mb-2">The Result</div>
              <div className="space-y-2">
                {[
                  '80% reduction in manual data entry',
                  '100% payment visibility',
                  '3x faster report generation',
                  'Zero data loss incidents',
                ].map((result) => (
                  <div key={result} className="flex items-start gap-2">
                    <CheckCircle2 size={12} className="text-[#8B5CF6] mt-0.5 shrink-0" />
                    <span className="text-[#94A3B8] text-xs">{result}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <div ref={dashRef} className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={dashVisible ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl border border-[rgba(139,92,246,0.08)]" />
                <div className="absolute -inset-8 rounded-3xl bg-[radial-gradient(ellipse,rgba(139,92,246,0.04),transparent_70%)]" />
                <DashboardMockup />
              </div>
            </motion.div>
          </div>
        </div>

        <div ref={modulesRef}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={modulesVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h3 className="text-2xl font-bold text-white font-['Space_Grotesk']">
              System Modules
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {modules.map((module, i) => (
              <motion.div
                key={module.name}
                initial={{ opacity: 0, y: 20 }}
                animate={modulesVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="skill-card flex items-start gap-4 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[rgba(139,92,246,0.08)] border border-[rgba(139,92,246,0.15)] flex items-center justify-center shrink-0 group-hover:bg-[rgba(139,92,246,0.15)] transition-colors">
                  <module.icon size={18} className="text-[#8B5CF6]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white font-['Space_Grotesk'] mb-1">{module.name}</h4>
                  <p className="text-[#64748B] text-xs leading-relaxed">{module.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={modulesVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 flex flex-wrap justify-center gap-4"
        >
          <div className="flex flex-wrap justify-center gap-3">
            {['React', 'Python', 'PostgreSQL', 'Google Apps Script', 'REST API', 'Tailwind CSS'].map((tech) => (
              <span key={tech} className="tag tag-primary">{tech}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
