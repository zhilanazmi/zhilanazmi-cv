import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cvData } from "@/data/cv-data";
import { ArrowRight, FileText, Github, Linkedin, Mail, Instagram } from "lucide-react";
import { Sparkle, TealSparkle } from "@/components/decorations/Sparkle";

const iconMap: Record<string, React.ReactNode> = {
  github: <Github className="h-5 w-5" />,
  linkedin: <Linkedin className="h-5 w-5" />,
  mail: <Mail className="h-5 w-5" />,
  instagram: <Instagram className="h-5 w-5" />,
};

export function HeroSection() {
  return (
    <section className="min-h-[calc(100vh-60px)] flex items-center justify-center py-16 px-4 relative overflow-hidden">
      {/* Decorative sparkles */}
      <div className="absolute top-20 left-[15%] hidden md:block">
        <Sparkle color="coral" size="lg" />
        <Sparkle color="white" size="sm" className="absolute -top-2 -right-4" />
      </div>
      <div className="absolute top-32 right-[20%] hidden md:block">
        <Sparkle color="teal" size="lg" />
        <Sparkle color="white" size="sm" className="absolute top-0 -left-3" />
      </div>
      <div className="absolute bottom-32 left-[10%] hidden md:block">
        <TealSparkle />
      </div>

      <div className="max-w-3xl mx-auto text-center relative z-10">
        {/* Name with elegant serif styling */}
        <h1 
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold mb-6 animate-fade-in leading-tight"
        >
          {cvData.name.split(" ")[0]}
          <br />
          <span className="text-muted-foreground">{cvData.name.split(" ").slice(1).join(" ")}</span>
        </h1>

        {/* Subtitle */}
        <p 
          className="text-lg md:text-xl text-muted-foreground mb-10 animate-fade-in max-w-xl mx-auto"
          style={{ animationDelay: "0.1s" }}
        >
          {cvData.summary.split('.')[0]}.
        </p>

        {/* Main card panel */}
        <div 
          className="dev-card p-6 md:p-8 max-w-xl mx-auto mb-10 animate-fade-in"
          style={{ animationDelay: "0.2s" }}
        >
          {/* Input-like element */}
          <div className="flex gap-3 mb-5">
            <div className="flex-1 bg-background border-2 border-border rounded-lg px-4 py-3 text-left">
              <span className="font-mono text-sm text-muted-foreground">
                {cvData.title}
              </span>
            </div>
            <Button variant="hero" size="lg" asChild>
              <Link to="/resume">
                View Resume
              </Link>
            </Button>
          </div>

          {/* Quick links as tags */}
          <div className="text-left">
            <p className="text-sm text-muted-foreground mb-3">Quick navigation:</p>
            <div className="flex flex-wrap gap-2">
              <Link to="/projects" className="skill-tag hover:bg-secondary transition-colors">
                Projects
              </Link>
              <Link to="/resume#experience" className="skill-tag hover:bg-secondary transition-colors">
                Experience
              </Link>
              <Link to="/resume#skills" className="skill-tag hover:bg-secondary transition-colors">
                Skills
              </Link>
              <Link to="/resume#education" className="skill-tag hover:bg-secondary transition-colors">
                Education
              </Link>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div 
          className="flex items-center justify-center gap-4 animate-fade-in"
          style={{ animationDelay: "0.3s" }}
        >
          {cvData.socialLinks.map((link) => (
            <a
              key={link.platform}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.platform}
              className="p-2 rounded-lg border-2 border-border bg-card hover:bg-secondary transition-all shadow-[3px_3px_0_hsl(var(--border))] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[5px_5px_0_hsl(var(--border))]"
            >
              {iconMap[link.icon]}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
