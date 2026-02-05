import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, Award, MapPin, Calendar } from 'lucide-react';
import TiltCard from './TiltCard';

const stats = [
  { value: '2+', label: 'Years Experience', icon: Calendar },
  { value: '10+', label: 'Brands Served', icon: Briefcase },
  { value: '50+', label: 'Projects Done', icon: Award },
];

const skills = [
  { name: 'Adobe Photoshop', category: 'Design' },
  { name: 'Adobe Illustrator', category: 'Design' },
  { name: 'Adobe Dimension', category: 'Design' },
  { name: 'Figma', category: 'Design' },
  { name: 'Canva', category: 'Design' },
  { name: 'VN Editor', category: 'Video' },
  { name: 'CapCut', category: 'Video' },
];

const experience = [
  {
    title: 'Graphic Designer & Social Media Executive',
    period: 'August 2025 – Present',
    description: 'Delivering consistent, high-quality graphic designs and maintaining visual consistency across all digital platforms.',
  },
  {
    title: 'Graphic Designer',
    period: 'June 2024 – July 2025',
    description: 'Designed social media creatives for a baby care brand. Managed content scheduling and assisted in influencer campaigns.',
  },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 lg:py-32 relative overflow-hidden" ref={ref}>
      {/* Background effects */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-background to-transparent" />
      <div className="absolute -left-64 top-1/4 w-96 h-96 rounded-full bg-neon-purple/10 blur-[100px]" />
      <div className="absolute -right-64 bottom-1/4 w-96 h-96 rounded-full bg-neon-cyan/10 blur-[100px]" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4">
            <span className="gradient-text">About Me</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Creative designer passionate about crafting visually stunning experiences
          </p>
        </motion.div>

        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <p className="text-lg text-foreground/80 leading-relaxed mb-4">
            I'm a creative graphic designer with experience in <span className="text-primary">branding</span>, 
            <span className="text-accent"> social media creatives</span>, and <span className="text-secondary">print design</span>. 
            Skilled in managing multiple digital platforms, editing reels, creating AI-based visual 
            and video content, and designing professional presentations.
          </p>
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>Ghaziabad, Uttar Pradesh, India</span>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
              className="glass rounded-2xl p-8 text-center border-glow-cyan hover:border-glow-magenta transition-all duration-500"
            >
              <stat.icon className="w-8 h-8 mx-auto mb-4 text-primary" />
              <div className="text-4xl font-display font-bold gradient-text mb-2">{stat.value}</div>
              <div className="text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mb-20"
        >
          <h3 className="text-2xl font-display font-bold text-center mb-8">
            Tools & <span className="text-primary">Skills</span>
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {skills.map((skill, index) => (
              <TiltCard key={skill.name} index={index}>
                <div className="glass rounded-xl p-4 text-center h-full flex flex-col items-center justify-center min-h-[100px] border border-border/50 hover:border-primary/50 transition-colors">
                  <span className="text-sm font-medium text-foreground">{skill.name}</span>
                  <span className="text-xs text-muted-foreground mt-1">{skill.category}</span>
                </div>
              </TiltCard>
            ))}
          </div>
        </motion.div>

        {/* Experience Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <h3 className="text-2xl font-display font-bold text-center mb-8">
            Work <span className="text-accent">Experience</span>
          </h3>
          <div className="max-w-2xl mx-auto space-y-8">
            {experience.map((exp, index) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.7 + index * 0.2, duration: 0.6 }}
                className="relative pl-8 border-l-2 border-primary/30"
              >
                <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-primary border-glow-cyan" />
                <div className="glass rounded-xl p-6">
                  <h4 className="text-lg font-display font-semibold text-foreground mb-1">{exp.title}</h4>
                  <p className="text-sm text-primary mb-3">{exp.period}</p>
                  <p className="text-muted-foreground text-sm">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Achievement */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 glass rounded-full px-6 py-3 border border-accent/30">
            <Award className="w-6 h-6 text-accent" />
            <span className="text-foreground">
              <span className="text-accent font-semibold">Appreciation Certificate & Medal</span> for high-quality design work
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
