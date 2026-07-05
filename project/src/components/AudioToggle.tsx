import { useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

export default function AudioToggle({
  enabled,
  onToggle,
}: {
  enabled: boolean;
  onToggle: () => void;
}) {
  const audioCtx = useRef<AudioContext | null>(null);

  const playSound = useCallback((type: 'hover' | 'click' | 'success') => {
    if (!enabled) return;
    if (!audioCtx.current) {
      audioCtx.current = new AudioContext();
    }
    const ctx = audioCtx.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const freqs = { hover: 800, click: 600, success: 1000 };
    osc.frequency.value = freqs[type];
    osc.type = 'sine';

    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.1);
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    let lastHover = 0;
    const onHover = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastHover < 100) return;
      const el = e.target as HTMLElement;
      if (el.closest('a, button, .cursor-hover, .cursor-button, .cursor-link')) {
        lastHover = now;
        playSound('hover');
      }
    };
    const onClick = () => playSound('click');
    document.addEventListener('mouseover', onHover, { passive: true });
    document.addEventListener('click', onClick, { passive: true });
    return () => {
      document.removeEventListener('mouseover', onHover);
      document.removeEventListener('click', onClick);
    };
  }, [enabled, playSound]);

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2.5, duration: 0.4 }}
      onClick={onToggle}
      className="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-full glass flex items-center justify-center shadow-md cursor-button text-[#71717A] hover:text-[#0A0A0A] transition-colors"
      aria-label="Toggle sound"
    >
      <AnimatePresence mode="wait">
        {enabled ? (
          <motion.div
            key="on"
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 90 }}
            transition={{ duration: 0.2 }}
          >
            <Volume2 size={16} className="text-[#4F46E5]" />
          </motion.div>
        ) : (
          <motion.div
            key="off"
            initial={{ scale: 0, rotate: 90 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: -90 }}
            transition={{ duration: 0.2 }}
          >
            <VolumeX size={16} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
