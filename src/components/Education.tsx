import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Calendar, GraduationCap, School } from "lucide-react";

interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  gpa?: string;
  icon: JSX.Element;
  accentDot: string;
}

const educationData: EducationItem[] = [
  {
    degree: "Master's of Computer Applications",
    institution: "Sreenivasa Institute of Technology and Management Studies",
    year: "2023",
    gpa: "7.9 GPA",
    icon: <GraduationCap className="h-6 w-6 text-neon-red" />,
    accentDot: "border-neon-red shadow-[0_0_16px_hsla(var(--neon-red),0.6)]",
  },
  {
    degree: "Bachelor's of Computer Applications",
    institution: "Vijayam Science and Arts Degree College",
    year: "2021",
    gpa: "7.9 GPA",
    icon: <GraduationCap className="h-6 w-6 text-neon-scarlet" />,
    accentDot: "border-neon-scarlet shadow-[0_0_16px_hsla(var(--neon-scarlet),0.58)]",
  },
  {
    degree: "Intermediate",
    institution: "Mangal Junior College",
    year: "2018",
    gpa: "86.8%",
    icon: <School className="h-6 w-6 text-neon-rose" />,
    accentDot: "border-neon-rose shadow-[0_0_16px_hsla(var(--neon-rose),0.58)]",
  },
  {
    degree: "Secondary School Education (SSC)",
    institution: "Z.P.H.S Damalacheruvu",
    year: "2016",
    gpa: "8.0 GPA",
    icon: <School className="h-6 w-6 text-neon-crimson" />,
    accentDot: "border-neon-crimson shadow-[0_0_16px_hsla(var(--neon-crimson),0.6)]",
  },
];

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="education" className="section-padding relative" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-14 md:mb-16">
          <span className="section-eyebrow">04 // Journey</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-3">
            <span className="text-gradient">Education</span>
          </h2>
          <div className="neon-underline" />
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Glowing vertical neon red spine */}
          <div
            aria-hidden="true"
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] md:-translate-x-1/2 bg-gradient-to-b from-neon-scarlet via-neon-red to-neon-crimson opacity-65"
          />

          <div className="space-y-8 md:space-y-10">
            {educationData.map((item, index) => {
              const isLeft = index % 2 === 0;
              return (
                <div
                  key={item.degree}
                  className="relative grid grid-cols-1 md:grid-cols-2 items-center"
                >
                  {/* Timeline node — outer wrapper keeps centering independent of Framer Motion scale */}
                  <div className="absolute left-6 md:left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                    <motion.div
                      className={`w-12 h-12 rounded-full bg-background border-2 ${item.accentDot} flex items-center justify-center`}
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.7 }}
                      transition={{ duration: 0.35, delay: index * 0.1 }}
                    >
                      <span className="font-mono font-bold text-xs text-foreground">
                        &apos;{item.year.slice(-2)}
                      </span>
                    </motion.div>
                  </div>

                  {/* Card positioned left or right on desktop */}
                  <motion.div
                    className={`pl-16 md:pl-0 ${
                      isLeft
                        ? "md:col-start-1 md:pr-12"
                        : "md:col-start-2 md:pl-12"
                    }`}
                    initial={{ opacity: 0, x: isLeft ? -24 : 24 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isLeft ? -24 : 24 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="neon-card p-5 sm:p-6 overflow-hidden">
                      <div className="dot-matrix-corner absolute top-0 right-0 w-24 h-24 pointer-events-none opacity-45" />
                      <div className="relative z-10 flex items-start gap-4">
                        <div className="shrink-0 h-12 w-12 rounded-xl bg-secondary/70 dark:bg-white/[0.04] border border-border/80 flex items-center justify-center">
                          {item.icon}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-display font-bold text-base sm:text-lg text-foreground leading-snug">
                            {item.degree}
                          </h3>
                          <p className="text-foreground/70 text-xs sm:text-sm mt-1">
                            {item.institution}
                          </p>
                          <div className="mt-3 flex items-center gap-2.5 flex-wrap">
                            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-foreground/65">
                              <Calendar className="h-3.5 w-3.5 text-neon-red" />
                              {item.year}
                            </span>
                            {item.gpa && (
                              <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-neon-red/12 border border-neon-red/30 text-foreground dark:text-neon-rose">
                                {item.gpa}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
