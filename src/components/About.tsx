import { CheckCircle2, Globe2, Heart, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const offerings = [
  "Generative AI & LLM Solutions: Building intelligent applications, custom chatbots, and specialized search tools using advanced RAG architectures, LangChain, and Large Language Models.",
  "End-to-End MLOps & Deployment: Setting up robust pipelines to transition machine learning models from research to production, utilizing Docker, AWS, and automated CI/CD workflows.",
  "Scalable Backend Engineering: Developing fast, secure, and reliable APIs and application backends using FastAPI to power data-driven applications.",
  "Predictive Modeling & Analytics: Designing and training traditional machine learning models to solve complex forecasting, classification, and data analysis problems.",
  "Technical Mentorship & Training: Providing expert guidance, code reviews, and structured workshops for developers, engineering teams, or academic cohorts.",
];

const languages = ["English", "Telugu", "Tamil", "Hindi"];
const softSkills = ["Presentation", "Adaptability", "Creativity"];

const About = () => {
  return (
    <section id="about" className="section-padding relative">
      <div className="container mx-auto">
        <div className="text-center mb-14 md:mb-16">
          <span className="section-eyebrow">01 // About</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-3">
            <span className="text-gradient">About Me</span>
          </h2>
          <div className="neon-underline" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Profile & offerings */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="neon-card p-6 sm:p-8 h-full overflow-hidden">
              <div className="dot-matrix-corner absolute top-0 right-0 w-44 h-44 pointer-events-none opacity-65" />

              <div className="relative z-10">
                <h3 className="text-xl font-display font-semibold mb-4 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-neon-red shadow-[0_0_8px_hsl(var(--neon-red))]" />
                  Professional Profile
                </h3>
                <p className="text-foreground/78 leading-relaxed mb-8">
                  I am an <strong className="text-foreground">AI/ML Engineer</strong> specializing
                  in building and scaling Generative AI solutions using LLMs, LangChain, and RAG.
                  With a strong foundation in MLOps and Backend Engineering (FastAPI, Docker, AWS),
                  I bridge the gap between complex machine learning models and production-ready
                  applications. Beyond engineering, my 2-year background as an{" "}
                  <strong className="text-foreground">Assistant Professor</strong> highlights my
                  leadership skills in mentoring developers, guiding hackathons, and managing software
                  projects. I am driven by continuous learning and collaborative problem-solving to
                  build innovative, scalable technology.
                </p>

                <h3 className="text-xl font-display font-semibold mb-4 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-neon-scarlet shadow-[0_0_8px_hsl(var(--neon-scarlet))]" />
                  What I Offer
                </h3>
                <ul className="space-y-3.5">
                  {offerings.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-neon-red shrink-0 mt-0.5" />
                      <span className="text-foreground/78 text-sm sm:text-base leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Right side cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            <motion.div
              className="neon-card p-6 overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="dot-matrix-corner absolute top-0 right-0 w-28 h-28 pointer-events-none opacity-55" />
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-neon-red/12 border border-neon-red/30 mb-4">
                  <Globe2 className="h-5 w-5 text-neon-red" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-3">Languages</h3>
                <div className="flex flex-wrap gap-2">
                  {languages.map((lang) => (
                    <span
                      key={lang}
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm font-medium bg-secondary/70 border border-border/80 hover:border-neon-red/45 transition-colors"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-neon-red" />
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              className="neon-card p-6 overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.18 }}
            >
              <div className="dot-matrix-corner absolute top-0 right-0 w-28 h-28 pointer-events-none opacity-55" />
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-neon-crimson/12 border border-neon-crimson/35 mb-4">
                  <Sparkles className="h-5 w-5 text-neon-rose" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-3">Soft Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {softSkills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm font-medium bg-secondary/70 border border-border/80 hover:border-neon-crimson/45 transition-colors"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-neon-rose" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              className="neon-card p-6 sm:col-span-2 lg:col-span-1 overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.26 }}
            >
              <div className="dot-matrix-corner absolute top-0 right-0 w-28 h-28 pointer-events-none opacity-55" />
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-neon-scarlet/12 border border-neon-scarlet/30 mb-4">
                  <Heart className="h-5 w-5 text-neon-scarlet" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">Interests</h3>
                <p className="text-foreground/75 text-sm sm:text-base leading-relaxed">
                  Reading Tech articles &bull; Watching videos on web design &bull; Screenplay
                  writing
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
