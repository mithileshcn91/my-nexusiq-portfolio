import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';
import { useIntersectionObserver } from '../hooks';
import { Globe, Monitor, Smartphone, Zap, Layers, Palette, Code2, Sparkles, ArrowRight, ExternalLink } from 'lucide-react';

const capabilities = [
  { icon: Globe, title: 'Responsive Websites', desc: 'Pixel-perfect across every device' },
  { icon: Monitor, title: 'Web Applications', desc: 'Interactive, scalable frontends' },
  { icon: Palette, title: 'Modern UI/UX Design', desc: 'Premium visual experiences' },
  { icon: Smartphone, title: 'Mobile-First Products', desc: 'Built for how people browse today' },
  { icon: Layers, title: 'Dashboard Interfaces', desc: 'Data-driven visual systems' },
  { icon: Zap, title: 'Performance Optimized', desc: 'Lightning-fast load times' },
];

const techStack = [
  { name: 'React', level: 'Expert' },
  { name: 'TypeScript', level: 'Advanced' },
  { name: 'JavaScript', level: 'Expert' },
  { name: 'HTML5', level: 'Expert' },
  { name: 'CSS3', level: 'Expert' },
  { name: 'Tailwind CSS', level: 'Expert' },
];

function BrowserMockup({ title, url, children }: { title: string; url: string; children: React.ReactNode }) {
  return (
    <div className="glass-card overflow-hidden border border-[rgba(139,92,246,0.1)] rounded-xl">
      <div className="bg-[#151515] px-4 py-3 flex items-center gap-3 border-b border-[rgba(255,255,255,0.06)]">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex-1 text-center">
          <div className="inline-flex items-center gap-2 bg-[#1a1a1a] px-3 py-1 rounded-md text-[10px] text-[#94A3B8] font-mono">
            <span className="text-[#8B5CF6]">🔒</span>
            <span>{url}</span>
          </div>
        </div>
      </div>
      <div className="p-4">{children}</div>
      <div className="bg-[#0a0a0a] px-4 py-2 border-t border-[rgba(255,255,255,0.06)] flex items-center justify-between">
        <span className="text-[9px] text-[#64748B] font-mono">{title}</span>
        <span className="text-[9px] text-[#8B5CF6] font-mono cursor-pointer flex items-center gap-1 group">
          View
          <ExternalLink size={10} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </span>
      </div>
    </div>
  );
}

function CodeBlock() {
  return (
    <div className="glass-card p-4 border border-[rgba(139,92,246,0.08)] font-mono text-[11px] text-[#94A3B8]">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-[10px] text-[#8B5CF6] uppercase tracking-widest">App.tsx</span>
        <span className="text-[8px] text-[#444] bg-[#1a1a1a] px-2 py-0.5 rounded">TypeScript React</span>
      </div>
      <div className="space-y-1">
        <p><span className="text-[#8B5CF6]">import</span> <span className="text-[#ccc]">React</span> <span className="text-[#8B5CF6]">from</span> <span className="text-[#8ac76a]">'react'</span>;</p>
        <p className="text-[#94A3B8]">// Modern React with TypeScript</p>
        <p><span className="text-[#8B5CF6]">export default function</span> <span className="text-[#6366F1]">App</span>()</p>
        <p className="pl-4"><span className="text-[#8B5CF6]">return</span> <span className="text-[#ccc]">(</span></p>
        <p className="pl-8 text-[#94A3B8]">&lt;<span className="text-[#6366F1]">PremiumExperience</span> /&gt;</p>
        <p className="pl-4"><span className="text-[#ccc]">)</span>;</p>
      </div>
    </div>
  );
}

export default function DigitalProducts() {
  const { ref: titleRef, visible: titleVisible } = useIntersectionObserver(0.2);
  const { ref: techRef, visible: techVisible } = useIntersectionObserver(0.2);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const springY = useSpring(y, { stiffness: 100, damping: 30 });

  return (
    <section className="section-padding relative overflow-hidden" ref={containerRef}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(139,92,246,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.015) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(139,92,246,0.04),transparent_60%)]" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <div ref={titleRef} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={titleVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="section-subtitle">Digital Products</p>
            <h2 className="section-title text-white mb-6">
              Modern Web <span className="text-gradient-primary">Experiences</span>
            </h2>
            <p className="section-description mx-auto">
              Building modern websites, web applications and digital products that combine design, technology and user experience.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div
            style={{ y: springY }}
            className="space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={techVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <BrowserMockup title="Portfolio Experience" url="mithilesh.dev">
                <div className="aspect-video bg-gradient-to-br from-[#151515] to-[#0a0a0a] rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-lg font-bold text-white font-['Space_Grotesk'] mb-1">Premium Experience</div>
                    <div className="text-xs text-[#64748B] font-mono">React + TypeScript</div>
                  </div>
                </div>
              </BrowserMockup>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={techVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <CodeBlock />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={techVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-2 gap-3"
            >
              {techStack.map((tech, i) => (
                <div
                  key={tech.name}
                  className="bg-[#0a0a0a] rounded-xl p-3 border border-[rgba(255,255,255,0.04)] flex items-center justify-between"
                >
                  <span className="text-xs font-mono text-white">{tech.name}</span>
                  <span className="text-[9px] font-mono text-[#8B5CF6] bg-[rgba(139,92,246,0.1)] px-2 py-0.5 rounded">{tech.level}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={techVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <div className="text-[10px] font-mono uppercase tracking-widest text-[#64748B] mb-4">What I Build</div>
              <p className="text-[#94A3B8] text-base leading-relaxed mb-6">
                Every website is built with performance, accessibility, and user experience at its core. Mobile-first approach, modern tech stack, and premium aesthetics.
              </p>
              <a href="#projects" className="btn-secondary inline-flex items-center gap-2">
                <span>View Projects</span>
                <ArrowRight size={14} />
              </a>
            </motion.div>

            <motion.div
              ref={techRef}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {capabilities.map((cap, i) => (
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={techVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="skill-card group p-4"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-[rgba(139,92,246,0.1)] flex items-center justify-center">
                      <cap.icon size={16} className="text-[#8B5CF6]" />
                    </div>
                    <h4 className="text-sm font-semibold text-white group-hover:text-[#8B5CF6] transition-colors">{cap.title}</h4>
                  </div>
                  <p className="text-xs text-[#94A3B8] pl-11">{cap.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
