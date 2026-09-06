
import { ArrowDown, Github, Mail, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 dark:bg-black">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-8">
            {isVisible && (
              <>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <p className="text-sm md:text-base text-foreground/60 mb-2">Hello, I'm</p>
                  <h1 className="text-5xl md:text-7xl font-display font-bold text-gradient mb-2 dark:shadow-glow">
                    Devatha Nikhil
                  </h1>
                  <h2 className="text-xl md:text-2xl text-foreground/80 font-light">
                    Data Science mentor | AI/ML Engineer
                  </h2>
                </motion.div>

                <motion.p
                  className="text-base md:text-lg text-foreground/70 max-w-2xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                 AI/ML Engineer with hands-on experience building Generative AI solutions using LLMs, LangChain, and RAG. 
Strong background in machine learning, MLOps, and backend engineering—delivering scalable AI applications with 
FastAPI, Docker, AWS, and CI/CD. Experienced in production-ready predictive modeling, cloud infrastructure, and 
modern software practices. Also served as an Assistant Professor for around two years, mentoring  
undergraduates postgraduates in programming and Software development, guiding projects, contests, and 
hackathons. Committed to continuous learning, innovation, and collaborative problem-solving.
                </motion.p>

                <motion.div
                  className="flex flex-wrap gap-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <div className="flex items-center gap-2 text-sm bg-background dark:bg-white/5 dark:backdrop-blur-sm border border-border dark:border-white/10 px-3 py-2 rounded-full dark:shadow-glow-sm">
                    <Mail className="h-4 w-4" />
                    <span>nikhildevatha.2000@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm bg-background dark:bg-white/5 dark:backdrop-blur-sm border border-border dark:border-white/10 px-3 py-2 rounded-full dark:shadow-glow-sm">
                    <MapPin className="h-4 w-4" />
                    <span>Tirupathi</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm bg-background dark:bg-white/5 dark:backdrop-blur-sm border border-border dark:border-white/10 px-3 py-2 rounded-full dark:shadow-glow-sm">
                    <Github className="h-4 w-4" />
                    <span>itsNikhil123</span>
                  </div>
                </motion.div>

                <motion.div
                  className="flex flex-wrap gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-full hover:bg-primary/90 transition-colors dark:shadow-glow-sm"
                  >
                    Contact Me
                  </a>
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-6 py-2.5 rounded-full hover:bg-secondary/80 transition-colors dark:shadow-glow-sm"
                  >
                    View Projects
                  </a>
                </motion.div>
              </>
            )}
          </div>

          <div className="md:col-span-5 flex justify-center md:justify-end">
            {isVisible && (
              <motion.div 
                className="relative"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="w-64 h-64 md:w-80 md:h-80 bg-secondary dark:bg-secondary/30 rounded-full overflow-hidden flex items-center justify-center dark:shadow-glow">
                  <div className="w-56 h-56 md:w-72 md:h-72 bg-accent dark:bg-accent/20 rounded-full overflow-hidden flex items-center justify-center">
                    <img src="/IMG_20200904_163854.jpg" alt="" />
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <a href="#about" aria-label="Scroll down">
          <div className="w-10 h-16 border-2 border-foreground/20 dark:border-white/10 rounded-full flex items-center justify-center">
            <ArrowDown className="w-4 h-4 text-foreground/50 dark:text-white/50" />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
