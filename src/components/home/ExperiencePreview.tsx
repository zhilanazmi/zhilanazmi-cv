import { cvDataI18n } from "@/data/cv-data-i18n";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Building2, Calendar } from "lucide-react";

export function ExperiencePreview() {
  const { language, t } = useLanguage();
  
  // Show only the featured experiences
  const featuredExperience = cvDataI18n.experience.filter(
    (exp) => exp.type === "internship" || exp.company === "Plastic Guardian"
  ).slice(0, 3);

  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="section-header text-3xl">{t('experience.title')}</h2>
          <Button variant="link" asChild>
            <Link to="/resume">
              {t('experience.viewAll')} <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </Button>
        </div>

        <div className="space-y-4">
          {featuredExperience.map((exp, idx) => (
            <div
              key={idx}
              className="dev-card p-6 animate-fade-in"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                <div>
                  <h3 className="font-display text-xl uppercase tracking-wide">
                    {exp.role[language]}
                  </h3>
                  <div className="flex items-center gap-2 text-muted-foreground font-mono text-sm">
                    <Building2 className="h-4 w-4" />
                    {exp.company}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground font-mono text-sm whitespace-nowrap">
                  <Calendar className="h-4 w-4" />
                  {exp.period[language]}
                </div>
              </div>
              <ul className="space-y-1">
                {exp.highlights[language].slice(0, 2).map((highlight, hIdx) => (
                  <li key={hIdx} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-foreground mt-1">•</span>
                    {highlight}
                  </li>
                ))}
              </ul>
              {exp.type === "internship" && (
                <span className="inline-block mt-3 text-xs font-mono uppercase tracking-wider px-2 py-1 bg-primary text-primary-foreground rounded">
                  {t(`experience.type.${exp.type}`)}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
