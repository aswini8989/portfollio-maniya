import { ArrowDown } from "lucide-react";

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Floating shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-aurora-1/10 blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-aurora-2/10 blur-3xl animate-float-reverse" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full bg-aurora-3/10 blur-3xl animate-pulse-glow" />
      </div>

      <div className="relative z-10 text-center px-6 animate-slide-up">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm text-muted-foreground mb-8">
          <span className="w-2 h-2 rounded-full bg-aurora-2 animate-pulse" />
          Available for freelance work
        </div>

        <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight mb-6">
          <span className="text-gradient">It's Plesure To See You</span>
          <br />
          <span className="text-foreground">Here</span>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          Crafting immersive digital experiences with precision, creativity, and a touch of magic. 
          Full-stack developer & designer.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#projects"
            className="btn-glow inline-flex items-center justify-center px-8 py-3.5 rounded-xl text-sm font-semibold text-primary-foreground"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl text-sm font-semibold glass-card hover:bg-muted/50 transition-colors"
          >
            Get In Touch
          </a>
        </div>

        <a
          href="#about"
          className="inline-flex items-center justify-center mt-16 w-10 h-10 rounded-full glass-card animate-bounce"
        >
          <ArrowDown className="h-4 w-4 text-muted-foreground" />
        </a>
      </div>
    </section>
  );
}
