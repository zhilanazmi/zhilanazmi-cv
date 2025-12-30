import { Link, useLocation } from "react-router-dom";
import { Search, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CommandDialog } from "@/components/CommandBar";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Resume", path: "/resume" },
  { label: "Projects", path: "/projects" },
];

export function Header() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <>
      <header className="app-header sticky top-0 z-50 bg-background/95 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-1">
            <span className="font-display text-xl font-bold">Zhillan</span>
            <span className="font-display text-xl text-orange font-bold">.dev</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-body text-sm transition-colors ${
                location.pathname === link.path
                  ? "text-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a 
            href="mailto:zhilannazmi@gmail.com"
            className="flex items-center gap-1 text-orange font-medium text-sm hover:underline"
          >
            Contact <span className="text-lg">→</span>
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCommandOpen(true)}
            className="hidden sm:flex"
            aria-label="Search"
          >
            <Search className="h-4 w-4" />
          </Button>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </header>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[52px] z-40 bg-background border-b-2 border-border/20 animate-fade-in">
          <nav className="flex flex-col p-4 gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 font-body rounded-lg ${
                  location.pathname === link.path
                    ? "bg-card font-semibold"
                    : "hover:bg-card/50"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a 
              href="mailto:zhilannazmi@gmail.com"
              className="px-4 py-3 text-orange font-medium"
            >
              Contact →
            </a>
            <Button
              variant="outline"
              onClick={() => {
                setMobileMenuOpen(false);
                setCommandOpen(true);
              }}
              className="justify-start mt-2"
            >
              <Search className="h-4 w-4 mr-2" />
              Search...
            </Button>
          </nav>
        </div>
      )}

      <CommandDialog open={commandOpen} onOpenChange={setCommandOpen} />
    </>
  );
}
