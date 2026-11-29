import { useEffect, useState } from "react";

export default function CarrotConfetti({ active }: { active: boolean }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!active) {
      setVisible(false);
      return;
    }
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 1700);
    return () => window.clearTimeout(timer);
  }, [active]);

  if (!visible) return null;

  return (
    <div className="dm-carrot-confetti" aria-hidden="true">
      {Array.from({ length: 22 }, (_, i) => (
        <span
          key={i}
          className="dm-carrot-piece"
          style={{
            left: `${5 + ((i * 37) % 90)}%`,
            animationDelay: `${(i % 6) * 0.065}s`,
            animationDuration: `${1.05 + (i % 5) * 0.13}s`,
            fontSize: `${12 + (i % 3) * 3}px`,
            ['--drift' as string]: `${((i * 17) % 100) - 50}px`,
          } as React.CSSProperties}
        >
          🥕
        </span>
      ))}
    </div>
  );
}
