import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Folder, Cpu, Briefcase, Github, Mail, ArrowUp } from 'lucide-react';

const items = [
  { icon: Home, label: 'Home', href: '#' },
  { icon: Folder, label: 'Projects', href: '#projects' },
  { icon: Cpu, label: 'Skills', href: '#skills' },
  { icon: Briefcase, label: 'Experience', href: '#experience' },
  { icon: Github, label: 'GitHub', href: '#github' },
  { icon: Mail, label: 'Contact', href: '#contact' },
];

export default function FloatingDock() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 hidden md:block"
      >
        <div className="glass rounded-2xl px-3 py-2 flex items-center gap-1 shadow-lg">
          {items.map((item, i) => (
            <a
              key={item.label}
              href={item.href}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className="dock-item relative w-10 h-10 rounded-xl flex items-center justify-center cursor-link text-[#71717A] hover:text-[#0A0A0A] hover:bg-[#F4F4F5]"
            >
              <item.icon size={18} />
              <AnimatePresence>
                {hovered === i && (
                  <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute -top-9 px-2 py-1 rounded-md bg-[#0A0A0A] text-white font-mono text-[10px] whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </a>
          ))}
          <div className="w-px h-6 bg-black/10 mx-1" />
          <a
            href="#"
            onClick={e => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onMouseEnter={() => setHovered(items.length)}
            onMouseLeave={() => setHovered(null)}
            className="dock-item relative w-10 h-10 rounded-xl flex items-center justify-center cursor-link text-[#71717A] hover:text-[#0A0A0A] hover:bg-[#F4F4F5]"
          >
            <ArrowUp size={18} />
            <AnimatePresence>
              {hovered === items.length && (
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute -top-9 px-2 py-1 rounded-md bg-[#0A0A0A] text-white font-mono text-[10px] whitespace-nowrap"
                >
                  Top
                </motion.span>
              )}
            </AnimatePresence>
          </a>
        </div>
      </motion.div>
    </>
  );
}
