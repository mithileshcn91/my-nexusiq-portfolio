import { useEffect, useRef, useState } from 'react';

type CursorState = 'default' | 'hover' | 'button' | 'link' | 'project' | 'text' | 'loading';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const raf = useRef(0);
  const lastDetect = useRef(0);
  const currentState = useRef<CursorState>('default');
  const currentLabel = useRef('');
  const [renderState, setRenderState] = useState<{ state: CursorState; label: string }>({ state: 'default', label: '' });

  const detectState = (el: Element): CursorState => {
    const cl = el.classList;
    if (cl.contains('cursor-loading') || el.closest('.cursor-loading')) return 'loading';
    if (cl.contains('cursor-project') || el.closest('.cursor-project')) return 'project';
    if (cl.contains('cursor-link') || el.closest('a')) return 'link';
    if (cl.contains('cursor-button') || el.closest('button')) return 'button';
    if (cl.contains('cursor-text') || el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') return 'text';
    if (cl.contains('cursor-hover') || el.closest('.cursor-hover')) return 'hover';
    return 'default';
  };

  const detectLabel = (el: Element): string => {
    const projectEl = el.closest('[data-cursor-label]');
    if (projectEl) return projectEl.getAttribute('data-cursor-label') || '';
    return '';
  };

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const move = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);

      const now = performance.now();
      if (now - lastDetect.current < 50) return;
      lastDetect.current = now;

      const el = document.elementFromPoint(e.clientX, e.clientY);
      if (el) {
        const newState = detectState(el);
        const newLabel = detectLabel(el);
        if (newState !== currentState.current || newLabel !== currentLabel.current) {
          currentState.current = newState;
          currentLabel.current = newLabel;
          setRenderState({ state: newState, label: newLabel });
        }
      }
    };

    const leave = () => setVisible(false);
    const enter = () => setVisible(true);

    document.addEventListener('mousemove', move, { passive: true });
    document.addEventListener('mouseleave', leave);
    document.addEventListener('mouseenter', enter);

    const animate = () => {
      const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
      ring.current.x = lerp(ring.current.x, pos.current.x, 0.18);
      ring.current.y = lerp(ring.current.y, pos.current.y, 0.18);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.current.x - 3}px, ${pos.current.y - 3}px, 0)`;
      }
      if (ringRef.current) {
        const state = currentState.current;
        const size = state === 'project' ? 80 : state === 'hover' || state === 'button' ? 36 : state === 'loading' ? 28 : 24;
        ringRef.current.style.width = `${size}px`;
        ringRef.current.style.height = `${size}px`;
        ringRef.current.style.transform = `translate3d(${ring.current.x - size / 2}px, ${ring.current.y - size / 2}px, 0)`;
      }
      raf.current = requestAnimationFrame(animate);
    };
    raf.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
      document.removeEventListener('mouseenter', enter);
      cancelAnimationFrame(raf.current);
    };
  }, [visible]);

  if (typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches) {
    return null;
  }

  const { state, label } = renderState;

  const ringStyle: React.CSSProperties = {
    opacity: visible ? 1 : 0,
    transition: 'opacity 0.2s ease, width 0.3s ease, height 0.3s ease',
    border: state === 'project' ? '1px solid rgba(79, 70, 229, 0.4)' : '1px solid rgba(10, 10, 10, 0.2)',
    background: state === 'project' ? 'rgba(79, 70, 229, 0.05)' : 'transparent',
  };

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
        style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: '#4F46E5',
          opacity: visible && state !== 'project' && state !== 'loading' ? 1 : 0,
          transition: 'opacity 0.2s ease',
        }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[9998] pointer-events-none rounded-full flex items-center justify-center"
        style={ringStyle}
      >
        {state === 'project' && label && (
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#4F46E5] select-none">
            {label}
          </span>
        )}
        {state === 'loading' && (
          <span className="w-2 h-2 rounded-full border border-[#4F46E5]/40 border-t-[#4F46E5] animate-spin" />
        )}
      </div>
    </>
  );
}
