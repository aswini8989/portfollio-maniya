import { useEffect, useRef, useState } from "react";

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 92 },
      { name: "Framer Motion", level: 80 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 88 },
      { name: "Python", level: 75 },
      { name: "PostgreSQL", level: 82 },
      { name: "REST / GraphQL", level: 85 },
    ],
  },
  {
    title: "Tools & Design",
    skills: [
      { name: "Git / GitHub", level: 90 },
      { name: "Figma", level: 78 },
      { name: "Docker", level: 70 },
      { name: "CI/CD", level: 75 },
    ],
  },
];

function SkillBar({ name, level, inView }: { name: string; level: number; inView: boolean }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="font-medium">{name}</span>
        <span className="text-muted-foreground">{level}%</span>
      </div>
      <div className="h-2 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: inView ? `${level}%` : "0%",
            background: `linear-gradient(90deg, hsl(var(--aurora-1)), hsl(var(--aurora-2)))`,
          }}
        />
      </div>
    </div>
  );
}

export function SkillsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-32 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-center mb-4">
          My <span className="text-gradient">Skills</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-xl mx-auto mb-16">
          Technologies and tools I use to bring ideas to life.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((cat) => (
            <div key={cat.title} className="glass-card p-8 hover:glow transition-all duration-500">
              <h3 className="font-display font-semibold text-lg mb-6 text-gradient">{cat.title}</h3>
              <div className="space-y-5">
                {cat.skills.map((skill) => (
                  <SkillBar key={skill.name} {...skill} inView={inView} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
