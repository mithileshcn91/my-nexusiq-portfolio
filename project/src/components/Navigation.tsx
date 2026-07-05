import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Command } from 'lucide-react';

const links = [
  { label: 'About', href: '#about', num: '02' },
  { label: 'Projects', href: '#projects', num: '03' },
  { label: 'Skills', href: '#skills', num: '04' },
  { label: 'Experience', href: '#experience', num: '05' },
  { label: 'GitHub', href: '#github', num: '06' },
  { label: 'Contact', href: '#contact', num: '07' },
];

export default function Navigation({ onOpenPalette }: { onOpenPalette: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [logoHover, setLogoHover] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = links.map(l => l.href.slice(1));
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const r = el.getBoundingClientRect();
          if (r.top <= 120 && r.bottom >= 120) {
            setActive(id);
            return;
          }
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className={`absolute inset-0 transition-all duration-500 ${
          scrolled ? 'bg-[#FAFAFA]/85 backdrop-blur-md border-b border-black/5' : 'bg-transparent'
        }`} />
        <div className="relative max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a
            href="#"
            className="flex items-center gap-2 cursor-link group"
            onMouseEnter={() => setLogoHover(true)}
            onMouseLeave={() => setLogoHover(false)}
          >
            <motion.div
              animate={{ rotate: logoHover ? 180 : 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="w-7 h-7 rounded-md border border-black/10 flex items-center justify-center bg-[#F4F4F5] group-hover:bg-[#4F46E5] group-hover:border-[#4F46E5] transition-colors"
            >
              <span className="font-display font-bold text-sm text-[#0A0A0A] group-hover:text-white transition-colors">M</span>
            </motion.div>
            <span className="font-mono text-xs text-[#71717A] hidden sm:block group-hover:text-[#0A0A0A] transition-colors">
              mithilesh.dev
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {links.map(l => (
              <a
                key={l.href}
                href={l.href}
                className={`group relative px-3 py-2 font-mono text-xs transition-colors cursor-link ${
                  active === l.href.slice(1) ? 'text-[#0A0A0A]' : 'text-[#71717A] hover:text-[#3F3F46]'
                }`}
              >
                <span className="text-[#A1A1AA] mr-1.5 group-hover:text-[#4F46E5] transition-colors">{l.num}</span>
                {l.label}
                {active === l.href.slice(1) && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute bottom-0 left-3 right-3 h-px bg-[#4F46E5]"
                  />
                )}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenPalette}
              className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-md border border-black/10 bg-[#F4F4F5] hover:bg-white hover:border-black/16 transition-colors cursor-button"
            >
              <Command size={12} className="text-[#71717A]" />
              <kbd className="font-mono text-[10px] text-[#71717A]">K</kbd>
            </button>
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden p-2 text-[#3F3F46] cursor-button"
              aria-label="Menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[#FAFAFA]/95 backdrop-blur-md md:hidden pt-24 px-6"
          >
            <nav className="flex flex-col gap-2">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-3 py-4 border-b border-black/5 cursor-link"
                >
                  <span className="font-mono text-xs text-[#A1A1AA]">{l.num}</span>
                  <span className="font-display text-2xl text-[#0A0A0A]">{l.label}</span>
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
