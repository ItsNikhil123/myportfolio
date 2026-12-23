import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import NeonDotMatrix from "@/components/NeonDotMatrix";
import { motion, useScroll, useSpring } from "framer-motion";

const Index = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    document.title = "Devatha Nikhil | AI/ML Engineer & Data Science Mentor";
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-clip">
      {/* Subtle fixed ambient fading dot matrix spanning the whole viewport */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-65 dark:opacity-80">
        <NeonDotMatrix variant="ambient" interactive={false} fade="radial" spacing={36} dotSize={1.3} />
      </div>

      {/* Neon gradient scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-neon-gradient z-[100] origin-left shadow-[0_0_12px_hsla(var(--neon-red),0.65)]"
        style={{ scaleX }}
      />

      <div className="relative z-10">
        <Navbar />
        <Hero />
        <div className="dot-matrix-divider h-12 w-full opacity-50 pointer-events-none" aria-hidden="true" />
        <About />
        <div className="neon-hairline max-w-5xl mx-auto opacity-50" aria-hidden="true" />
        <Skills />
        <div className="dot-matrix-divider h-12 w-full opacity-50 pointer-events-none" aria-hidden="true" />
        <Projects />
        <div className="neon-hairline max-w-5xl mx-auto opacity-50" aria-hidden="true" />
        <Education />
        <div className="dot-matrix-divider h-12 w-full opacity-50 pointer-events-none" aria-hidden="true" />
        <Contact />
        <Footer />
      </div>
    </div>
  );
};

export default Index;
