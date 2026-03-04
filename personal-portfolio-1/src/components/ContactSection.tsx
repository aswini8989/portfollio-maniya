import { Mail, MapPin, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function ContactSection() {
  return (
    <section id="contact" className="py-32 relative">
      <div className="container mx-auto px-6">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-center mb-4">
          Get In <span className="text-gradient">Touch</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-xl mx-auto mb-16">
          Have a project in mind? Let's create something amazing together.
        </p>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <div className="space-y-8">
            <div className="glass-card p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-aurora-1/10 flex items-center justify-center shrink-0">
                <Mail className="h-5 w-5 text-aurora-1" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">Email</h4>
                <p className="text-sm text-muted-foreground">hello@pixelperfecthub.dev</p>
              </div>
            </div>
            <div className="glass-card p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-aurora-2/10 flex items-center justify-center shrink-0">
                <MapPin className="h-5 w-5 text-aurora-2" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">Location</h4>
                <p className="text-sm text-muted-foreground">San Francisco, CA</p>
              </div>
            </div>
          </div>

          <form className="glass-card p-8 space-y-5" onSubmit={(e) => e.preventDefault()}>
            <Input placeholder="Your Name" className="bg-background/50 border-border/50" />
            <Input type="email" placeholder="Your Email" className="bg-background/50 border-border/50" />
            <Textarea placeholder="Your Message" rows={4} className="bg-background/50 border-border/50 resize-none" />
            <Button className="w-full btn-glow border-0 text-primary-foreground" size="lg">
              <Send className="h-4 w-4 mr-2" />
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
