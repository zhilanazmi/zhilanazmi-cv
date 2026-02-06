import { cvDataI18n } from "@/data/cv-data-i18n";
import { useLanguage } from "@/contexts/LanguageContext";
import { Github, Linkedin, Mail, Instagram, Heart } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  github: <Github className="h-4 w-4" />,
  linkedin: <Linkedin className="h-4 w-4" />,
  mail: <Mail className="h-4 w-4" />,
  instagram: <Instagram className="h-4 w-4" />,
};

export function Footer() {
  const { language } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t-[3px] border-border py-8 px-4 mt-auto">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <p className="font-mono text-sm text-muted-foreground flex items-center gap-1">
            © {currentYear} {cvDataI18n.name}. {language === 'en' ? 'Built with' : 'Dibuat dengan'}{" "}
            <Heart className="h-4 w-4 text-coral fill-coral" /> {language === 'en' ? 'in Bandung' : 'di Bandung'}
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {cvDataI18n.socialLinks.map((link) => (
              <a
                key={link.platform}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label={link.platform}
              >
                {iconMap[link.icon]}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
