import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useIntersectionObserver, useCounter } from '../hooks';
import { ChevronDown, Activity, TrendingUp, Users, Database } from 'lucide-react';

const stats = [
  { label: 'Digital Products', value: 20, icon: Activity, unit: '+' },
  { label: 'Web Experiences', value: 15, icon: TrendingUp, unit: '+' },
  { label: 'Analytics Systems', value: 12, icon: Users, unit: '+' },
  { label: 'NexusIQ Modules', value: 8, icon: Database, unit: '' },
];

function StatCounter({ label, value, icon: Icon, unit }: { label: string; value: number; icon: typeof Activity; unit: string }) {
  const { ref, visible } = useIntersectionObserver(0.3);
  const count = useCounter(value, visible, 2000);

  return (
    <div ref={ref} className="text-center">
      <div className="flex items-center justify-center gap-2 mb-2">
        <Icon size={14} className="text-[#8B5CF6] opacity-60" />
        <span className="text-[10px] text-[#64748B] font-mono uppercase tracking-widest">{label}</span>
      </div>
      <div className="stat-number">{count}{unit}</div>
    </div>
  );
}

function DataFlowLine({ delay }: { delay: number }) {
  return (
    <div className="absolute overflow-hidden" style={{ width: '1px', height: '100px', opacity: 0.3 }}>
      <motion.div
        className="w-full h-4 bg-[#8B5CF6]"
        animate={{ y: [-100, 100] }}
        transition={{ duration: 2, repeat: Infinity, delay, ease: 'linear' }}
      />
    </div>
  );
}

