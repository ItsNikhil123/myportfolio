
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Calendar, GraduationCap, School } from "lucide-react";

interface Education {
  degree: string;
  institution: string;
  year: string;
  gpa?: string;
  details?: string;
  icon: JSX.Element;
}

const educationData: Education[] = [
  {
    degree: "Master's of Computer Applications",
    institution: "Sreenivasa Institute of technology and management studies",
    year: "2023",
    gpa: "7.9 GPA",
    icon: <GraduationCap className="h-10 w-10 text-primary" />,
  },
  {
    degree: "Bachelor's of Computer Applications",
    institution: "Vijayam science and arts degree college",
    year: "2021",
    gpa: "7.9 GPA",
    icon: <GraduationCap className="h-10 w-10 text-primary" />,
  },
  {
    degree: "Intermediate",
    institution: "Mangal Junior College",
    year: "2018",
    gpa: "86.8%",
    icon: <School className="h-10 w-10 text-primary" />,
  },
  {
    degree: "Secondary School Education (SSC)",
    institution: "Z.P.H.S Damalacheruvu",
    year: "2016",
    gpa: "8.0 GPA",
    icon: <School className="h-10 w-10 text-primary" />,
  },
];

const TimelineItem = ({ 
  item, 
  index, 
  isInView 
}: { 
  item: Education; 
  index: number;
  isInView: boolean;
}) => {
  const isEven = index % 2 === 0;
  
  return (
    <div className={`relative flex md:contents ${isEven ? '' : 'flex-row-reverse'}`}>
      <motion.div
        className={`col-start-1 col-end-2 mr-10 md:mx-auto relative`}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.3, delay: index * 0.1 }}
      >
        <div className="h-full w-6 flex items-center justify-center">
          <div className="h-full w-0.5 bg-primary pointer-events-none"></div>
        </div>
        <div className="w-12 h-12 absolute top-1/2 -mt-6 rounded-full bg-secondary border-2 border-primary flex items-center justify-center">
          <span className="text-primary font-mono font-bold text-sm">{item.year.slice(-2)}</span>
        </div>
      </motion.div>
      
      <motion.div
        className={`bg-white dark:bg-secondary shadow-md rounded-xl p-5 sm:p-6 my-4 md:my-6 ml-4 sm:ml-5 md:ml-0 md:mr-0 md:w-5/12 flex flex-col sm:flex-row gap-3 sm:gap-4 border border-border hover:shadow-lg transition-shadow duration-300`}
        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? -50 : 50 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
      >
        <div className="shrink-0 bg-primary/10 h-14 w-14 sm:h-16 sm:w-16 rounded-lg flex items-center justify-center mx-auto sm:mx-0">
          {item.icon}
        </div>
        <div className="text-center sm:text-left">
          <h3 className="font-display font-bold text-base sm:text-lg text-foreground line-clamp-2">{item.degree}</h3>
          <p className="text-foreground/70 text-xs sm:text-sm line-clamp-2">{item.institution}</p>
          <div className="mt-2 flex items-center justify-center sm:justify-start gap-2 flex-wrap">
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3 text-foreground/60" />
              <span className="text-xs text-foreground/60">{item.year}</span>
            </div>
            {item.gpa && (
              <span className="bg-secondary text-secondary-foreground dark:bg-primary/10 dark:text-primary text-xs px-2 py-0.5 rounded-full">
                {item.gpa}
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="education" className="section-padding bg-background" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-gradient inline-block mb-3">
            Education
          </h2>
          <div className="w-16 sm:w-20 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="hidden md:flex md:col-span-2 lg:col-span-3"></div>
          <div className="md:col-span-8 lg:col-span-6">
            <div className="flex flex-col md:grid grid-cols-9">
              {educationData.map((item, index) => (
                <div className="col-span-9" key={index}>
                  <TimelineItem item={item} index={index} isInView={isInView} />
                </div>
              ))}
            </div>
          </div>
          <div className="hidden md:flex md:col-span-2 lg:col-span-3"></div>
        </div>
      </div>
    </section>
  );
};

export default Education;
