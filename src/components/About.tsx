import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useIntersectionObserver } from '../hooks';
import { MapPin, Code2, Zap, LayoutDashboard, Database, Sparkles } from 'lucide-react';

const expertise = [
  { icon: Code2, label: 'Web Development', desc: 'Building modern, scalable web applications' },
  { icon: LayoutDashboard, label: 'Dashboard Design', desc: 'Data-driven visual analytics platforms' },
  { icon: Zap, label: 'Business Automation', desc: 'Streamlining repetitive workflows' },
  { icon: Database, label: 'ERP Systems', desc: 'End-to-end business management solutions' },
];

export default function About() {
  const { ref: titleRef, visible: titleVisible } = useIntersectionObserver(0.2);
  const { ref: expertiseRef, visible: expertiseVisible } = useIntersectionObserver(0.2);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section id="about" className="section-padding relative overflow-hidden" ref={containerRef}>
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(139,92,246,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.015) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(139,92,246,0.04),transparent_70%)]" />
      </motion.div>

      <div className="max-w-7xl mx-auto relative">
        <div ref={titleRef} className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={titleVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="section-subtitle">The Architect</p>
            <h2 className="section-title text-white mb-6">
              Building Systems, Not Just <span className="text-gradient-primary">Websites</span>
            </h2>
            <p className="section-description mx-auto">
              I do not just write code. I engineer business systems that transform how organizations operate, scale, and compete.
            </p>
          </motion.div>
        </div>

        <div className="flex items-center justify-center gap-2 mb-16 text-[#94A3B8] text-sm">
          <MapPin size={14} className="text-[#8B5CF6]" />
          <span>Varanasi, India</span>
          <span className="text-[#333] mx-2">|</span>
          <Sparkles size={14} className="text-[#8B5CF6]" />
          <span>Available for new projects</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={titleVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="glass-card p-8 md:p-10 relative border border-[rgba(139,92,246,0.08)]">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(139,92,246,0.3)] to-transparent" />
              <div className="space-y-6">
                <p className="text-[#94A3B8] text-base leading-relaxed">
                  <span className="text-white font-medium">My story is not about a typical student portfolio.</span> It is about a developer who lived inside a business, felt its pain points, and built software to solve them.
                </p>
                <p className="text-[#94A3B8] text-base leading-relaxed">
                  I started with paper ledgers in a textile business. Now I build enterprise systems that track millions in transactions, automate entire workflows, and give business owners superpowers.
                </p>
                <p className="text-[#94A3B8] text-base leading-relaxed">
                  Every product I create is born from real business need. Every dashboard is designed for a decision-maker. Every automation is built for an operator who deserves their time back.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-[rgba(255,255,255,0.06)]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#0284C7] flex items-center justify-center text-[#050505] font-bold text-sm">M</div>
                  <div>
                    <div className="text-white font-semibold text-sm">Mithilesh Singh</div>
                    <div className="text-[#64748B] text-xs font-mono">Business Automation Developer</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={titleVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="glass-card p-6 border border-[rgba(139,92,246,0.08)]">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#64748B] mb-3">Operating Philosophy</div>
              <div className="space-y-3">
                {[
                  'Understand the business before touching the code',
                  'Design for the user, not the portfolio',
                  'Automate everything that can be automated',
                  'Build systems that outlive the builder',
                  'Measure impact, not lines of code',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[rgba(139,92,246,0.1)] flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-[#8B5CF6] text-xs font-bold">{i + 1}</span>
                    </div>
                    <span className="text-[#94A3B8] text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <div ref={expertiseRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {expertise.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              animate={expertiseVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="skill-card text-center group"
            >
              <div className="w-12 h-12 rounded-xl bg-[rgba(139,92,246,0.1)] border border-[rgba(139,92,246,0.2)] flex items-center justify-center mx-auto mb-4 transition-all group-hover:bg-[rgba(139,92,246,0.2)] group-hover:border-[rgba(139,92,246,0.4)]">
                <item.icon size={22} className="text-[#8B5CF6]" />
              </div>
              <h3 className="text-white font-semibold mb-2">{item.label}</h3>
              <p className="text-[#94A3B8] text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
