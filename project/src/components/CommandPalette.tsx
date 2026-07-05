import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight, Home, Folder, Cpu, Briefcase, Github, Mail, Copy, Volume2, VolumeX } from 'lucide-react';

type Cmd = {
  id: string;
  label: string;
  hint: string;
  action: () => void;
  group: string;
  icon: typeof Home;
};

export default function CommandPalette({
  open,
  onClose,
  onToggleAudio,
  audioEnabled,
}: {
  open: boolean;
  onClose: () => void;
  onToggleAudio?: () => void;
  audioEnabled?: boolean;
}) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollTo = (sel: string) => {
    const el = document.querySelector(sel);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const commands: Cmd[] = [
    { id: 'home', label: 'Back to top', hint: 'Action', group: 'Navigation', icon: Home, action: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
    { id: 'about', label: 'Go to About', hint: 'Section', group: 'Navigation', icon: Search, action: () => scrollTo('#about') },
    { id: 'projects', label: 'View Projects', hint: 'Section', group: 'Navigation', icon: Folder, action: () => scrollTo('#projects') },
    { id: 'skills', label: 'Explore Skills', hint: 'Section', group: 'Navigation', icon: Cpu, action: () => scrollTo('#skills') },
    { id: 'experience', label: 'See Experience', hint: 'Section', group: 'Navigation', icon: Briefcase, action: () => scrollTo('#experience') },
    { id: 'github', label: 'Open GitHub', hint: 'Section', group: 'Navigation', icon: Github, action: () => scrollTo('#github') },
    { id: 'contact', label: 'Contact', hint: 'Section', group: 'Navigation', icon: Mail, action: () => scrollTo('#contact') },
    { id: 'email', label: 'Copy email address', hint: 'Action', group: 'Actions', icon: Copy, action: () => navigator.clipboard?.writeText('mithilesh@example.com') },
    { id: 'audio', label: audioEnabled ? 'Mute sound effects' : 'Enable sound effects', hint: 'Toggle', group: 'Actions', icon: audioEnabled ? VolumeX : Volume2, action: () => onToggleAudio?.() },
  ];

  const filtered = commands.filter(c =>
    c.label.toLowerCase().includes(query.toLowerCase()) ||
    c.group.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => {
    setSelected(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelected(s => Math.min(s + 1, filtered.length - 1));
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelected(s => Math.max(s - 1, 0));
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        const cmd = filtered[selected];
        if (cmd) {
          cmd.action();
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, selected, onClose]);

  let lastGroup = '';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[200] flex items-start justify-center pt-[15vh] px-4"
        >
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl glass rounded-xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-black/5">
              <Search size={16} className="text-[#71717A]" />
              <input
                ref={inputRef}
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Type a command or search..."
                className="flex-1 bg-transparent outline-none text-sm text-[#0A0A0A] placeholder:text-[#A1A1AA]"
              />
              <kbd className="font-mono text-[10px] text-[#71717A] px-1.5 py-0.5 rounded border border-black/10 bg-[#F4F4F5]">
                ESC
              </kbd>
            </div>

            <div className="max-h-[50vh] overflow-y-auto py-2">
              {filtered.length === 0 && (
                <div className="px-4 py-8 text-center font-mono text-xs text-[#A1A1AA]">
                  No results found
                </div>
              )}
              {filtered.map((cmd, i) => {
                const showGroup = cmd.group !== lastGroup;
                lastGroup = cmd.group;
                return (
                  <div key={cmd.id}>
                    {showGroup && (
                      <div className="px-4 pt-3 pb-1 font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA]">
                        {cmd.group}
                      </div>
                    )}
                    <button
                      onClick={() => {
                        cmd.action();
                        onClose();
                      }}
                      onMouseEnter={() => setSelected(i)}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors cursor-button ${
                        selected === i ? 'bg-[#4F46E5]/8' : ''
                      }`}
                    >
                      <cmd.icon size={14} className={selected === i ? 'text-[#4F46E5]' : 'text-[#71717A]'} />
                      <span className={`flex-1 text-sm ${selected === i ? 'text-[#0A0A0A]' : 'text-[#3F3F46]'}`}>
                        {cmd.label}
                      </span>
                      <span className="font-mono text-[10px] text-[#A1A1AA]">{cmd.hint}</span>
                      {selected === i && <ArrowRight size={12} className="text-[#4F46E5]" />}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="px-4 py-2.5 border-t border-black/5 flex items-center justify-between font-mono text-[10px] text-[#A1A1AA]">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <kbd className="px-1 py-0.5 rounded border border-black/10 bg-[#F4F4F5]">↑↓</kbd>
                  navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1 py-0.5 rounded border border-black/10 bg-[#F4F4F5]">↵</kbd>
                  select
                </span>
              </div>
              <span>mithilesh.dev</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
