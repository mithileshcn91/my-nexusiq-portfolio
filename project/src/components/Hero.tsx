import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { useIntersectionObserver, useCounter } from '../hooks';
import { ArrowDown, Github, Sparkles, Terminal, Cpu, Zap } from 'lucide-react';

const stats = [
  { label: 'Products', value: 20, suffix: '+' },
  { label: 'Years', value: 4, suffix: '' },
  { label: 'Stack', value: 12, suffix: '+' },
  { label: 'Commits', value: 2400, suffix: '+' },
];

const codeLines = [
  { text: 'const developer = {', indent: 0 },
  { text: 'name: "Mithilesh Singh",', indent: 1 },
  { text: 'role: "Frontend Engineer",', indent: 1 },
  { text: 'focus: ["UX", "Motion", "Systems"],', indent: 1 },
  { text: 'available: true,', indent: 1 },
  { text: '};', indent: 0 },
];

function StatCounter({ label, value, suffix }: { label: string; value: number; suffix: string }) {
  const { ref, visible } = useIntersectionObserver(0.3);
  const count = useCounter(value, visible, 2000);
  return (
    <div ref={ref} className="flex flex-col gap-1">
      <span className="font-display text-3xl md:text-4xl font-semibold text-[#0A0A0A] tabular-nums">
        {count}{suffix}
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#71717A]">
        {label}
      </span>
    </div>
  );
}

function CodeSnippet() {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleLines(codeLines.length);
      return;
    }
    const timer = setInterval(() => {
      setVisibleLines(prev => {
        if (prev >= codeLines.length) {
          clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 200);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="card p-5 font-mono text-xs leading-relaxed">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-black/5">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </div>
        <span className="text-[10px] text-[#A1A1AA] ml-2">developer.ts</span>
      </div>
      <div className="space-y-1">
        {codeLines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={visibleLines > i ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.3 }}
            style={{ paddingLeft: `${line.indent * 20}px` }}
          >
            <span className="text-[#71717A]">{line.text}</span>
          </motion.div>
        ))}
        <div className="flex items-center gap-1 pt-1">
          <span className="text-[#4F46E5]">$</span>
          <span className="w-2 h-3.5 bg-[#4F46E5] blink" />
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [time, setTime] = useState('');

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 50, damping: 20 });
  const springY = useSpring(my, { stiffness: 50, damping: 20 });
  const panelX = useSpring(mx, { stiffness: 30, damping: 25 });
  const panelY = useSpring(my, { stiffness: 30, damping: 25 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const update = () => {
      const d = new Date();
      const h = String(d.getHours()).padStart(2, '0');
      const m = String(d.getMinutes()).padStart(2, '0');
      const s = String(d.getSeconds()).padStart(2, '0');
      setTime(`${h}:${m}:${s}`);
    };
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    let lastTime = 0;
    const handleMouse = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastTime < 16) return;
      lastTime = now;
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      raf = requestAnimationFrame(() => {
        mx.set(x);
        my.set(y);
      });
    };
    window.addEventListener('mousemove', handleMouse, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouse);
      cancelAnimationFrame(raf);
    };
  }, [mx, my]);

  const titleX = useTransform(springX, v => v * 8);
  const titleY = useTransform(springY, v => v * 8);
  const titleX2 = useTransform(springX, v => v * -8);
  const titleY2 = useTransform(springY, v => v * -8);
  const sidePanelX = useTransform(panelX, v => v * -15);
  const sidePanelY = useTransform(panelY, v => v * -15);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-32 pb-24"
      >
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex flex-wrap items-center gap-4 mb-8 font-mono text-[10px] uppercase tracking-[0.2em] text-[#71717A]"
            >
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] pulse-dot" />
                <span>online</span>
              </div>
              <span className="text-[#D4D4D8]">/</span>
              <span>varanasi · in</span>
              <span className="text-[#D4D4D8]">/</span>
              <span className="tabular-nums">{time}</span>
              <span className="text-[#D4D4D8]">/</span>
              <span>v7.0</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="section-label mb-6"
            >
              <span className="text-[#A1A1AA]">01</span>
              <span className="mx-2 text-[#D4D4D8]">/</span>
              <span>Introduction</span>
            </motion.div>

            <h1 className="font-display font-semibold tracking-tighter leading-[0.9] text-[clamp(3rem,10vw,9rem)]">
              <motion.span
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                style={{ x: titleX, y: titleY }}
                className="block text-[#0A0A0A]"
              >
                Mithilesh
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                style={{ x: titleX2, y: titleY2 }}
                className="block text-accent-gradient"
              >
                Singh
              </motion.span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="mt-10 max-w-2xl"
            >
              <p className="text-lg md:text-xl text-[#3F3F46] leading-relaxed font-light">
                Frontend engineer and digital product builder crafting modern web
                experiences and analytics platforms. Creator of{' '}
                <span className="text-[#0A0A0A] font-medium">NexusIQ</span>.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <a href="#projects" className="btn btn-primary cursor-button">
                <span>View Projects</span>
                <ArrowDown size={14} />
              </a>
              <a href="#github" className="btn btn-ghost cursor-button">
                <Github size={14} />
                <span>GitHub</span>
              </a>
              <a href="#contact" className="btn btn-ghost cursor-button">
                <span>Get in touch</span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
              className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl"
            >
              {stats.map(s => (
                <StatCounter key={s.label} label={s.label} value={s.value} suffix={s.suffix} />
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.6 }}
              className="mt-16 flex items-center gap-2 font-mono text-[11px] text-[#71717A]"
            >
              <Sparkles size={12} className="text-[#4F46E5]" />
              <span>Press</span>
              <kbd className="px-1.5 py-0.5 rounded border border-black/10 bg-[#F4F4F5] text-[#3F3F46]">⌘</kbd>
              <kbd className="px-1.5 py-0.5 rounded border border-black/10 bg-[#F4F4F5] text-[#3F3F46]">K</kbd>
              <span>for command palette</span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ x: sidePanelX, y: sidePanelY }}
            className="lg:col-span-5 hidden lg:block"
          >
            <div className="space-y-4">
              <CodeSnippet />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="card p-5"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-[#4F46E5]/8 border border-[#4F46E5]/15 flex items-center justify-center">
                    <Terminal size={14} className="text-[#4F46E5]" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-[#0A0A0A]">Current Project</div>
                    <div className="font-mono text-[10px] text-[#71717A]">active development</div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm text-[#3F3F46]">NexusIQ</span>
                  <span className="font-mono text-[10px] text-[#10B981] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] pulse-dot" />
                    building
                  </span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.6 }}
                className="grid grid-cols-2 gap-4"
              >
                <div className="card p-4">
                  <Cpu size={16} className="text-[#4F46E5] mb-3" />
                  <div className="font-mono text-[10px] text-[#71717A] uppercase tracking-widest mb-1">Stack</div>
                  <div className="text-sm text-[#0A0A0A] font-medium">React · TS · Vite</div>
                </div>
                <div className="card p-4">
                  <Zap size={16} className="text-[#4F46E5] mb-3" />
                  <div className="font-mono text-[10px] text-[#71717A] uppercase tracking-widest mb-1">Status</div>
                  <div className="text-sm text-[#0A0A0A] font-medium">Available</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-[#71717A] hover:text-[#0A0A0A] transition-colors cursor-link"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <motion.div
          animate={window.matchMedia('(prefers-reduced-motion: reduce)').matches ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </motion.a>
    </section>
  );
}
