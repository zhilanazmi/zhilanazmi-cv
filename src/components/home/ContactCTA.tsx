import { Button } from "@/components/ui/button";
import { cvDataI18n } from "@/data/cv-data-i18n";
import { useLanguage } from "@/contexts/LanguageContext";
import { Mail, Copy, Check } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export function ContactCTA() {
  const { language, t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(cvDataI18n.email);
      setCopied(true);
      toast({
        title: language === 'en' ? "Email copied!" : "Email disalin!",
        description: cvDataI18n.email,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({
        title: language === 'en' ? "Failed to copy" : "Gagal menyalin",
        description: language === 'en' 
          ? "Please copy manually: " + cvDataI18n.email
          : "Silakan salin manual: " + cvDataI18n.email,
        variant: "destructive",
      });
    }
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <div className="dev-card p-8 md:p-12">
          <h2 className="section-header text-4xl md:text-5xl mb-4">
            {t('contact.title')}
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            {t('contact.description')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero" size="xl" asChild>
              <a href={`mailto:${cvDataI18n.email}`}>
                <Mail className="h-5 w-5" />
                {language === 'en' ? 'Send Email' : 'Kirim Email'}
              </a>
            </Button>
            <Button variant="outline" size="xl" onClick={handleCopyEmail}>
              {copied ? (
                <>
                  <Check className="h-5 w-5" />
                  {language === 'en' ? 'Copied!' : 'Tersalin!'}
                </>
              ) : (
                <>
                  <Copy className="h-5 w-5" />
                  {language === 'en' ? 'Copy Email' : 'Salin Email'}
                </>
              )}
            </Button>
          </div>

          <p className="mt-6 font-mono text-sm text-muted-foreground">
            {cvDataI18n.email}
          </p>
        </div>
      </div>
    </section>
  );
}
