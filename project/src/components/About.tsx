import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../hooks';
import { MapPin, Code2, LayoutDashboard, Zap, Database } from 'lucide-react';

const expertise = [
  { icon: Code2, label: 'Web Development', desc: 'Modern, scalable web applications' },
  { icon: LayoutDashboard, label: 'Dashboard Design', desc: 'Data-driven visual analytics platforms' },
  { icon: Zap, label: 'Business Automation', desc: 'Streamlining repetitive workflows' },
  { icon: Database, label: 'ERP Systems', desc: 'End-to-end business management solutions' },
];

const principles = [
  'Understand the business before touching the code',
  'Design for the user, not the portfolio',
  'Automate everything that can be automated',
  'Build systems that outlive the builder',
  'Measure impact, not lines of code',
];

export default function About() {
  const { ref, visible } = useIntersectionObserver(0.2);

  return (
    <section id="about" className="relative py-32 md:py-40">
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 10 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-label mb-6"
        >
          <span className="text-[#A1A1AA]">02</span>
          <span className="mx-2 text-[#D4D4D8]">/</span>
          <span>About</span>
        </motion.div>
        <h2 className="section-title mb-6">
          <span className="text-gradient">Building systems,</span>
          <br />
          <span className="text-[#A1A1AA]">not just websites.</span>
        </h2>
        <p className="max-w-xl text-[#3F3F46] leading-relaxed mb-12">
          I do not just write code. I engineer business systems that transform how organizations operate, scale, and compete.
        </p>

        <div className="flex flex-wrap items-center gap-4 mb-16 font-mono text-xs text-[#71717A]">
          <div className="flex items-center gap-2">
            <MapPin size={12} className="text-[#4F46E5]" />
            <span>Varanasi, India</span>
          </div>
          <span className="text-[#D4D4D8]">|</span>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] pulse-dot" />
            <span>Available for new projects</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="lg:col-span-2 card p-6 md:p-8"
          >
            <div className="absolute top-0 left-0 right-0 h-px gradient-line opacity-50" />
            <div className="space-y-5">
              <p className="text-[#3F3F46] leading-relaxed">
                <span className="text-[#0A0A0A] font-medium">My story is not about a typical student portfolio.</span> It is about a developer who lived inside a business, felt its pain points, and built software to solve them.
              </p>
              <p className="text-[#3F3F46] leading-relaxed">
                I started with paper ledgers in a textile business. Now I build enterprise systems that track millions in transactions, automate entire workflows, and give business owners superpowers.
              </p>
              <p className="text-[#3F3F46] leading-relaxed">
                Every product I create is born from real business need. Every dashboard is designed for a decision-maker. Every automation is built for an operator who deserves their time back.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-black/5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-black/10 bg-[#F4F4F5] flex items-center justify-center text-[#0A0A0A] font-bold text-sm font-display">M</div>
              <div>
                <div className="text-[#0A0A0A] font-medium text-sm">Mithilesh Singh</div>
                <div className="font-mono text-[10px] text-[#71717A] mt-0.5">Frontend Engineer · Product Builder</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="card p-6"
          >
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#71717A] mb-4">Operating Philosophy</div>
            <div className="space-y-3">
              {principles.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="font-mono text-[10px] text-[#A1A1AA] tabular-nums mt-0.5">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-sm text-[#3F3F46] leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {expertise.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.08, duration: 0.5 }}
              className="card card-hover p-5 cursor-hover group"
            >
              <div className="w-10 h-10 rounded-lg border border-black/10 bg-[#F4F4F5] flex items-center justify-center mb-4 transition-all group-hover:border-[#4F46E5]/20 group-hover:bg-[#4F46E5]/8">
                <item.icon size={18} className="text-[#71717A] group-hover:text-[#4F46E5] transition-colors" />
              </div>
              <h3 className="text-sm font-medium text-[#0A0A0A] mb-1">{item.label}</h3>
              <p className="text-xs text-[#71717A] leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
