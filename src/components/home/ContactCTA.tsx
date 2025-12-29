import { Button } from "@/components/ui/button";
import { cvData } from "@/data/cv-data";
import { Mail, Copy, Check } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export function ContactCTA() {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(cvData.email);
      setCopied(true);
      toast({
        title: "Email copied!",
        description: cvData.email,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({
        title: "Failed to copy",
        description: "Please copy manually: " + cvData.email,
        variant: "destructive",
      });
    }
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <div className="dev-card p-8 md:p-12">
          <h2 className="section-header text-4xl md:text-5xl mb-4">
            Let's Connect
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Interested in collaboration or have a project in mind? Feel free to reach out!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero" size="xl" asChild>
              <a href={`mailto:${cvData.email}`}>
                <Mail className="h-5 w-5" />
                Send Email
              </a>
            </Button>
            <Button variant="outline" size="xl" onClick={handleCopyEmail}>
              {copied ? (
                <>
                  <Check className="h-5 w-5" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-5 w-5" />
                  Copy Email
                </>
              )}
            </Button>
          </div>

          <p className="mt-6 font-mono text-sm text-muted-foreground">
            {cvData.email}
          </p>
        </div>
      </div>
    </section>
  );
}
