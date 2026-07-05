import { useEffect, useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';

const bootSequence = [
  { text: 'Initializing developer workspace', delay: 0 },
  { text: 'Loading projects', delay: 350 },
  { text: 'Connecting github', delay: 600 },
  { text: 'Preparing experience', delay: 850 },
  { text: 'Optimizing motion engine', delay: 1100 },
  { text: 'Ready', delay: 1400 },
];

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);
  const completeRef = useRef(onComplete);

  useEffect(() => {
    completeRef.current = onComplete;
  }, [onComplete]);

  const finish = useCallback(() => {
    completeRef.current();
  }, []);

  useEffect(() => {
    const timers = bootSequence.map((s, i) =>
      setTimeout(() => {
        setStep(i + 1);
        setProgress(Math.round(((i + 1) / bootSequence.length) * 100));
      }, s.delay)
    );
    const doneTimer = setTimeout(() => setDone(true), 1600);
    const finishTimer = setTimeout(() => finish(), 2400);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(doneTimer);
      clearTimeout(finishTimer);
    };
  }, [finish]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-[#FAFAFA] flex items-center justify-center overflow-hidden"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="relative z-10 w-full max-w-md px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2 h-2 rounded-full bg-[#4F46E5] pulse-dot" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#71717A]">
              mithilesh.dev
            </span>
          </div>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#0A0A0A]">
            Mithilesh Singh
          </h1>
          <p className="font-mono text-xs text-[#71717A] mt-2">
            Frontend Engineer · Digital Product Builder
          </p>
        </motion.div>

        <div className="space-y-2 font-mono text-xs">
          {bootSequence.map((s, i) => (
            <motion.div
              key={s.text}
              initial={{ opacity: 0, x: -8 }}
              animate={step > i ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-3"
            >
              <span className="text-[#A1A1AA]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className={step > i ? 'text-[#3F3F46]' : 'text-[#A1A1AA]'}>
                {s.text}
              </span>
              {step > i && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="ml-auto text-[#4F46E5]"
                >
                  ok
                </motion.span>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: done ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          className="mt-8 pt-6 border-t border-black/5 flex items-center gap-2"
        >
          <span className="font-mono text-xs text-[#71717A]">$</span>
          <span className="font-mono text-xs text-[#0A0A0A]">ready</span>
          <span className="w-2 h-3.5 bg-[#4F46E5] blink" />
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-48 max-w-[80%]">
        <div className="h-px bg-black/5 mb-2 relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 h-full bg-[#4F46E5]"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
        <div className="flex justify-between font-mono text-[10px] text-[#A1A1AA]">
          <span>BOOT</span>
          <span>{progress}%</span>
        </div>
      </div>
    </motion.div>
  );
}
