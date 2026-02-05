import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Mail, Phone, MapPin, Copy, Check, ExternalLink } from 'lucide-react';

const socialLinks = [
  { name: 'Behance', url: 'https://www.behance.net/sejalthakur5', icon: '🎨' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/sejal-thakur', icon: '💼' },
  { name: 'Instagram', url: 'https://instagram.com/sej_creative.hub_00', icon: '📸' },
];

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <section id="contact" className="py-24 lg:py-32 relative overflow-hidden" ref={ref}>
      {/* Background effects */}
      <div className="absolute -left-64 top-1/4 w-96 h-96 rounded-full bg-neon-purple/10 blur-[100px]" />
      <div className="absolute -right-64 bottom-1/4 w-96 h-96 rounded-full bg-neon-magenta/10 blur-[100px]" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Have a project in mind? Let's create something amazing together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <form className="space-y-6">
              <div className="relative">
                <motion.input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-6 py-4 rounded-xl glass border border-border/50 bg-transparent text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none transition-all duration-300"
                  whileFocus={{ boxShadow: "0 0 20px hsl(185 100% 50% / 0.2)" }}
                />
              </div>
              
              <div className="relative">
                <motion.input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-6 py-4 rounded-xl glass border border-border/50 bg-transparent text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none transition-all duration-300"
                  whileFocus={{ boxShadow: "0 0 20px hsl(185 100% 50% / 0.2)" }}
                />
              </div>
              
              <div className="relative">
                <motion.textarea
                  placeholder="Your Message"
                  rows={5}
                  className="w-full px-6 py-4 rounded-xl glass border border-border/50 bg-transparent text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none transition-all duration-300 resize-none"
                  whileFocus={{ boxShadow: "0 0 20px hsl(185 100% 50% / 0.2)" }}
                />
              </div>

              <motion.button
                type="submit"
                className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-lg relative overflow-hidden group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={(e) => {
                  e.preventDefault();
                  // Visual-only form for now
                }}
              >
                <span className="relative z-10">Send Message</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ backgroundSize: "200% 100%" }}
                  animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="space-y-8"
          >
            {/* Email */}
            <motion.div
              className="glass rounded-xl p-6 flex items-center gap-4 group cursor-pointer"
              onClick={() => copyToClipboard('sejalthakur9213@gmail.com', 'email')}
              whileHover={{ scale: 1.02, borderColor: "hsl(185 100% 50% / 0.3)" }}
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="text-foreground font-medium">sejalthakur9213@gmail.com</p>
              </div>
              {copiedField === 'email' ? (
                <Check className="w-5 h-5 text-green-500" />
              ) : (
                <Copy className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              )}
            </motion.div>

            {/* Phone */}
            <motion.div
              className="glass rounded-xl p-6 flex items-center gap-4 group cursor-pointer"
              onClick={() => copyToClipboard('9354550110', 'phone')}
              whileHover={{ scale: 1.02, borderColor: "hsl(185 100% 50% / 0.3)" }}
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <Phone className="w-6 h-6 text-accent" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="text-foreground font-medium">+91 9354550110</p>
              </div>
              {copiedField === 'phone' ? (
                <Check className="w-5 h-5 text-green-500" />
              ) : (
                <Copy className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              )}
            </motion.div>

            {/* Location */}
            <motion.div
              className="glass rounded-xl p-6 flex items-center gap-4"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="text-foreground font-medium">Ghaziabad, Uttar Pradesh, India</p>
              </div>
            </motion.div>

            {/* Social Links */}
            <div className="pt-4">
              <p className="text-sm text-muted-foreground mb-4">Connect on social</p>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass rounded-xl p-4 flex items-center gap-3 group"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="text-2xl">{social.icon}</span>
                    <span className="text-foreground font-medium hidden sm:inline">{social.name}</span>
                    <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