function FloatingWidget({ top, left, delay }: { top: string; left: string; delay: number }) {
  return (
    <motion.div
      className="absolute glass-card p-3 md:p-4 min-w-[140px] md:min-w-[180px]"
      style={{ top, left }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex items-center gap-2 mb-2">
        <div className="w-2 h-2 rounded-full bg-[#8B5CF6] animate-pulse" />
        <span className="text-[10px] text-[#64748B] font-mono uppercase">Live System</span>
      </div>
      <div className="h-8 bg-[#111827] rounded overflow-hidden relative mb-2">
        <motion.div
          className="h-full bg-[rgba(139,92,246,0.2)]"
          animate={{ width: ['20%', '70%', '45%', '80%'] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
      <div className="flex justify-between items-end">
        <span className="text-xs font-mono text-[#8B5CF6]">94.2%</span>
        <span className="text-[9px] text-[#475569] font-mono">UPTIME</span>
      </div>
    </motion.div>
  );
}

function StatusTerminal() {
  const [lines, setLines] = useState<string[]>([]);
  const allLines = [
    '> system.init() --nexusiq.core',
    '> connected to analytics_db...',
    '> loading dashboard_modules...',
    '> interface.render() --complete',
    '> Modules: payments, analytics, insights',
    '> AI assistant ready.',
  ];

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < allLines.length) {
        setLines(prev => [...prev, allLines[i]]);
        i++;
      }
    }, 600);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="glass-card p-4 font-mono text-[11px] text-[#94A3B8] max-w-[280px] overflow-hidden">
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-[rgba(255,255,255,0.06)]">
        <div className="w-2 h-2 rounded-full bg-[#8B5CF6] animate-pulse" />
        <span className="text-[#8B5CF6] text-[10px] uppercase tracking-widest">Dev Console</span>
      </div>
      <div className="space-y-1 h-[100px] overflow-hidden">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <span className="text-[#8B5CF6]">$</span> {line}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [cursorGlow, setCursorGlow] = useState({ x: '50%', y: '50%' });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0;
    const particles: { x: number; y: number; vx: number; vy: number; size: number }[] = [];
    const particleCount = 50;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        size: Math.random() * 2 + 0.5,
      });
    }

    const handleMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      setCursorGlow({ x: `${e.clientX}px`, y: `${e.clientY}px` });
    };
    window.addEventListener('mousemove', handleMouse);

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, w, h);
      const mouse = mouseRef.current;

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        const mx = mouse.x - p.x;
        const my = mouse.y - p.y;
        const mDist = Math.sqrt(mx * mx + my * my);
        if (mDist < 200) {
          p.x -= mx * 0.001;
          p.y -= my * 0.001;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        const alpha = 0.1 + Math.max(0, (200 - mDist) / 200) * 0.3;
        ctx.fillStyle = `rgba(139, 92, 246, ${alpha})`;
        ctx.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 180) {
            const mx = (mouse.x - particles[i].x) ** 2 + (mouse.y - particles[i].y) ** 2;
            const brightness = mx < 30000 ? 0.5 : 0.08;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${brightness * (1 - dist / 180)})`;
            ctx.lineWidth = 0.4;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouse);
    };
  }, []);

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ cursor: 'none' }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(139,92,246,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.02) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }} />
      </div>

      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${cursorGlow.x} ${cursorGlow.y}, rgba(139, 92, 246, 0.06), transparent 40%)`,
        }}
      />

      <div className="aurora-bg" />

      <div className="absolute top-24 left-[8%] hidden lg:block">
        <FloatingWidget top="0" left="0" delay={1.2} />
      </div>
      <div className="absolute top-40 right-[5%] hidden lg:block">
        <motion.div
          className="glass-card p-4 min-w-[180px]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-[#8B5CF6] animate-pulse" />
            <span className="text-[10px] text-[#64748B] font-mono uppercase">NexusIQ</span>
          </div>
          <div className="space-y-2">
            {[
              { label: 'Payments', val: 847, max: 1000 },
              { label: 'Orders', val: 562, max: 800 },
              { label: 'Users', val: 234, max: 500 },
            ].map((bar) => (
              <div key={bar.label}>
                <div className="flex justify-between text-[10px] mb-1">
                  <span className="text-[#94A3B8] font-mono">{bar.label}</span>
                  <span className="text-[#8B5CF6] font-mono">{bar.val}</span>
                </div>
                <div className="h-1 bg-[#111827] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-[rgba(139,92,246,0.6)]"
                    animate={{ width: [`0%`, `${(bar.val / bar.max) * 100}%`] }}
                    transition={{ duration: 2, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
      <div className="absolute bottom-32 left-[5%] hidden lg:block">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
        >
          <StatusTerminal />
        </motion.div>
      </div>

      <div className="absolute inset-0 pointer-events-none hidden md:block">
        {[...Array(6)].map((_, i) => (
          <DataFlowLine key={i} delay={i * 0.3} />
        ))}
        <div className="absolute top-[20%] left-[30%]" style={{ transform: 'rotate(15deg)' }}>
          <DataFlowLine delay={0.5} />
        </div>
        <div className="absolute top-[60%] right-[25%]" style={{ transform: 'rotate(-20deg)' }}>
          <DataFlowLine delay={1.2} />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-[rgba(139,92,246,0.3)] mb-10">
            <span className="w-2 h-2 rounded-full bg-[#8B5CF6] animate-pulse" />
            <span className="text-[#8B5CF6] text-xs font-mono uppercase tracking-widest">Frontend Engineer • Digital Product Builder</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-7xl md:text-[8rem] lg:text-[10rem] font-black font-['Space_Grotesk'] tracking-tighter leading-[0.85] mb-4"
        >
          <span className="text-white block">Mithilesh</span>
          <span className="text-gradient-primary block">Singh</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="text-xl md:text-2xl font-semibold text-[#94A3B8] font-['Space_Grotesk'] mb-8"
        >
          Building Modern Web Experiences & Analytics Platforms
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap justify-center gap-3 mb-8"
        >
          {['Frontend Engineer', 'Analytics Systems Developer', 'Creator of NexusIQ'].map((title) => (
            <span
              key={title}
              className="text-sm md:text-base text-[#94A3B8] font-medium tracking-tight"
            >
              {title}
            </span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="w-16 h-px bg-[rgba(139,92,246,0.4)] mx-auto mb-8"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-xl text-[#94A3B8] max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Creating digital products that combine design, technology and user experience.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap justify-center gap-4 mb-20"
        >
          <a href="#projects" className="btn-primary inline-flex items-center gap-2">
            <span>View Projects</span>
            <span className="text-[#0A0F1C] font-mono text-xs">↳</span>
          </a>
          <a href="#story" className="btn-secondary">Explore Journey</a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card max-w-4xl mx-auto p-6 md:p-8 grid grid-cols-2 md:grid-cols-4 gap-6 border border-[rgba(139,92,246,0.1)]"
        >
          {stats.map((stat) => (
            <StatCounter key={stat.label} label={stat.label} value={stat.value} icon={stat.icon} unit={stat.unit} />
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#story"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#64748B] hover:text-[#8B5CF6] transition-colors"
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={24} />
        </motion.div>
      </motion.a>
    </section>
  );
}
