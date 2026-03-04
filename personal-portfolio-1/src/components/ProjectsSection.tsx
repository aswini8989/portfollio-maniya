import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Aurora Dashboard",
    description: "Real-time analytics dashboard with beautiful data visualizations and dark mode support.",
    tags: ["React", "TypeScript", "D3.js"],
    color: "from-aurora-1/20 to-aurora-2/20",
  },
  {
    title: "Nebula E-Commerce",
    description: "Full-featured online store with seamless checkout experience and inventory management.",
    tags: ["Next.js", "Stripe", "Tailwind"],
    color: "from-aurora-2/20 to-aurora-3/20",
  },
  {
    title: "Cosmic Chat",
    description: "Real-time messaging platform with end-to-end encryption and beautiful animations.",
    tags: ["React", "WebSocket", "Node.js"],
    color: "from-aurora-3/20 to-aurora-1/20",
  },
  {
    title: "Starfield Portfolio",
    description: "Interactive 3D portfolio with particle effects and smooth scroll animations.",
    tags: ["Three.js", "GSAP", "React"],
    color: "from-aurora-1/20 to-aurora-3/20",
  },
  {
    title: "Quantum Notes",
    description: "AI-powered note-taking app with smart organization and collaborative editing.",
    tags: ["React", "OpenAI", "Supabase"],
    color: "from-aurora-2/20 to-aurora-1/20",
  },
  {
    title: "Orbit Fitness",
    description: "Fitness tracking application with workout plans, progress charts, and social features.",
    tags: ["React Native", "Firebase", "Charts"],
    color: "from-aurora-3/20 to-aurora-2/20",
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-32 relative">
      <div className="container mx-auto px-6">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-center mb-4">
          Featured <span className="text-gradient">Projects</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-xl mx-auto mb-16">
          A selection of projects that showcase my passion for building exceptional digital products.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group glass-card overflow-hidden hover:glow transition-all duration-500 hover:-translate-y-2"
            >
              <div className={`h-40 bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <span className="font-display font-bold text-xl text-gradient">
                    {project.title[0]}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display font-semibold text-lg mb-2 group-hover:text-gradient transition-all">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-full bg-muted text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button className="text-muted-foreground hover:text-foreground transition-colors">
                    <Github className="h-4 w-4" />
                  </button>
                  <button className="text-muted-foreground hover:text-foreground transition-colors">
                    <ExternalLink className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
