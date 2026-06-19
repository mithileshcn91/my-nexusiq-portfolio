import { useEffect, useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const acts = [
  { text: 'Not every developer starts with code.', duration: 2000 },
  { text: 'Some start with curiosity.', duration: 1800 },
  { text: 'Curiosity becomes learning.', duration: 1600 },
  { text: 'Learning becomes creation.', duration: 1600 },
];

const morphSequence = ['Curiosity', 'Learning', 'Creation', 'Code', 'Design', 'Experience', 'Product'];

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState(0);
  const [actIndex, setActIndex] = useState(0);
  const [showMorph, setShowMorph] = useState(false);
  const [morphWord, setMorphWord] = useState(0);
  const [showNexusIQ, setShowNexusIQ] = useState(false);
  const [nexusIQPhase, setNexusIQPhase] = useState(0);
  const [showPersonal, setShowPersonal] = useState(false);
  const [personalPhase, setPersonalPhase] = useState(0);
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<{ x: number; y: number; vx: number; vy: number; size: number; color: string }[]>([]);
  const animRef = useRef(0);
  const completeRef = useRef(onComplete);

  useEffect(() => {
    completeRef.current = onComplete;
  }, [onComplete]);

  const finish = useCallback(() => {
    completeRef.current();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    for (let i = 0; i < 40; i++) {
      particlesRef.current.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        color: Math.random() > 0.5 ? 'rgba(139, 92, 246, 0.25)' : 'rgba(59, 130, 246, 0.2)',
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });

      animRef.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  useEffect(() => {
    let frame: number;
    let start: number;
    const totalDur = 8500;

    const anim = (ts: number) => {
      if (!start) start = ts;
      const elapsed = ts - start;
      const val = Math.min(elapsed / totalDur, 1);
      const eased = 1 - Math.pow(1 - val, 3);
      setProgress(Math.floor(eased * 100));
      if (val < 1) {
        frame = requestAnimationFrame(anim);
      }
    };
    requestAnimationFrame(anim);

    const timers: number[] = [];

    timers.push(setTimeout(() => setPhase(1), 300));

    acts.forEach((_, i) => {
      timers.push(setTimeout(() => setActIndex(i), 400 + i * 1200));
    });

    timers.push(setTimeout(() => {
      setPhase(2);
      setShowMorph(true);
    }, 5100));

    timers.push(setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        if (i < morphSequence.length) {
          setMorphWord(i);
          i++;
        } else {
          clearInterval(interval);
        }
      }, 220);
      timers.push(interval as unknown as number);
    }, 5200));

    timers.push(setTimeout(() => {
      setShowMorph(false);
      setShowNexusIQ(true);
      setPhase(3);
    }, 6800));

    timers.push(setTimeout(() => setNexusIQPhase(1), 7100));
    timers.push(setTimeout(() => setNexusIQPhase(2), 7400));
    timers.push(setTimeout(() => setNexusIQPhase(3), 7700));

    timers.push(setTimeout(() => {
      setShowNexusIQ(false);
      setShowPersonal(true);
      setPhase(4);
    }, 8000));

    timers.push(setTimeout(() => setPersonalPhase(1), 8200));
    timers.push(setTimeout(() => setPersonalPhase(2), 8500));

    timers.push(setTimeout(() => finish(), 9500));

    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(t => clearTimeout(t));
    };
  }, [finish]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-[#0F172A] flex items-center justify-center overflow-hidden"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

      <div className="absolute inset-0 pointer-events-none">
        <div className="mesh-gradient" />
        <div className="noise-overlay" />
      </div>

      <AnimatePresence mode="wait">
        {phase === 1 && actIndex < acts.length && !showMorph && (
          <motion.div
            key={`act-${actIndex}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 text-center px-6"
          >
            <p className="text-2xl md:text-4xl text-[#94A3B8] font-light tracking-wide leading-relaxed max-w-2xl">
              {acts[actIndex].text}
            </p>
          </motion.div>
        )}

        {showMorph && (
          <motion.div
            key="morph"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 z-20 flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(139,92,246,0.15),transparent_70%)]" />
            <motion.p
              key={morphWord}
              initial={{ opacity: 0, scale: 0.9, filter: 'blur(8px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 1.1, filter: 'blur(4px)' }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="text-5xl md:text-7xl lg:text-[8rem] font-black font-['Space_Grotesk'] text-gradient-primary relative z-10"
            >
              {morphSequence[morphWord]}
            </motion.p>
          </motion.div>
        )}

        {showNexusIQ && (
          <motion.div
            key="nexusiq"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#0F172A]"
          >
            <div className="absolute inset-0">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(139,92,246,0.25),transparent_60%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_70%,rgba(59,130,246,0.15),transparent_50%)]" />
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative z-10 text-center"
            >
              <motion.h1
                className="text-6xl md:text-8xl lg:text-[10rem] font-black font-['Space_Grotesk'] tracking-tighter text-gradient-primary"
              >
                NEXUSIQ
              </motion.h1>

              {nexusIQPhase >= 1 && (
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-xl md:text-2xl text-[#94A3B8] font-['Space_Grotesk'] mt-6"
                >
                  Where Data Becomes Decisions
                </motion.p>
              )}

              {nexusIQPhase >= 2 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="flex gap-3 justify-center mt-8"
                >
                  {['Analytics', 'Intelligence', 'Automation'].map((tag, i) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="text-xs text-[#8B5CF6] bg-[rgba(139,92,246,0.1)] px-3 py-1 rounded-full border border-[rgba(139,92,246,0.3)]"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </motion.div>
              )}

              {nexusIQPhase >= 3 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className="flex justify-center gap-2 mt-6"
                >
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-1.5 h-1.5 bg-[#8B5CF6] rounded-full"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                    />
                  ))}
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}

        {showPersonal && (
          <motion.div
            key="personal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-[#0F172A]"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(139,92,246,0.1),transparent_70%)]" />

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 text-center"
            >
              <motion.h1
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="text-5xl md:text-7xl lg:text-9xl font-black font-['Space_Grotesk'] tracking-tighter"
              >
                <span className="text-white block">Mithilesh</span>
                <span className="text-gradient-primary block">Singh</span>
              </motion.h1>

              {personalPhase >= 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="mt-8 space-y-2"
                >
                  <p className="text-lg md:text-xl text-[#94A3B8] font-['Space_Grotesk']">Frontend Engineer</p>
                  <p className="text-base text-[#64748B]">Digital Product Builder</p>
                </motion.div>
              )}

              {personalPhase >= 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="mt-6"
                >
                  <span className="text-sm text-[#8B5CF6] bg-[rgba(139,92,246,0.1)] px-4 py-2 rounded-full border border-[rgba(139,92,246,0.3)]">
                    Creator of NexusIQ
                  </span>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 w-48 max-w-[80%]">
        <div className="h-px bg-[rgba(255,255,255,0.06)] mb-2 relative overflow-hidden rounded-full">
          <motion.div
            className="absolute top-0 left-0 h-full bg-[#8B5CF6]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[10px] text-[#64748B] font-mono uppercase">Loading</span>
          <span className="text-[10px] text-[#8B5CF6] font-mono font-bold">{progress}%</span>
        </div>
      </div>
    </motion.div>
  );
}
