import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award } from "lucide-react";

interface Skill {
  name: string;
  image: string;
  wide?: boolean;
  darkTile?: boolean;
}

interface SkillCategory {
  title: string;
  accent: string;
  dotColor: string;
  borderHover: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    accent: "text-neon-red",
    dotColor: "bg-neon-red shadow-[0_0_8px_hsl(var(--neon-red))]",
    borderHover: "hover:border-neon-red/50 hover:shadow-[0_0_20px_hsla(var(--neon-red),0.2)]",
    skills: [
      { name: "JavaScript", image: "/icons8-javascript.svg" },
      { name: "TypeScript", image: "/icons8-typescript.svg" },
      { name: "Java", image: "/icons8-java.svg" },
      { name: "Python", image: "/icons8-python.svg" },
    ],
  },
  {
    title: "Frameworks & Libraries",
    accent: "text-neon-scarlet",
    dotColor: "bg-neon-scarlet shadow-[0_0_8px_hsl(var(--neon-scarlet))]",
    borderHover: "hover:border-neon-scarlet/50 hover:shadow-[0_0_20px_hsla(var(--neon-scarlet),0.2)]",
    skills: [
      { name: "React", image: "/icons8-react-native.svg" },
      { name: "Next.js", image: "/nextjs-icon-svgrepo-com.svg" },
      { name: "Express.js", image: "/icons8-express-js.svg" },
      { name: "NumPy", image: "/icons8-numpy.svg" },
      {
        name: "Pandas",
        image: "https://img.icons8.com/?size=100&id=xSkewUSqtErH&format=png&color=000000",
      },
      { name: "Scikit-learn", image: "/scikitlearn.svg" },
      {
        name: "TensorFlow",
        image: "https://img.icons8.com/?size=100&id=n3QRpDA7KZ7P&format=png&color=000000",
      },
    ],
  },
  {
    title: "Modern Databases",
    accent: "text-neon-rose",
    dotColor: "bg-neon-rose shadow-[0_0_8px_hsl(var(--neon-rose))]",
    borderHover: "hover:border-neon-rose/50 hover:shadow-[0_0_20px_hsla(var(--neon-rose),0.2)]",
    skills: [
      { name: "MySQL", image: "/icons8-mysql-logo.svg" },
      { name: "MongoDB", image: "/mongodb-svgrepo-com.svg" },
      { name: "PostgreSQL", image: "/icons8-postgresql.svg" },
      {
        name: "ChromaDB",
        image:
          "https://www.trychroma.com/_next/static/immutable/media/chroma-wordmark.3omc55d6a9e1l.svg",
        wide: true,
      },
      { name: "Pinecone", image: "/pinecone-icon-seeklogo.svg" },
    ],
  },
  {
    title: "AI & LLM Ecosystem",
    accent: "text-neon-red",
    dotColor: "bg-neon-red shadow-[0_0_8px_hsl(var(--neon-red))]",
    borderHover: "hover:border-neon-red/50 hover:shadow-[0_0_20px_hsla(var(--neon-red),0.2)]",
    skills: [
      { name: "LangChain", image: "/langchain.svg" },
      { name: "MCP", image: "/mcp.svg" },
      { name: "Claude Code", image: "/claudecode-color.svg" },
      { name: "vLLM", image: "/vllm-color.svg" },
      { name: "Ollama", image: "/ollama.svg" },
    ],
  },
  {
    title: "Project Management",
    accent: "text-neon-crimson",
    dotColor: "bg-neon-crimson shadow-[0_0_8px_hsl(var(--neon-crimson))]",
    borderHover: "hover:border-neon-crimson/50 hover:shadow-[0_0_20px_hsla(var(--neon-crimson),0.2)]",
    skills: [
      { name: "Git", image: "/icons8-git.svg" },
      { name: "GitHub", image: "/icons8-github.svg", darkTile: true },
      { name: "Jira", image: "/icons8-jira.svg" },
    ],
  },
];

const certificates = [
  {
    title: "ChatGPT Prompt Engineering for Developers",
    issuer: "Deeplearning.ai",
    details: "Prompt Engineering, Chain-of-Thought, Transformers",
    barClass: "from-neon-scarlet to-neon-red",
  },
  {
    title: "JavaScript RAG Web Apps with LlamaIndex",
    issuer: "Deeplearning.ai",
    details: "AI Frameworks, Search and Retrieval",
    barClass: "from-neon-red to-neon-crimson",
  },
  {
    title: "Building APIs With Modern Java",
    issuer: "Coursera",
    details: "Spring, Microservices, RESTful APIs",
    barClass: "from-neon-rose to-neon-red",
  },
  {
    title: "Certified Data Scientist",
    issuer: "Datamites",
    details: "Data Science, Machine Learning, Deep Learning",
    barClass: "from-neon-crimson to-neon-scarlet",
  },
];

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.12 });

  return (
    <section id="skills" className="section-padding relative" ref={ref}>
      <div className="container mx-auto">
        <div className="text-center mb-14 md:mb-16">
          <span className="section-eyebrow">02 // Stack</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-3">
            <span className="text-gradient">Technical Skills</span>
          </h2>
          <div className="neon-underline" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              className={`neon-card p-6 sm:p-7 overflow-hidden ${
                categoryIndex === skillCategories.length - 1 ? "md:col-span-2" : ""
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.45, delay: categoryIndex * 0.08 }}
            >
              <div className="dot-matrix-corner absolute top-0 right-0 w-36 h-36 pointer-events-none opacity-55" />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-lg sm:text-xl font-display font-semibold flex items-center gap-2.5 text-foreground">
                    <span className={`h-2.5 w-2.5 rounded-full ${category.dotColor}`} />
                    {category.title}
                  </h3>
                  <span className={`font-mono text-xs ${category.accent} opacity-80`}>
                    {String(category.skills.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className={`group flex flex-col items-center justify-center gap-2.5 rounded-xl border border-border/70 bg-secondary/45 dark:bg-white/[0.03] px-3 py-4 transition-all duration-300 hover:-translate-y-0.5 ${category.borderHover}`}
                    >
                      <div
                        className={`h-12 rounded-xl p-2 flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-110 ${
                          skill.wide ? "w-auto min-w-[5.25rem] px-3" : "w-12"
                        } ${
                          skill.darkTile
                            ? "bg-zinc-900 border border-white/15"
                            : "bg-white/95 dark:bg-white/90"
                        }`}
                      >
                        <img
                          src={skill.image}
                          alt={skill.name}
                          className="h-full w-full object-contain"
                          loading="lazy"
                        />
                      </div>
                      <span className="text-xs sm:text-sm font-medium text-foreground/85 text-center leading-tight">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certificates */}
        <div className="mt-16">
          <div className="flex items-center justify-center gap-2.5 mb-8">
            <Award className="h-5 w-5 text-neon-red" />
            <h3 className="text-2xl font-display font-semibold text-foreground">
              Certificates
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {certificates.map((cert, index) => (
              <motion.div
                key={cert.title}
                className="neon-card p-6 overflow-hidden flex flex-col justify-between hover-scale"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.45, delay: 0.25 + index * 0.08 }}
              >
                <div
                  className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${cert.barClass}`}
                />
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-neon-rose">
                    {cert.issuer}
                  </span>
                  <h4 className="font-display font-semibold text-base mt-2 mb-2 text-foreground leading-snug">
                    {cert.title}
                  </h4>
                </div>
                <p className="text-foreground/65 text-xs leading-relaxed mt-3">
                  {cert.details}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
