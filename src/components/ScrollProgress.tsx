import { useScrollProgress } from '../hooks';

export default function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div className="fixed top-0 left-0 right-0 h-[2px] z-[60] bg-transparent">
      <div
        className="h-full bg-[#8B5CF6] transition-all duration-100"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  );
}
