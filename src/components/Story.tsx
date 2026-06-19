import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Factory, FileSpreadsheet, AlertTriangle, Zap, BarChart3, Database, Brain } from 'lucide-react';

const storyStages = [
  {
    icon: Factory,
    title: 'Traditional Business',
    subtitle: 'The Starting Point',
    description: 'A family textile business running on paper ledgers, phone calls, and memory. Every transaction was handwritten. Every decision was gut feeling. No visibility into cash flow. No understanding of profitability.',
    stats: { label: 'Efficiency', val: '12%', label2: 'Manual Work', val2: '88%' },
    color: '#64748B',
    bgGlow: 'rgba(102, 102, 102, 0.05)',
  },
  {
    icon: FileSpreadsheet,
    title: 'Manual Processes',
    subtitle: 'Digital Spreadsheets',
    description: 'Moved to Excel and Google Sheets. Still manual entry. Still copy-pasting. Still errors. But the data was finally digital — the first step toward intelligence.',
    stats: { label: 'Efficiency', val: '25%', label2: 'Errors', val2: '34%' },
    color: '#94A3B8',
    bgGlow: 'rgba(136, 136, 136, 0.05)',
  },
  {
    icon: AlertTriangle,
    title: 'Reporting Challenges',
    subtitle: 'No Business Intelligence',
    description: 'Reports took hours to compile. By the time they were ready, they were outdated. Business owners made decisions with data that was days old. The gap between data and decision was a chasm.',
    stats: { label: 'Report Time', val: '8h', label2: 'Freshness', val2: '0%' },
    color: '#A0801F',
    bgGlow: 'rgba(160, 128, 31, 0.06)',
  },
  {
    icon: Zap,
    title: 'Automation',
    subtitle: 'First Code',
    description: 'Wrote Google Apps Script to automate report generation. Emails sent automatically. Data processed without manual copying. Hours saved. The machine started working for the business, not the other way around.',
    stats: { label: 'Time Saved', val: '15h/wk', label2: 'Automation', val2: '60%' },
    color: '#8B5CF6',
    bgGlow: 'rgba(0, 229, 255, 0.08)',
  },
  {
    icon: BarChart3,
    title: 'Analytics',
    subtitle: 'Visual Intelligence',
    description: 'Built KPI dashboards. Real-time charts. Business owners finally saw their numbers visually. Decision-making transformed from guessing to data. The first time the business knew itself.',
    stats: { label: 'Decisions', val: '10x', label2: 'Visibility', val2: '100%' },
    color: '#6366F1',
    bgGlow: 'rgba(96, 165, 250, 0.08)',
  },
  {
    icon: Database,
    title: 'NexusIQ',
    subtitle: 'Intelligent Operating System',
    description: 'NexusIQ was born. Payments, inventory, customers, analytics — all in one intelligent system. A single source of truth. The business now runs on software that thinks, predicts, and automates.',
    stats: { label: 'Efficiency', val: '80%', label2: 'Modules', val2: '8' },
    color: '#8B5CF6',
    bgGlow: 'rgba(0, 229, 255, 0.1)',
  },
  {
    icon: Brain,
    title: 'AI Powered Future',
    subtitle: 'Intelligent Systems',
    description: 'AI integration with natural language queries. Predictive analytics. Jarvis AI assistant. The business is now powered by intelligent software that learns, predicts, and advises. The future is here.',
    stats: { label: 'AI Tasks', val: '40%', label2: 'Growth', val2: '300%' },
    color: '#8B5CF6',
    bgGlow: 'rgba(0, 229, 255, 0.12)',
  },
];

