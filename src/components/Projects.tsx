
import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface Project {
  title: string;
  description: string;
  technologies: string[];
  image: string;
}

const projects: Project[] = [
  {
    title: "ChatXbot",
    description: "A Multiturn Contextual chatbot, Built using React and Express along with Google Gemini 1.5 Pro API.",
    technologies: ["Python", "Tkinter", "Express.js"],
    image: "/robot-framework.svg",
  },
  {
    title: "E-Book Library",
    description: "A Ebook library application built around JAVA and RESTful APIs, capable of doing CRUD operations, with modern UI elements and Responsive design",
    technologies: ["JavaScript", "Express.js", "React"],
    image: "/images.jpg",
  },
  {
    title: "LiverAppolo",
    description: "A machine learning-powered web application for predicting liver disease using patient medical data. Built with FastAPI, scikit-learn, and deployed on Render.",
    technologies: ["Python", "Sckit-learn", "FastAPI"],
    image: "/42361.jpg",
  },
];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      className="group relative overflow-hidden rounded-lg hover-scale bg-white"
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-80 transition-opacity group-hover:opacity-100 z-10"></div>
      
      <div className="relative h-64 w-full overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      
      <div className="absolute inset-0 z-20 flex flex-col justify-end p-6">
        <h3 className="font-display text-xl font-bold text-white mb-2">{project.title}</h3>
        <p className="text-white/80 text-sm mb-4 line-clamp-3">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech, techIndex) => (
            <span
              key={techIndex}
              className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-white text-xs font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="section-padding bg-secondary/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gradient inline-block mb-3">
            Projects
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
