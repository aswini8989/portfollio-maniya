import { Github, Linkedin, Twitter, Sparkles } from "lucide-react";

const socials = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border/50">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-aurora-1/50 to-transparent" />
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 font-display font-bold">
            <Sparkles className="h-4 w-4 text-aurora-1" />
            <span className="text-gradient">Personal Portfolio</span>
          </div>
          <div className="flex gap-4">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="w-9 h-9 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-foreground hover:glow transition-all duration-300"
                aria-label={social.label}
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 Aswini. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
