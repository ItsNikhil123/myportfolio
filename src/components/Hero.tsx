import { ArrowDown, ArrowUpRight, Github, Mail, MapPin, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import NeonDotMatrix from "./NeonDotMatrix";

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-12"
    >
      {/* Primary interactive fading neon dot matrix canvas */}
      <div className="absolute inset-0 z-0">
        <NeonDotMatrix variant="hero" interactive={true} fade="bottom" spacing={24} dotSize={1.9} />
      </div>

      {/* Soft ambient neon red aurora glows behind content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-neon-red/15 blur-[115px] dark:bg-neon-red/20 animate-pulse-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -right-24 h-[460px] w-[460px] rounded-full bg-neon-crimson/15 blur-[125px] dark:bg-neon-crimson/22 animate-pulse-glow"
        style={{ animationDelay: "1.4s" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/3 h-[300px] w-[380px] rounded-full bg-neon-scarlet/10 blur-[115px] dark:bg-neon-scarlet/15"
      />

      {/* Smooth readability gradient vignette into next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent z-[1]"
      />

      <div className="container relative z-10 mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left column — Typography & CTA */}
          <div className="lg:col-span-7 space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-neon-red/35 bg-card/65 backdrop-blur-md px-4 py-1.5 text-xs font-mono tracking-wider text-foreground/90 shadow-glow-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-neon-red" />
              <span>AI/ML ENGINEER &bull; DATA SCIENCE MENTOR</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              <p className="font-mono text-sm md:text-base text-neon-rose mb-2 tracking-wide">
                &gt;_ Hello, I&apos;m
              </p>
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-display font-bold leading-[1.05] tracking-tight mb-4">
                <span className="text-gradient">Devatha Nikhil</span>
              </h1>
              <h2 className="text-lg sm:text-xl md:text-2xl text-foreground/80 font-light">
                Building production{" "}
                <span className="font-medium text-foreground">Generative AI</span>,{" "}
                <span className="font-medium text-foreground">LLM</span> &amp;{" "}
                <span className="font-medium text-foreground">MLOps</span> systems
              </h2>
            </motion.div>

            <motion.p
              className="text-sm sm:text-[15px] md:text-base text-foreground/72 leading-relaxed max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
            >
              AI/ML Engineer with hands-on experience building Generative AI solutions using LLMs,
              LangChain, and RAG. Strong background in machine learning, MLOps, and backend
              engineering—delivering scalable AI applications with FastAPI, Docker, AWS, and CI/CD.
              Also served as an Assistant Professor for around two years, mentoring undergraduates
              and postgraduates in programming, projects, contests, and hackathons.
            </motion.p>

            {/* Glassmorphic metadata pills */}
            <motion.div
              className="flex flex-wrap gap-2.5"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
            >
              <a
                href="mailto:nikhildevatha.2000@gmail.com"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono bg-card/65 backdrop-blur-md border border-border/80 hover:border-neon-red/50 px-3.5 py-2 rounded-full transition-all duration-300 hover:shadow-glow-sm"
              >
                <Mail className="h-3.5 w-3.5 text-neon-red" />
                <span>nikhildevatha.2000@gmail.com</span>
              </a>
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono bg-card/65 backdrop-blur-md border border-border/80 px-3.5 py-2 rounded-full">
                <MapPin className="h-3.5 w-3.5 text-neon-scarlet" />
                <span>Tirupathi</span>
              </div>
              <a
                href="https://github.com/itsNikhil123"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono bg-card/65 backdrop-blur-md border border-border/80 hover:border-neon-rose/50 px-3.5 py-2 rounded-full transition-all duration-300 hover:shadow-neon-red"
              >
                <Github className="h-3.5 w-3.5 text-neon-rose" />
                <span>itsNikhil123</span>
              </a>
            </motion.div>

            {/* Primary & secondary CTAs */}
            <motion.div
              className="flex flex-wrap items-center gap-4 pt-1"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38 }}
            >
              <a
                href="#contact"
                className="group relative inline-flex items-center gap-2 px-7 py-3 rounded-full font-medium text-sm sm:text-base text-white bg-neon-gradient shadow-glow hover:shadow-glow-lg transition-all duration-300 hover:-translate-y-0.5"
              >
                <span className="relative z-10 flex items-center gap-2 font-semibold">
                  Contact Me
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-medium text-sm sm:text-base border border-border/90 bg-card/60 backdrop-blur-md hover:border-neon-red/50 hover:text-neon-rose transition-all duration-300 hover:-translate-y-0.5"
              >
                View Projects
              </a>
            </motion.div>
          </div>

          {/* Right column — Neon-ringed portrait with fading dot matrix frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {/* Fading neon dot matrix halo panel behind avatar */}
              <div
                aria-hidden="true"
                className="absolute -inset-8 rounded-full opacity-75 pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(hsla(var(--neon-red), 0.58) 1.5px, transparent 1.5px)",
                  backgroundSize: "14px 14px",
                  maskImage: "radial-gradient(circle, black 35%, transparent 72%)",
                  WebkitMaskImage: "radial-gradient(circle, black 35%, transparent 72%)",
                }}
              />

              {/* Rotating dashed neon orbit ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-full border border-dashed border-neon-red/45 animate-spin-slow pointer-events-none"
              />

              {/* Outer conic neon glow ring */}
              <div className="relative p-[3px] rounded-full bg-neon-gradient shadow-glow-lg">
                <div className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full bg-background p-2 flex items-center justify-center">
                  <div className="w-full h-full rounded-full overflow-hidden ring-1 ring-white/10">
                    <img
                      src="/IMG_20200904_163854.jpg"
                      alt="Devatha Nikhil"
                      className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>
              </div>

              {/* Floating subtle corner badge */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded-full border border-neon-red/45 bg-card/85 backdrop-blur-xl px-4 py-1.5 text-xs font-mono text-foreground shadow-lg whitespace-nowrap">
                <span className="h-2 w-2 rounded-full bg-neon-red shadow-[0_0_8px_hsl(var(--neon-red))]" />
                <span>Open to AI/ML roles</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Minimal scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 animate-float">
        <a href="#about" aria-label="Scroll down" className="group block">
          <div className="w-9 h-14 border border-neon-red/40 bg-card/40 backdrop-blur-md rounded-full flex items-center justify-center group-hover:border-neon-red/85 group-hover:shadow-glow-sm transition-all">
            <ArrowDown className="w-4 h-4 text-neon-red" />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
