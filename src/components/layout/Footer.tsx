import { Github, Linkedin, Mail, Instagram, Heart } from "lucide-react";
import { cvData } from "@/data/cv-data";

const iconMap: Record<string, React.ReactNode> = {
  github: <Github className="h-4 w-4" />,
  linkedin: <Linkedin className="h-4 w-4" />,
  mail: <Mail className="h-4 w-4" />,
  instagram: <Instagram className="h-4 w-4" />,
};

export function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-border/10">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-4">
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          made with <Heart className="h-4 w-4 text-coral fill-coral" /> by{" "}
          <span className="font-medium text-foreground">@{cvData.name.split(" ")[0].toLowerCase()}</span>
        </div>
        
        <div className="flex items-center gap-4">
          {cvData.socialLinks.map((link) => (
            <a
              key={link.platform}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.platform}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              {iconMap[link.icon]}
            </a>
          ))}
        </div>
        
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} {cvData.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
