
import { CheckCircle } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="section-padding bg-secondary/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gradient inline-block mb-3">
            About Me
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6">
            <div className="p-6 bg-background rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-4">Professional Profile</h3>
              <p className="text-foreground/80 mb-6">
                Highly motivated Software Developer with a strong foundation in Java, Oracle DB and other RDBMS software. 
                Proven ability to collaborate with cross-functional teams to deliver user-friendly applications, and delivering 
                the projects with sheer performance and sustainability.
              </p>
              
              <h3 className="text-xl font-semibold mb-4">What I Offer</h3>
              <ul className="space-y-3">
                {[
                  "Full-stack development with Java and modern frontend frameworks",
                  "Database design and optimization",
                  "Responsive web application development",
                  "Cross-functional team collaboration",
                  "User-focused application design",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-background p-6 rounded-lg shadow-sm hover-scale">
                <h3 className="font-display text-lg font-semibold mb-2">Languages</h3>
                <ul className="space-y-2">
                  {["English", "Telugu", "Tamil", "Hindi"].map((lang, index) => (
                    <li key={index} className="text-foreground/80 flex items-center gap-2">
                      <span className="block w-3 h-3 rounded-full bg-primary"></span>
                      {lang}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-background p-6 rounded-lg shadow-sm hover-scale">
                <h3 className="font-display text-lg font-semibold mb-2">Soft Skills</h3>
                <ul className="space-y-2">
                  {["Presentation", "Adaptability", "Creativity"].map((skill, index) => (
                    <li key={index} className="text-foreground/80 flex items-center gap-2">
                      <span className="block w-3 h-3 rounded-full bg-primary"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-background p-6 rounded-lg shadow-sm hover-scale sm:col-span-2">
                <h3 className="font-display text-lg font-semibold mb-2">Interests</h3>
                <p className="text-foreground/80">
                  Reading Tech articles | Watching videos on web design | Screenplay writing
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
