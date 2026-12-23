import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import DarkModeToggle from "./DarkModeToggle";

const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const scrollPos = window.scrollY + 180;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const id = navLinks[i].href.replace("#", "");
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out",
        scrolled
          ? "py-3 bg-background/75 backdrop-blur-xl border-b border-border/60 shadow-[0_8px_30px_rgba(0,0,0,0.18)]"
          : "py-5 bg-transparent"
      )}
    >
      <div className="container flex items-center justify-between">
        <a
          href="#hero"
          className="group inline-flex items-center gap-2.5 font-display text-lg md:text-xl font-bold tracking-tight"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-red opacity-70" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-neon-red shadow-[0_0_10px_hsl(var(--neon-red))]" />
          </span>
          <span className="text-gradient">Devatha Nikhil</span>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden md:flex md:items-center md:gap-6">
          <ul className="flex items-center gap-1 rounded-full border border-border/70 bg-card/55 backdrop-blur-xl px-2 py-1.5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className={cn(
                      "relative px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-300",
                      isActive
                        ? "text-foreground bg-neon-red/15 shadow-[inset_0_0_0_1px_hsla(var(--neon-red),0.4)]"
                        : "text-foreground/70 hover:text-foreground"
                    )}
                  >
                    {link.name}
                  </a>
                </li>
              );
            })}
          </ul>
          <DarkModeToggle />
        </nav>

        {/* Mobile menu button */}
        <div className="flex items-center gap-3 md:hidden">
          <DarkModeToggle />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-full border border-border/70 bg-card/60 backdrop-blur-md"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile navigation */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-4 right-4 mt-2 rounded-2xl border border-border/80 bg-card/95 backdrop-blur-2xl p-4 shadow-glow md:hidden animate-fade-in">
            <nav>
              <ul className="flex flex-col space-y-1">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href.replace("#", "");
                  return (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className={cn(
                          "block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors",
                          isActive
                            ? "bg-neon-red/15 text-neon-red border border-neon-red/35"
                            : "text-foreground/80 hover:text-foreground hover:bg-secondary/60"
                        )}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {link.name}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        )}
      </div>

      {/* Subtle neon bottom hairline when scrolled */}
      {scrolled && (
        <div className="neon-hairline w-full opacity-75 pointer-events-none" aria-hidden="true" />
      )}
    </header>
  );
};

export default Navbar;
