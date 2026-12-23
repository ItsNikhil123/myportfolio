import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative bg-card/70 backdrop-blur-xl py-12">
      <div className="neon-hairline w-full absolute top-0 left-0" aria-hidden="true" />

      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-display font-bold text-gradient mb-1">
              Devatha Nikhil
            </h2>
            <p className="font-mono text-xs uppercase tracking-widest text-foreground/60">
              AI/ML Engineer &bull; Data Science Mentor
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/itsNikhil123"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full border border-border/80 bg-background/60 hover:border-neon-red/50 hover:text-neon-red hover:shadow-glow-sm transition-all duration-300"
              aria-label="Github"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full border border-border/80 bg-background/60 hover:border-neon-scarlet/50 hover:text-neon-scarlet hover:shadow-neon-scarlet transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="mailto:nikhildevatha.2000@gmail.com"
              className="p-2.5 rounded-full border border-border/80 bg-background/60 hover:border-neon-rose/50 hover:text-neon-rose hover:shadow-neon-red transition-all duration-300"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>

          <button
            onClick={scrollToTop}
            className="p-3 rounded-full border border-neon-red/40 bg-neon-red/12 text-neon-red hover:bg-neon-red/20 hover:shadow-glow-sm transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        </div>

        <div className="border-t border-border/60 mt-8 pt-6 text-center">
          <p className="font-mono text-xs text-foreground/55">
            &copy; {new Date().getFullYear()} Devatha Nikhil. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
