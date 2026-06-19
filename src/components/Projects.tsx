import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useIntersectionObserver } from '../hooks';
import { ArrowUpRight, XCircle, ArrowRight, CheckCircle2 } from 'lucide-react';

const caseStudies = [
  {
    title: 'Premium Portfolio V5',
    subtitle: 'Interactive Web Experience',
    problem: 'The previous portfolio felt generic. It did not stand out in a sea of developer portfolios. It needed to feel like a premium software experience, not a template.',
    solution: 'Built a completely custom portfolio experience with layered animations, particle networks, aurora effects, scroll-driven storytelling, and premium visual design that rivals $15,000+ agency websites.',
    technology: ['React', 'TypeScript', 'Framer Motion', 'Tailwind CSS', 'Canvas API'],
    impact: 'Visitors now experience a memorable, cinematic journey. The portfolio itself becomes a demonstration of frontend engineering capability.',
    results: [
      { label: 'Load Time', value: '<1s' },
      { label: 'Animations', value: '50+' },
      { label: 'Interactive', value: 'Yes' },
      { label: 'Mobile-first', value: 'Yes' },
    ],
    color: '#8B5CF6',
  },
  {
    title: 'NexusIQ',
    subtitle: 'Intelligent Business Platform',
    problem: 'A textile business running entirely on paper ledgers, WhatsApp messages, and memory. Every payment was tracked by hand. Reports took entire workdays. Customer data was scattered.',
    solution: 'Built NexusIQ — an intelligent operating system that centralizes business data, tracks payments in real-time, analyzes customer behavior, and orchestrates workflows. The entire business runs on one platform.',
    technology: ['React', 'Python', 'PostgreSQL', 'REST API', 'Google Apps Script', 'AI Integration'],
    impact: '80% reduction in manual work, 100% payment visibility, 3x faster reporting, and the first time the business had real-time intelligence.',
    results: [
      { label: 'Data Accuracy', value: '99.5%' },
      { label: 'Reporting Speed', value: '3x' },
      { label: 'Manual Work', value: '-80%' },
      { label: 'Monthly Revenue', value: '+34%' },
    ],
    color: '#6366F1',
  },
  {
    title: 'Analytics Dashboard',
    subtitle: 'Real-Time Web Application',
    problem: 'Business owners had zero visibility into which products were selling, which customers were profitable, or where money was leaking. Every decision was a guess.',
    solution: 'Created a comprehensive analytics platform with real-time KPI tracking, trend analysis, revenue visualization, and predictive alerts. Transformed raw data into decision-making intelligence.',
    technology: ['React', 'Chart.js', 'Node.js', 'MongoDB', 'Socket.io', 'TypeScript'],
    impact: 'Enabled data-driven decisions for the first time. Owners could see what was happening as it happened.',
    results: [
      { label: 'Decision Speed', value: '+60%' },
      { label: 'Insight Access', value: 'Real-time' },
      { label: 'Data Points', value: '50K+' },
      { label: 'User Adoption', value: '100%' },
    ],
    color: '#8B5CF6',
  },
  {
    title: 'Automation Engine',
    subtitle: 'Workflow Orchestration System',
    problem: 'Repetitive tasks consumed 15+ hours per week. Copying data between sheets, sending emails, generating reports — all done by hand. Every week was a race against the same processes.',
    solution: 'Engineered a comprehensive automation engine using Google Apps Script. Automated emails, data sync, report generation, inventory alerts, and workflow orchestration.',
    technology: ['Google Apps Script', 'Google Sheets API', 'Gmail API', 'Drive API', 'Calendar API'],
    impact: 'Saved 15+ hours weekly. Eliminated copy-paste errors. Zero manual report generation.',
    results: [
      { label: 'Hours Saved', value: '15/wk' },
      { label: 'Error Reduction', value: '-95%' },
      { label: 'Processes', value: '12+' },
      { label: 'ROI', value: '4x' },
    ],
    color: '#3B82F6',
  },
];

function CaseStudyCard({ study, index }: { study: typeof caseStudies[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const { ref: cardRef, visible } = useIntersectionObserver(0.1);
  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className="relative mb-24 lg:mb-32">
      <motion.div
        style={{ y, opacity }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center"
      >
        <motion.div
          ref={cardRef}
          initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
          animate={visible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className={`${isLeft ? 'lg:order-1' : 'lg:order-2'}`}
        >
          <div className="relative group">
            <div className="absolute -inset-3 rounded-2xl border border-[rgba(255,255,255,0.03)]" />
            <div className="absolute -inset-6 rounded-3xl border border-[rgba(255,255,255,0.02)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse,rgba(139,92,246,0.06),transparent_70%)] rounded-2xl" />

            <div className="glass-card p-6 md:p-8 relative border border-[rgba(139,92,246,0.08)]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#64748B]">Case Study {String(index + 1).padStart(2, '0')}</span>
                <span className="text-[10px] font-mono text-[#8B5CF6] bg-[rgba(139,92,246,0.08)] px-2 py-1 rounded">{study.subtitle}</span>
              </div>

              <h3 className="text-3xl md:text-4xl font-bold font-['Space_Grotesk'] mb-6" style={{ color: study.color }}>
                {study.title}
              </h3>

              <div className="space-y-5 mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <XCircle size={14} className="text-[#ff6666]" />
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#64748B]">Problem</span>
                  </div>
                  <p className="text-[#94A3B8] text-sm leading-relaxed pl-5">{study.problem}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <ArrowRight size={14} className="text-[#8B5CF6]" />
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#8B5CF6]">Solution</span>
                  </div>
                  <p className="text-[#94A3B8] text-sm leading-relaxed pl-5">{study.solution}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 size={14} className="text-[#8B5CF6]" />
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#8B5CF6]">Impact</span>
                  </div>
                  <p className="text-[#94A3B8] text-sm leading-relaxed pl-5">{study.impact}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {study.technology.map((t) => (
                  <span key={t} className="tag tag-primary text-[10px]">{t}</span>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 pt-5 border-t border-[rgba(255,255,255,0.06)]">
                {study.results.map((r) => (
                  <div key={r.label} className="bg-[#0a0a0a] rounded-xl p-3 border border-[rgba(255,255,255,0.04)]">
                    <div className="text-[10px] text-[#64748B] font-mono uppercase tracking-widest mb-1">{r.label}</div>
                    <div className="text-lg font-bold font-['Space_Grotesk']" style={{ color: study.color }}>
                      {r.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <div className={`${isLeft ? 'lg:order-2' : 'lg:order-1'}`}>
          <div className="text-center">
            <div className="text-[10rem] md:text-[14rem] font-black font-['Space_Grotesk'] leading-none tracking-tighter text-[rgba(255,255,255,0.03)] select-none">
              {String(index + 1).padStart(2, '0')}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Projects() {
  const { ref: titleRef, visible: titleVisible } = useIntersectionObserver(0.2);

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(139,92,246,0.01) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.01) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(139,92,246,0.02),transparent_70%)]" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <div ref={titleRef} className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={titleVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="section-subtitle">Real Work</p>
            <h2 className="section-title text-white mb-6">
              Case <span className="text-gradient-primary">Studies</span>
            </h2>
            <p className="section-description mx-auto">
              These are not tutorials or demo projects. They are real software products built for real businesses, solving real problems.
            </p>
          </motion.div>
        </div>

        <div>
          {caseStudies.map((study, i) => (
            <CaseStudyCard key={study.title} study={study} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
