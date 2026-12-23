import { useState, FormEvent } from "react";
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react";
import { toast } from "sonner";
import NeonDotMatrix from "./NeonDotMatrix";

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
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Subtle fading neon dot matrix band behind the contact section */}
      <div className="absolute inset-0 z-0 opacity-60 pointer-events-none">
        <NeonDotMatrix variant="band" interactive={true} fade="vertical" spacing={28} dotSize={1.5} />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="text-center mb-14 md:mb-16">
          <span className="section-eyebrow">05 // Connect</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-3">
            <span className="text-gradient">Contact Me</span>
          </h2>
          <div className="neon-underline" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-5xl mx-auto">
          <div className="md:col-span-5">
            <div className="neon-card p-6 sm:p-7 h-full overflow-hidden">
              <div className="dot-matrix-corner absolute top-0 right-0 w-32 h-32 pointer-events-none opacity-55" />
              <div className="relative z-10">
                <h3 className="text-xl font-display font-semibold mb-3 text-foreground">
                  Get In Touch
                </h3>
                <p className="text-foreground/72 text-sm md:text-base leading-relaxed mb-7">
                  Feel free to reach out for any questions or opportunities. I&apos;m always open to
                  discussing new projects, creative ideas, or ways to be part of your vision.
                </p>

                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="bg-neon-red/12 border border-neon-red/30 p-3 rounded-xl shrink-0">
                      <Mail className="h-4 w-4 text-neon-red" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-mono text-xs uppercase tracking-wider text-foreground/60 mb-0.5">
                        Email
                      </h4>
                      <a
                        href="mailto:nikhildevatha.2000@gmail.com"
                        className="text-foreground/90 text-sm hover:text-neon-rose transition-colors break-all"
                      >
                        nikhildevatha.2000@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-neon-scarlet/12 border border-neon-scarlet/30 p-3 rounded-xl shrink-0">
                      <Phone className="h-4 w-4 text-neon-scarlet" />
                    </div>
                    <div>
                      <h4 className="font-mono text-xs uppercase tracking-wider text-foreground/60 mb-0.5">
                        Phone
                      </h4>
                      <a
                        href="tel:7013112211"
                        className="text-foreground/90 text-sm hover:text-neon-scarlet transition-colors"
                      >
                        7013112211
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-neon-crimson/12 border border-neon-crimson/35 p-3 rounded-xl shrink-0">
                      <MapPin className="h-4 w-4 text-neon-rose" />
                    </div>
                    <div>
                      <h4 className="font-mono text-xs uppercase tracking-wider text-foreground/60 mb-0.5">
                        Location
                      </h4>
                      <p className="text-foreground/90 text-sm">Tirupathi</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="neon-card p-6 sm:p-7 overflow-hidden"
            >
              <div className="grid grid-cols-1 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-mono text-xs uppercase tracking-wider mb-2 text-foreground/75"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 border border-border/80 rounded-xl focus:outline-none focus:border-neon-red/65 focus:ring-2 focus:ring-neon-red/20 transition-all bg-background/70 text-foreground text-sm"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block font-mono text-xs uppercase tracking-wider mb-2 text-foreground/75"
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 border border-border/80 rounded-xl focus:outline-none focus:border-neon-red/65 focus:ring-2 focus:ring-neon-red/20 transition-all bg-background/70 text-foreground text-sm"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-mono text-xs uppercase tracking-wider mb-2 text-foreground/75"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-2.5 border border-border/80 rounded-xl focus:outline-none focus:border-neon-red/65 focus:ring-2 focus:ring-neon-red/20 transition-all resize-none bg-background/70 text-foreground text-sm"
                    placeholder="Hello, I'd like to talk about..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 bg-neon-gradient text-white font-semibold px-6 py-3 rounded-xl shadow-glow hover:shadow-glow-lg transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-70 text-sm"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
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
