import { cvData } from "@/data/cv-data";
import { MapPin, GraduationCap, Briefcase } from "lucide-react";

export function SummarySection() {
  const highlights = [
    {
      icon: <Briefcase className="h-6 w-6" />,
      label: "Experience",
      value: "3+ Years",
    },
    {
      icon: <GraduationCap className="h-6 w-6" />,
      label: "Education",
      value: "Informatics @ ITENAS",
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      label: "Location",
      value: cvData.location,
    },
  ];

  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className="dev-card p-6 text-center animate-fade-in"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="w-12 h-12 mx-auto mb-3 bg-accent rounded-lg flex items-center justify-center border-2 border-border">
                {item.icon}
              </div>
              <p className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-1">
                {item.label}
              </p>
              <p className="font-display text-xl">{item.value}</p>
            </div>
          ))}
        </div>

        {/* Summary Text */}
        <div className="dev-card p-8">
          <h2 className="section-header text-3xl mb-6">About Me</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            {cvData.summary}
          </p>
        </div>
      </div>
    </section>
  );
}
