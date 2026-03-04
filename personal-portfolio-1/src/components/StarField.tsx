import { useMemo } from "react";

export function StarField() {
  const stars = useMemo(() => {
    return Array.from({ length: 80 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 2 + 1,
      duration: `${Math.random() * 4 + 2}s`,
      delay: `${Math.random() * 5}s`,
    }));
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Aurora gradient */}
      <div
        className="absolute inset-0 opacity-30 dark:opacity-20 animate-aurora"
        style={{
          background: `linear-gradient(135deg, 
            hsl(var(--aurora-1) / 0.3) 0%, 
            hsl(var(--aurora-2) / 0.2) 33%, 
            hsl(var(--aurora-3) / 0.3) 66%, 
            hsl(var(--aurora-1) / 0.2) 100%)`,
          backgroundSize: "400% 400%",
        }}
      />
      {/* Stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="star"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            "--duration": star.duration,
            "--delay": star.delay,
            opacity: 0,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
