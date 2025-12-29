import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CommandDialog as ShadcnCommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { cvData } from "@/data/cv-data";
import { Home, FileText, Folder, Briefcase, GraduationCap, Award, Code } from "lucide-react";

interface CommandDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandDialog({ open, onOpenChange }: CommandDialogProps) {
  const navigate = useNavigate();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  const handleSelect = (value: string) => {
    onOpenChange(false);
    
    if (value.startsWith("/")) {
      navigate(value);
    } else if (value.startsWith("#")) {
      const element = document.querySelector(value);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <ShadcnCommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search pages, skills, experience..." className="font-mono" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        
        <CommandGroup heading="Pages">
          <CommandItem onSelect={() => handleSelect("/")}>
            <Home className="mr-2 h-4 w-4" />
            <span>Home</span>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect("/resume")}>
            <FileText className="mr-2 h-4 w-4" />
            <span>Resume</span>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect("/projects")}>
            <Folder className="mr-2 h-4 w-4" />
            <span>Projects</span>
          </CommandItem>
        </CommandGroup>

        <CommandGroup heading="Experience">
          {cvData.experience.slice(0, 4).map((exp, idx) => (
            <CommandItem key={idx} onSelect={() => handleSelect("/resume")}>
              <Briefcase className="mr-2 h-4 w-4" />
              <span>{exp.role} at {exp.company}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandGroup heading="Skills">
          {cvData.skills.flatMap(cat => cat.items).slice(0, 6).map((skill, idx) => (
            <CommandItem key={idx} onSelect={() => handleSelect("/resume")}>
              <Code className="mr-2 h-4 w-4" />
              <span>{skill}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandGroup heading="Education">
          {cvData.education.map((edu, idx) => (
            <CommandItem key={idx} onSelect={() => handleSelect("/resume")}>
              <GraduationCap className="mr-2 h-4 w-4" />
              <span>{edu.institution}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandGroup heading="Certifications">
          {cvData.certifications.slice(0, 3).map((cert, idx) => (
            <CommandItem key={idx} onSelect={() => handleSelect("/resume")}>
              <Award className="mr-2 h-4 w-4" />
              <span>{cert.name}</span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </ShadcnCommandDialog>
  );
}
