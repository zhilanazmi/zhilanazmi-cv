import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { cvDataI18n } from "@/data/cv-data-i18n";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { 
  ExternalLink, 
  Building2, 
  Calendar,
  Filter,
  Code,
  Server,
  Palette,
  Shield
} from "lucide-react";

function deriveTagsFromHighlights(highlights: string[], role: string): string[] {
  const tags: string[] = [];
  const text = highlights.join(" ").toLowerCase() + " " + role.toLowerCase();
  
  if (text.includes("laravel")) tags.push("Laravel");
  if (text.includes("react")) tags.push("React");
  if (text.includes("api")) tags.push("API");
  if (text.includes("responsive") || text.includes("landing")) tags.push("Responsive");
  if (text.includes("git")) tags.push("Git");
  if (text.includes("fullstack") || text.includes("full-stack")) tags.push("Fullstack");
  if (text.includes("backend")) tags.push("Backend");
  if (text.includes("frontend") || text.includes("front-end")) tags.push("Frontend");
  if (text.includes("security") || text.includes("authentication")) tags.push("Security");
  if (text.includes("content") || text.includes("marketing")) tags.push("Marketing");
  
  return tags.length > 0 ? tags : ["Web Development"];
}

function deriveCategoryFromRole(role: string): string {
  const r = role.toLowerCase();
  if (r.includes("fullstack") || r.includes("full-stack")) return "Fullstack";
  if (r.includes("backend")) return "Backend";
  if (r.includes("frontend") || r.includes("front-end")) return "Frontend";
  if (r.includes("content") || r.includes("marketing")) return "Marketing";
  return "Web Development";
}

const categoryIcons: Record<string, React.ReactNode> = {
  "Fullstack": <Code className="h-4 w-4" />,
  "Backend": <Server className="h-4 w-4" />,
  "Frontend": <Palette className="h-4 w-4" />,
  "Web Development": <Code className="h-4 w-4" />,
  "Marketing": <Shield className="h-4 w-4" />,
};

const Projects = () => {
  const { language, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("All");

  // Derive projects from experience
  const projects = cvDataI18n.experience
    .filter((exp) => exp.type === "internship" || exp.type === "professional")
    .map((exp) => ({
      title: exp.company,
      role: exp.role[language],
      period: exp.period[language],
      location: exp.location,
      description: exp.highlights[language].slice(0, 2).join(" "),
      highlights: exp.highlights[language],
      tags: deriveTagsFromHighlights(exp.highlights[language], exp.role[language]),
      category: deriveCategoryFromRole(exp.role[language]),
    }));

  const categories = language === 'en' 
    ? ["All", "Fullstack", "Backend", "Frontend", "Web Development"]
    : ["Semua", "Fullstack", "Backend", "Frontend", "Web Development"];

  const filteredProjects = activeCategory === "All" || activeCategory === "Semua"
    ? projects 
    : projects.filter((p) => p.category === activeCategory || p.tags.includes(activeCategory));

  return (
    <>
      <Helmet>
        <title>Projects - {cvDataI18n.name}</title>
        <meta name="description" content={`Professional projects and work experience of ${cvDataI18n.name}`} />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 py-8 px-4">
          <div className="max-w-5xl mx-auto">
            {/* Page Header */}
            <div className="text-center mb-12">
              <h1 className="section-header text-5xl md:text-6xl mb-4">
                {t('projects.title')}
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {t('projects.subtitle')}
              </p>
            </div>

            {/* Filter */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
              <Filter className="h-4 w-4 text-muted-foreground mr-2" />
              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={activeCategory === cat ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveCategory(cat)}
                  className="font-mono text-xs uppercase"
                >
                  {cat}
                </Button>
              ))}
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredProjects.map((project, idx) => (
                <div
                  key={idx}
                  className="dev-card p-6 flex flex-col animate-fade-in"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        {categoryIcons[project.category]}
                        <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                          {project.category}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl uppercase tracking-wide">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  {/* Meta */}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground font-mono mb-4">
                    <span className="flex items-center gap-1">
                      <Building2 className="h-4 w-4" />
                      {project.role}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {project.period}
                    </span>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-2 mb-4 flex-1">
                    {project.highlights.slice(0, 3).map((highlight, hIdx) => (
                      <li key={hIdx} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-foreground mt-0.5">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-border">
                    {project.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="skill-tag text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State */}
            {filteredProjects.length === 0 && (
              <div className="text-center py-16">
                <p className="text-muted-foreground font-mono">
                  {language === 'en' ? 'No projects found for this category.' : 'Tidak ada proyek ditemukan untuk kategori ini.'}
                </p>
                <Button 
                  variant="outline" 
                  className="mt-4"
                  onClick={() => setActiveCategory(language === 'en' ? "All" : "Semua")}
                >
                  {language === 'en' ? 'View All Projects' : 'Lihat Semua Proyek'}
                </Button>
              </div>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Projects;
