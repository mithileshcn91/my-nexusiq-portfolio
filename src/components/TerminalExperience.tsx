import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../hooks';

const terminalCommands = [
  { command: 'whoami', result: 'Mithilesh Singh' },
  { command: 'role', result: 'Frontend Engineer' },
  { command: 'current_project', result: 'NexusIQ — Analytics Platform' },
  { command: 'mission', result: 'Building Modern Web Experiences\nand Analytics Platforms' },
  { command: 'stack', result: 'React, TypeScript, Python,\nNext.js, Node.js, Tailwind CSS' },
  { command: 'status', result: 'Available for new projects' },
];

export default function TerminalExperience() {
  const { ref, visible } = useIntersectionObserver(0.2);
  const [currentLine, setCurrentLine] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [completedLines, setCompletedLines] = useState<{ command: string; result: string }[]>([]);

  useEffect(() => {
    if (!visible) return;

    const typeNextCommand = () => {
      if (currentLine >= terminalCommands.length) return;

      const { command, result } = terminalCommands[currentLine];
      let charIndex = 0;

      setDisplayedText('^');
      setCompletedLines(prev => [...prev, { command: '', result: '' }]);

      const typeChar = setInterval(() => {
        if (charIndex <= command.length) {
          setCompletedLines(prev => {
            const updated = [...prev];
            updated[updated.length - 1] = { command: command.slice(0, charIndex), result: '' };
            return updated;
          });
          charIndex++;
        } else {
          clearInterval(typeChar);
          setTimeout(() => {
            setCompletedLines(prev => {
              const updated = [...prev];
              updated[updated.length - 1] = { command, result };
              return updated;
            });
            setCurrentLine(prev => prev + 1);
          }, 300);
        }
      }, 50);

      return () => clearInterval(typeChar);
    };

    const timer = setTimeout(typeNextCommand, currentLine === 0 ? 500 : 400);
    return () => clearTimeout(timer);
  }, [visible, currentLine]);

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <div ref={ref} className="glass-card p-6 md:p-8 border border-[rgba(0,229,255,0.1)] relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(0,229,255,0.06),transparent_70%)]" />

          <div className="relative">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[rgba(255,255,255,0.06)]">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              </div>
              <span className="text-[10px] text-[#64748B] font-mono uppercase tracking-widest">Terminal — mithilesh.dev</span>
            </div>

            <div className="font-mono text-sm min-h-[280px]">
              {completedLines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="mb-2"
                >
                  <div className="text-[#8B5CF6]">
                    <span className="text-[#64748B]">$ </span>
                    {line.command || displayedText}
                  </div>
                  {line.result && (
                    <div className="text-[#94A3B8] ml-4 mt-1 whitespace-pre-line">
                      → {line.result}
                    </div>
                  )}
                </motion.div>
              ))}

              {currentLine < terminalCommands.length && (
                <div className="text-[#8B5CF6]">
                  <span className="text-[#64748B]">$ </span>
                  <span className="animate-pulse">_</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
