
import { useState, FormEvent } from "react";
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Message sent successfully!");
      setFormData({
        name: "",
        email: "",
        message: "",
      });
    }, 1500);
  };

  return (
    <section id="contact" className="section-padding bg-secondary/30 dark:bg-background/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-gradient inline-block mb-3">
            Contact Me
          </h2>
          <div className="w-16 sm:w-20 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-8 md:gap-8">
          <div className="md:col-span-5">
            <div className="bg-white dark:bg-secondary p-5 sm:p-6 rounded-xl shadow-md border border-border h-full hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-lg md:text-xl font-display font-semibold mb-4 md:mb-6 text-foreground">Get In Touch</h3>
              <p className="text-foreground/70 text-sm md:text-base mb-6">
                Feel free to reach out to me for any questions or opportunities. I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
              
              <div className="space-y-4 md:space-y-5">
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="bg-primary/10 p-2.5 md:p-3 rounded-full">
                    <Mail className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xs md:text-sm font-semibold text-foreground">Email</h4>
                    <a
                      href="mailto:nikhildevatha.2000@gmail.com"
                      className="text-foreground/70 text-xs md:text-sm hover:text-primary transition-colors break-all"
                    >
                      nikhildevatha.2000@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="bg-primary/10 p-2.5 md:p-3 rounded-full">
                    <Phone className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xs md:text-sm font-semibold text-foreground">Phone</h4>
                    <a
                      href="tel:7013112211"
                      className="text-foreground/70 text-xs md:text-sm hover:text-primary transition-colors"
                    >
                      7013112211
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="bg-primary/10 p-2.5 md:p-3 rounded-full">
                    <MapPin className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xs md:text-sm font-semibold text-foreground">Location</h4>
                    <p className="text-foreground/70 text-xs md:text-sm">Tirupathi</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="md:col-span-7">
            <form 
              onSubmit={handleSubmit}
              className="bg-white dark:bg-secondary p-5 sm:p-6 rounded-xl shadow-md border border-border hover:shadow-lg transition-shadow duration-300"
            >
              <div className="grid grid-cols-1 gap-5 md:gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs md:text-sm font-medium mb-1.5 md:mb-2 text-foreground">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-3 md:px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-background text-foreground text-sm"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-xs md:text-sm font-medium mb-1.5 md:mb-2 text-foreground">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-3 md:px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-background text-foreground text-sm"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-xs md:text-sm font-medium mb-1.5 md:mb-2 text-foreground">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-3 md:px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none bg-background text-foreground text-sm"
                    placeholder="Hello, I'd like to talk about..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-70 text-sm"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
