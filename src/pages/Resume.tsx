import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { cvData } from "@/data/cv-data";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";
import { 
  Printer, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Code, 
  MapPin, 
  Mail, 
  Phone,
  Calendar,
  Building2
} from "lucide-react";

const Resume = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <Helmet>
        <title>Resume - {cvData.name}</title>
        <meta name="description" content={`Professional resume of ${cvData.name}, ${cvData.title}`} />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 py-8 px-4">
          <div className="max-w-4xl mx-auto">
            {/* Print Button */}
            <div className="flex justify-end mb-6 no-print">
              <Button variant="outline" onClick={handlePrint}>
                <Printer className="h-4 w-4 mr-2" />
                Print / Save PDF
              </Button>
            </div>

            {/* Resume Content */}
            <div className="dev-card p-8 md:p-12 space-y-10">
              {/* Header */}
              <header className="text-center border-b-[3px] border-border pb-8">
                <h1 className="text-4xl md:text-5xl font-display uppercase tracking-wider mb-2">
                  {cvData.name}
                </h1>
                <p className="text-xl font-mono text-muted-foreground mb-4">
                  {cvData.title}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-mono">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" /> {cvData.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Mail className="h-4 w-4" /> {cvData.email}
                  </span>
                  <span className="flex items-center gap-1">
                    <Phone className="h-4 w-4" /> {cvData.phone}
                  </span>
                </div>
              </header>

              {/* Summary */}
              <section>
                <h2 className="flex items-center gap-2 text-2xl font-display uppercase tracking-wider mb-4">
                  <span className="w-8 h-8 bg-primary text-primary-foreground rounded flex items-center justify-center text-sm">
                    01
                  </span>
                  Summary
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {cvData.summary}
                </p>
              </section>

              {/* Keywords Highlight */}
              <section>
                <h2 className="flex items-center gap-2 text-2xl font-display uppercase tracking-wider mb-4">
                  <Code className="h-6 w-6" />
                  Keyword Highlights
                </h2>
                <div className="flex flex-wrap gap-2">
                  {cvData.keywords.map((keyword, idx) => (
                    <span key={idx} className="skill-tag text-xs">
                      {keyword}
                    </span>
                  ))}
                </div>
              </section>

              {/* Experience */}
              <section>
                <h2 className="flex items-center gap-2 text-2xl font-display uppercase tracking-wider mb-6">
                  <Briefcase className="h-6 w-6" />
                  Experience
                </h2>
                <div className="space-y-8">
                  {cvData.experience.map((exp, idx) => (
                    <div key={idx} className="relative pl-6 border-l-[3px] border-border">
                      <div className="absolute -left-[10px] top-0 w-4 h-4 bg-primary rounded-full border-[3px] border-background" />
                      
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-2">
                        <div>
                          <h3 className="font-display text-lg uppercase tracking-wide">
                            {exp.role}
                          </h3>
                          <div className="flex items-center gap-2 text-muted-foreground font-mono text-sm">
                            <Building2 className="h-4 w-4" />
                            {exp.company} • {exp.location}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground font-mono text-sm whitespace-nowrap">
                          <Calendar className="h-4 w-4" />
                          {exp.period}
                        </div>
                      </div>
                      
                      <ul className="space-y-1 mt-3">
                        {exp.highlights.map((highlight, hIdx) => (
                          <li key={hIdx} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-foreground mt-0.5">•</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>

                      {exp.type === "internship" && (
                        <span className="inline-block mt-3 text-xs font-mono uppercase tracking-wider px-2 py-1 bg-secondary text-secondary-foreground rounded border border-border">
                          Internship
                        </span>
                      )}
                      {exp.type === "organization" && (
                        <span className="inline-block mt-3 text-xs font-mono uppercase tracking-wider px-2 py-1 bg-accent text-accent-foreground rounded border border-border">
                          Organization
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* Education */}
              <section>
                <h2 className="flex items-center gap-2 text-2xl font-display uppercase tracking-wider mb-6">
                  <GraduationCap className="h-6 w-6" />
                  Education
                </h2>
                <div className="space-y-4">
                  {cvData.education.map((edu, idx) => (
                    <div key={idx} className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 p-4 bg-secondary/50 rounded-lg border-2 border-border">
                      <div>
                        <h3 className="font-display text-lg uppercase tracking-wide">
                          {edu.institution}
                        </h3>
                        <p className="text-sm text-muted-foreground">{edu.detail}</p>
                      </div>
                      <span className="font-mono text-sm text-muted-foreground whitespace-nowrap">
                        {edu.period}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Certifications */}
              <section>
                <h2 className="flex items-center gap-2 text-2xl font-display uppercase tracking-wider mb-6">
                  <Award className="h-6 w-6" />
                  Certifications
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {cvData.certifications.map((cert, idx) => (
                    <div 
                      key={idx} 
                      className="p-4 bg-accent rounded-lg border-2 border-border"
                    >
                      <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-1">
                        {cert.provider}
                      </p>
                      <p className="font-medium">{cert.name}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Skills */}
              <section>
                <h2 className="flex items-center gap-2 text-2xl font-display uppercase tracking-wider mb-6">
                  <Code className="h-6 w-6" />
                  Skills
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {cvData.skills.map((category, idx) => (
                    <div key={idx}>
                      <h3 className="font-display text-lg uppercase tracking-wide mb-3">
                        {category.category}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {category.items.map((skill, sIdx) => (
                          <span key={sIdx} className="skill-tag text-xs">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Resume;