function StoryStage({ stage, index }: { stage: typeof storyStages[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.9, 1, 1, 0.9]);
  const springY = useSpring(y, { stiffness: 100, damping: 30 });

  const Icon = stage.icon;
  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className="relative min-h-screen flex items-center">
      <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse at ${isLeft ? '30%' : '70%'} 50%, ${stage.bgGlow}, transparent 60%)` }} />

      <div className="max-w-7xl mx-auto w-full px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        <motion.div
          style={{ y: springY, opacity, scale }}
          className={`${isLeft ? 'lg:order-1' : 'lg:order-2'}`}
        >
          <div className="relative">
            <div className="absolute -inset-6 rounded-3xl border border-[rgba(255,255,255,0.04)]" />
            <div className="absolute -inset-3 rounded-2xl border border-[rgba(255,255,255,0.02)]" />
            <div className="glass-card p-8 md:p-12 relative">
              <div className="flex items-center gap-4 mb-8">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center border"
                  style={{ borderColor: `${stage.color}40`, backgroundColor: `${stage.color}15` }}
                >
                  <Icon size={26} style={{ color: stage.color }} />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#64748B] block">{stage.subtitle}</span>
                </div>
              </div>

              <h3 className="text-3xl md:text-4xl font-bold font-['Space_Grotesk'] mb-6" style={{ color: stage.color }}>
                {stage.title}
              </h3>

              <p className="text-[#94A3B8] text-base leading-relaxed mb-8">
                {stage.description}
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#0a0a0a] rounded-xl p-4 border border-[rgba(255,255,255,0.04)]">
                  <div className="text-[#64748B] text-[10px] font-mono uppercase tracking-widest mb-1">{stage.stats.label}</div>
                  <div className="text-xl font-bold font-['Space_Grotesk']" style={{ color: stage.color }}>
                    {stage.stats.val}
                  </div>
                </div>
                <div className="bg-[#0a0a0a] rounded-xl p-4 border border-[rgba(255,255,255,0.04)]">
                  <div className="text-[#64748B] text-[10px] font-mono uppercase tracking-widest mb-1">{stage.stats.label2}</div>
                  <div className="text-xl font-bold font-['Space_Grotesk']" style={{ color: stage.color }}>
                    {stage.stats.val2}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          style={{ y: springY, opacity, scale }}
          className={`${isLeft ? 'lg:order-2' : 'lg:order-1'} text-center lg:text-${isLeft ? 'left' : 'right'}`}
        >
          <div className="text-[8rem] md:text-[12rem] font-black font-['Space_Grotesk'] leading-none tracking-tighter text-[rgba(255,255,255,0.03)] select-none">
            {String(index + 1).padStart(2, '0')}
          </div>
        </motion.div>
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px hidden lg:block">
        <div className="absolute top-0 left-0 right-0 h-[50%] bg-gradient-to-b from-transparent to-[rgba(139,92,246,0.3)]" />
        <div className="absolute bottom-0 left-0 right-0 h-[50%] bg-gradient-to-t from-transparent to-[rgba(139,92,246,0.3)]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-[#8B5CF6] bg-[#050505]" />
      </div>
    </div>
  );
}

export default function Story() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <div ref={containerRef} className="relative" id="story">
      <div className="sticky top-0 z-10 h-[2px] bg-[rgba(255,255,255,0.04)]">
        <motion.div className="h-full bg-[#8B5CF6]" style={{ width: progressWidth }} />
      </div>

      <div className="text-center py-24 px-6">
        <p className="section-subtitle">The Transformation</p>
        <h2 className="section-title text-white mb-4">
          From <span className="text-[#64748B]">Manual</span> to <span className="text-gradient-primary">Machine</span>
        </h2>
        <p className="section-description mx-auto">
          A real story of how one business evolved from pen and paper to AI-powered systems.
        </p>
      </div>

      {storyStages.map((stage, i) => (
        <StoryStage key={stage.title} stage={stage} index={i} />
      ))}

      <div className="text-center py-24 px-6">
        <div className="glass-card max-w-2xl mx-auto p-8 border border-[rgba(139,92,246,0.15)]">
          <p className="text-lg text-[#94A3B8] leading-relaxed mb-6">
            This is not just a story about technology. It is about transforming how businesses think, operate, and grow.
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#0284C7] flex items-center justify-center text-[#050505] font-bold text-sm">M</div>
            <span className="text-white font-semibold">Mithilesh Singh</span>
            <span className="text-[#64748B] text-sm">— Architect of the transformation</span>
          </div>
        </div>
      </div>
    </div>
  );
}
