import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const konamiCode = [
  'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
  'b', 'a',
];

const quotes = [
  'Code is poetry. — Mithilesh',
  'First, solve the problem. Then, write the code. — John Johnson',
  'Simplicity is the soul of efficiency. — Austin Freeman',
  'The best error message is the one that never shows up. — Thomas Fuchs',
  'Make it work, make it right, make it fast. — Kent Beck',
];

const asciiArt = `
  __  __ _   _ _   _ ____  _____ ____
 |  \\/  | | | | | | / ___|| ____/ ___|
 | |\\/| | | | | |_| \\___ \\|  _| \\___ \\
 | |  | | |_| |  _  |___) | |___ ___) |
 |_|  |_|\\___/|_| |_|____/|_____|____/
`;

export default function EasterEggs() {
  const [konamiIndex, setKonamiIndex] = useState(0);
  const [showQuote, setShowQuote] = useState(false);
  const [quote, setQuote] = useState('');
  const logoClicks = useRef(0);
  const logoTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    console.log('%c' + asciiArt, 'color: #4F46E5; font-family: monospace; font-size: 10px;');
    console.log('%cWelcome, developer. Try the Konami code or press Ctrl+Shift+D for dev mode.', 'color: #4F46E5; font-family: monospace; font-size: 12px;');
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === konamiCode[konamiIndex]) {
        const next = konamiIndex + 1;
        if (next === konamiCode.length) {
          setKonamiIndex(0);
          triggerQuote();
        } else {
          setKonamiIndex(next);
        }
      } else {
        setKonamiIndex(0);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [konamiIndex]);

  useEffect(() => {
    const onLogoClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const logo = target.closest('a[href="#"]') as HTMLAnchorElement | null;
      if (logo && logo.querySelector('.font-display')) {
        e.preventDefault();
        logoClicks.current += 1;
        if (logoTimer.current) clearTimeout(logoTimer.current);
        logoTimer.current = setTimeout(() => { logoClicks.current = 0; }, 1000);
        if (logoClicks.current >= 3) {
          logoClicks.current = 0;
          triggerQuote();
        }
      }
    };
    document.addEventListener('click', onLogoClick);
    return () => document.removeEventListener('click', onLogoClick);
  }, []);

  const triggerQuote = () => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
    setShowQuote(true);
    setTimeout(() => setShowQuote(false), 4000);
  };

  return (
    <AnimatePresence>
      {showQuote && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[250] glass rounded-xl px-6 py-4 shadow-2xl max-w-md"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4F46E5] pulse-dot" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#4F46E5]">Easter Egg</span>
          </div>
          <p className="text-sm text-[#0A0A0A] font-medium leading-relaxed">{quote}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
