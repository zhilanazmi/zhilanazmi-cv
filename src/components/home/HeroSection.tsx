import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cvDataI18n } from "@/data/cv-data-i18n";
import { useLanguage } from "@/contexts/LanguageContext";
import { ArrowRight, FileText, Github, Linkedin, Mail, Instagram, Sparkles } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  github: <Github className="h-5 w-5" />,
  linkedin: <Linkedin className="h-5 w-5" />,
  mail: <Mail className="h-5 w-5" />,
  instagram: <Instagram className="h-5 w-5" />,
};

export function HeroSection() {
  const { language, t } = useLanguage();
  return (
    <section className="min-h-[calc(100vh-60px)] flex items-center justify-center py-12 px-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* Sticker tag */}
        <div className="inline-block mb-6 animate-fade-in">
          <span className="sticker">
            <Sparkles className="inline h-4 w-4 mr-1" />
            Open to Opportunities
          </span>
        </div>

        {/* Name with retro styling */}
        <h1 
          className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-display uppercase tracking-wider mb-4 animate-fade-in"
          style={{ animationDelay: "0.1s" }}
        >
          <span className="text-shadow-retro">{cvDataI18n.name.split(" ")[0]}</span>
          <br />
          <span className="text-shadow-light">{cvDataI18n.name.split(" ")[1]}</span>
        </h1>

        {/* Title */}
        <p 
          className="text-xl md:text-2xl font-mono text-muted-foreground mb-8 animate-fade-in"
          style={{ animationDelay: "0.2s" }}
        >
          {cvDataI18n.title[language]}
        </p>

        {/* Command bar visual - decorative */}
        <div 
          className="command-bar max-w-xl mx-auto mb-8 animate-fade-in"
          style={{ animationDelay: "0.3s" }}
        >
          <span className="text-muted-foreground font-mono text-sm">{">"}</span>
          <span className="font-mono text-sm flex-1 text-left">
            Building web apps for <span className="font-bold">3+ years</span> • Currently at{" "}
            <span className="font-bold">PT. Timah Industri</span>
          </span>
          <kbd className="hidden sm:inline-flex h-6 items-center gap-1 rounded border-2 border-border bg-card px-2 font-mono text-xs">
            ⌘K
          </kbd>
        </div>

        {/* CTA Buttons */}
        <div 
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-fade-in"
          style={{ animationDelay: "0.4s" }}
        >
          <Button variant="hero" size="xl" asChild>
            <Link to="/resume">
              <FileText className="h-5 w-5" />
              {t('hero.cta.resume')}
            </Link>
          </Button>
          <Button variant="outline" size="xl" asChild>
            <Link to="/projects">
              {t('nav.projects')}
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>

        {/* Social Links */}
        <div 
          className="flex items-center justify-center gap-3 animate-fade-in"
          style={{ animationDelay: "0.5s" }}
        >
          {cvDataI18n.socialLinks.map((link) => (
            <a
              key={link.platform}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.platform}
            >
              <Button variant="icon" size="icon">
                {iconMap[link.icon]}
              </Button>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
