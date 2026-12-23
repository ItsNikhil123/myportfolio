import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code2 } from "lucide-react";

interface Project {
  title: string;
  description: string;
  technologies: string[];
  image: string;
  isVector?: boolean;
  accentGradient: string;
}

const projects: Project[] = [
  {
    title: "ChatXbot",
    description:
      "A multiturn contextual chatbot built using React and Express along with the Google Gemini 1.5 Pro API.",
    technologies: ["Python", "Tkinter", "Express.js"],
    image: "/robot-framework.svg",
    isVector: true,
    accentGradient: "from-neon-red/30 via-neon-crimson/20 to-transparent",
  },
  {
    title: "E-Book Library",
    description:
      "An e-book library application built around Java and RESTful APIs, capable of CRUD operations with modern UI elements and responsive design.",
    technologies: ["JavaScript", "Express.js", "React"],
    image: "/images.jpg",
    accentGradient: "from-neon-crimson/30 via-neon-scarlet/20 to-transparent",
  },
  {
    title: "LiverAppolo",
    description:
      "A machine learning-powered web application for predicting liver disease using patient medical data. Built with FastAPI, scikit-learn, and deployed on Render.",
    technologies: ["Python", "Scikit-learn", "FastAPI"],
    image: "/42361.jpg",
    accentGradient: "from-neon-scarlet/30 via-neon-red/20 to-transparent",
  },
];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.article
      ref={ref}
      className="group neon-card overflow-hidden flex flex-col hover-scale"
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      {/* Image stage with subtle neon red overlay & dot texture */}
      <div className="relative h-56 w-full overflow-hidden bg-zinc-950">
        {project.isVector ? (
          <div className="relative h-full w-full flex items-center justify-center bg-gradient-to-br from-zinc-900 via-[#14070a] to-[#28060e] p-10">
            <div
              className="absolute inset-0 opacity-50"
              style={{
                backgroundImage:
                  "radial-gradient(hsla(var(--neon-red), 0.65) 1.25px, transparent 1.25px)",
                backgroundSize: "16px 16px",
                maskImage: "radial-gradient(circle, black 30%, transparent 80%)",
                WebkitMaskImage: "radial-gradient(circle, black 30%, transparent 80%)",
              }}
            />
            <img
              src={project.image}
              alt={project.title}
              className="relative z-10 h-28 w-28 object-contain drop-shadow-[0_0_24px_rgba(255,26,64,0.55)] transition-transform duration-500 group-hover:scale-110 invert dark:invert"
            />
          </div>
        ) : (
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-background/90 opacity-90" />
        <div
          className={`absolute inset-0 bg-gradient-to-br ${project.accentGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
        />

        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-background/75 backdrop-blur-md border border-white/15 px-3 py-1 font-mono text-[11px] text-neon-rose">
          <Code2 className="h-3 w-3" />
          0{index + 1}
        </span>
      </div>

      {/* Card content */}
      <div className="relative flex flex-col flex-1 p-6 pt-3">
        <div className="dot-matrix-corner absolute bottom-0 right-0 w-24 h-24 pointer-events-none opacity-40 rotate-90" />
        <div className="relative z-10 flex flex-col flex-1">
          <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-neon-rose transition-colors">
            {project.title}
          </h3>
          <p className="text-foreground/72 text-sm leading-relaxed mb-5 flex-1">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mt-auto">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[11px] px-3 py-1 rounded-full bg-neon-red/10 border border-neon-red/30 text-foreground/90 dark:text-neon-rose"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="section-padding relative">
      <div className="container mx-auto">
        <div className="text-center mb-14 md:mb-16">
          <span className="section-eyebrow">03 // Work</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-3">
            <span className="text-gradient">Featured Projects</span>
          </h2>
          <div className="neon-underline" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
