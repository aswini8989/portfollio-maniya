import { Code2, Palette, Rocket, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const stats = [
  { label: "Projects Completed", value: 50, icon: Rocket },
  { label: "Years Experience", value: 5, icon: Zap },
  { label: "Technologies", value: 20, icon: Code2 },
  { label: "Happy Clients", value: 30, icon: Palette },
];

function AnimatedCounter({ target, inView }: { target: number; inView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span>{count}+</span>;
}

export function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-32 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-center mb-4">
          About <span className="text-gradient">Me</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-xl mx-auto mb-16">
          Passionate about turning complex problems into elegant, user-friendly solutions.
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="glass-card p-8 space-y-4" style={{ animationDelay: "0.2s" }}>
            <p className="text-muted-foreground leading-relaxed">
              I'm a full-stack developer with a keen eye for design and a passion for creating 
              seamless digital experiences. My journey in tech started with curiosity and has 
              evolved into a mission to build products that make a difference.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies, contributing to 
              open-source projects, or mentoring aspiring developers.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="glass-card p-6 text-center group hover:glow transition-all duration-500">
                <stat.icon className="h-6 w-6 mx-auto mb-3 text-aurora-1 group-hover:scale-110 transition-transform" />
                <div className="font-display text-3xl font-bold text-gradient mb-1">
                  <AnimatedCounter target={stat.value} inView={inView} />
                </div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
