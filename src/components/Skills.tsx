
import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface SkillCategory {
  title: string;
  skills: {
    name: string;
    image: string
  }[];
}

const skillCategories = [
  {
      title: "Programming Languages",
      skills: [
        { name: "JavaScript", image: "/icons8-javascript.svg" },
        { name: "TypeScript", image: "/icons8-typescript.svg" },
          { name: "Java", image: "/icons8-java.svg" },
          { name: "Python", image: "/icons8-python.svg" }
      ]
  },
  {
      title: "Frameworks and Libraries",
      skills: [
          { name: "React", image: "/icons8-react-native.svg" },
          { name: "Next.js", image: "/nextjs-icon-svgrepo-com.svg" },
          { name: "Express.js", image: "/icons8-express-js.svg" },
          { name: "NumPy", image: "/icons8-numpy.svg" },
          { name: "Pandas", image: "https://img.icons8.com/?size=100&id=xSkewUSqtErH&format=png&color=000000" },
          { name: "Scikit-learn", image: "/scikitlearn.svg" },
          { name: "TensorFlow", image: "https://img.icons8.com/?size=100&id=n3QRpDA7KZ7P&format=png&color=000000" },
      ]
  },
  {
      title: "Modern Databases",
      skills: [
          { name: "MySQL", image: "/icons8-mysql-logo.svg" },
          { name: "MongoDB", image: "/mongodb-svgrepo-com.svg" },
          { name: "PostgreSQL", image: "/icons8-postgresql.svg" },
          { name: "ChromaDB", image: "https://www.trychroma.com/_next/static/immutable/media/chroma-wordmark.3omc55d6a9e1l.svg" },
          { name: "Pinecone", image: "/pinecone-icon-seeklogo.svg"},
      ]
  },
  {
    title: "Project Management",
    skills: [
        { name: "Git", image: "/icons8-git.svg" },
        { name: "GitHub", image: "/icons8-github.svg" },
        { name:"Jira", image: "/icons8-jira.svg" }
    ]
  },
  {
    title: "AI",
    skills: [
        { name: "LangChain", image: "public/langchain.svg" },
        { name: "MCP", image: "/mcp.svg" },
        { name:"Claude Code", image: "/claudecode-color.svg" },
        { name:"vLLM", image: "/vllm-color.svg" },
        { name:"ollama", image: "/ollama.svg" }
    ]
  }
];

const SkillBar = ({ skill, inView }: { skill: { name: string, image: string}; inView: boolean }) => {
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <img className="w-16 h-16 aspect-square object-contain p-1 mt-1"src={skill.image}/>
        <span className="text-sm font-medium text-foreground mt-5">{skill.name}</span>
      </div>
    </div>
  );
};

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="skills" className="section-padding bg-background" ref={ref}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gradient inline-block mb-3">
            Technical Skills
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              className="bg-white dark:bg-secondary rounded-lg shadow-sm p-6 border border-border"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
            >
              <h3 className="text-xl font-display font-semibold mb-6 text-foreground">{category.title}</h3>
              <div>
                {category.skills.map((skill, skillIndex) => (
                  <SkillBar key={skillIndex} skill={skill} inView={isInView} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 bg-secondary/50 dark:bg-secondary/30 rounded-lg p-8 border border-border">
          <h3 className="text-xl font-display font-semibold mb-6 text-center text-foreground">Certificates</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              {
                title: "ChatGPT Prompt Engineering for developers",
                issuer: "Deeplearning.ai",
                details: "Prompt Engineering , ChainOfThought , Transformers",
              },
              {
                title: "JavaScript RAG Web Apps with LlamaIndex",
                issuer: "Deeplearning.ai",
                details: "AI Frameworks , Search and Retrieval",
              },
              {
                title: "Building APIs With modern JAVA",
                issuer: "Coursera",
                details: "Spring , Microservices , RESTful APIs",
              },
              {
                title: "Certified Data Scintist",
                issuer: "Datamites",
                details: "DataScience, Machine Learning , Deep learning"
              },
            ].map((cert, index) => (
              <motion.div
                key={index}
                className="bg-white dark:bg-secondary p-6 rounded-lg shadow-sm border border-border hover-scale"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              >
                <h4 className="font-semibold text-lg mb-2 text-foreground">{cert.title}</h4>
                <p className="text-foreground/70 text-sm mb-1">{cert.issuer}</p>
                {cert.details && <p className="text-foreground/60 text-xs">{cert.details}</p>}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
