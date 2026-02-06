import { Link, useLocation } from "react-router-dom";
import { Search, Menu, X, Languages } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CommandDialog } from "@/components/CommandBar";
import { useLanguage } from "@/contexts/LanguageContext";

export function Header() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const navLinks = [
    { label: t('nav.home'), path: "/" },
    { label: t('nav.resume'), path: "/resume" },
    { label: t('nav.projects'), path: "/projects" },
  ];

  return (
    <>
      <header className="app-header sticky top-0 z-50 bg-card/95 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center border-2 border-border shadow-[2px_2px_0_hsl(var(--border))]">
              <span className="text-primary-foreground font-display text-lg">Z</span>
            </div>
            <span className="font-display text-xl tracking-wider hidden sm:block">ZHILLAN.DEV</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-4 py-2 font-mono text-sm uppercase tracking-wider transition-colors rounded-md ${
                location.pathname === link.path
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-secondary"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Language Toggle */}
          <Button
            variant="icon"
            size="icon"
            onClick={() => setLanguage(language === 'en' ? 'id' : 'en')}
            className="relative"
            aria-label="Toggle language"
          >
            <Languages className="h-4 w-4" />
            <span className="absolute -bottom-1 -right-1 text-[8px] font-bold bg-primary text-primary-foreground rounded px-1">
              {language.toUpperCase()}
            </span>
          </Button>
          
          <Button
            variant="icon"
            size="icon"
            onClick={() => setCommandOpen(true)}
            className="hidden sm:flex"
            aria-label="Search"
          >
            <Search className="h-4 w-4" />
          </Button>
          <kbd className="hidden lg:inline-flex h-6 items-center gap-1 rounded border-2 border-border bg-accent px-2 font-mono text-xs">
            ⌘K
          </kbd>

          {/* Mobile menu button */}
          <Button
            variant="icon"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </header>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[52px] z-40 bg-card border-b-[3px] border-border animate-fade-in">
          <nav className="flex flex-col p-4 gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 font-mono text-sm uppercase tracking-wider rounded-lg border-2 border-border ${
                  location.pathname === link.path
                    ? "bg-primary text-primary-foreground"
                    : "bg-accent hover:bg-secondary"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Button
              variant="outline"
              onClick={() => setLanguage(language === 'en' ? 'id' : 'en')}
              className="justify-start mt-2"
            >
              <Languages className="h-4 w-4 mr-2" />
              {language === 'en' ? 'Bahasa Indonesia' : 'English'}
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setMobileMenuOpen(false);
                setCommandOpen(true);
              }}
              className="justify-start"
            >
              <Search className="h-4 w-4 mr-2" />
              {t('nav.search')}...
            </Button>
          </nav>
        </div>
      )}

      <CommandDialog open={commandOpen} onOpenChange={setCommandOpen} />
    </>
  );
}
