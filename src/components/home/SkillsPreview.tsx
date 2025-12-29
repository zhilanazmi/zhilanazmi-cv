import { cvData } from "@/data/cv-data";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function SkillsPreview() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="section-header text-3xl">Tech Stack</h2>
          <Button variant="link" asChild>
            <Link to="/resume">
              View All <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </Button>
        </div>

        {/* Keywords as tags */}
        <div className="flex flex-wrap gap-3">
          {cvData.keywords.map((keyword, idx) => (
            <span
              key={idx}
              className="skill-tag animate-fade-in hover:animate-wiggle cursor-default"
              style={{ animationDelay: `${idx * 0.05}s` }}
            >
              {keyword}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
