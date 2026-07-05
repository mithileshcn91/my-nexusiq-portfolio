import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Activity, Gauge, Code2, X } from 'lucide-react';

export default function DeveloperMode() {
  const [open, setOpen] = useState(false);
  const [fps, setFps] = useState(60);
  const [mem, setMem] = useState(0);
  const [section, setSection] = useState('hero');
  const frameCount = useRef(0);
  const lastTime = useRef(performance.now());

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        setOpen(o => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    const loop = () => {
      frameCount.current++;
      const now = performance.now();
      const delta = now - lastTime.current;
      if (delta >= 1000) {
        setFps(Math.round((frameCount.current * 1000) / delta));
        frameCount.current = 0;
        lastTime.current = now;
        const perfWithMemory = performance as Performance & { memory?: { usedJSHeapSize: number } };
        if (perfWithMemory.memory) {
          setMem(Math.round(perfWithMemory.memory.usedJSHeapSize / 1048576));
        }
      }
      requestAnimationFrame(loop);
    };
    const raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onScroll = () => {
      const ids = ['hero', 'about', 'projects', 'skills', 'experience', 'github', 'contact'];
      for (const id of ids) {
        const el = id === 'hero' ? document.querySelector('section') : document.getElementById(id);
        if (el) {
          const r = el.getBoundingClientRect();
          if (r.top <= 200 && r.bottom >= 200) {
            setSection(id);
            return;
          }
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-6 right-6 z-[300] w-72 glass rounded-xl overflow-hidden shadow-2xl"
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-black/5">
            <div className="flex items-center gap-2">
              <Cpu size={12} className="text-[#4F46E5]" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#0A0A0A]">Dev Mode</span>
            </div>
            <button onClick={() => setOpen(false)} className="text-[#71717A] hover:text-[#0A0A0A] cursor-button">
              <X size={14} />
            </button>
          </div>
          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Gauge size={12} className="text-[#71717A]" />
                <span className="font-mono text-[10px] text-[#71717A]">FPS</span>
              </div>
              <span className={`font-mono text-xs font-medium ${fps >= 55 ? 'text-[#10B981]' : fps >= 30 ? 'text-[#FEBC2E]' : 'text-[#EF4444]'}`}>
                {fps}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity size={12} className="text-[#71717A]" />
                <span className="font-mono text-[10px] text-[#71717A]">Memory</span>
              </div>
              <span className="font-mono text-xs text-[#0A0A0A]">{mem > 0 ? `${mem}MB` : 'N/A'}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Code2 size={12} className="text-[#71717A]" />
                <span className="font-mono text-[10px] text-[#71717A]">Section</span>
              </div>
              <span className="font-mono text-xs text-[#4F46E5]">#{section}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-[#71717A]">Version</span>
              <span className="font-mono text-xs text-[#0A0A0A]">v7.0.0</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-[#71717A]">Build</span>
              <span className="font-mono text-xs text-[#0A0A0A]">2024.07.01</span>
            </div>
          </div>
          <div className="px-4 py-2 border-t border-black/5">
            <span className="font-mono text-[9px] text-[#A1A1AA]">Ctrl+Shift+D to close</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
