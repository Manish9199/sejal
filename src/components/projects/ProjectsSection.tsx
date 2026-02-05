import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  color: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Brand Identity Design',
    category: 'Branding',
    description: 'Complete brand identity including logo, color palette, and brand guidelines for modern businesses.',
    color: 'from-neon-cyan/20 to-neon-blue/20',
  },
  {
    id: 2,
    title: 'Social Media Campaign',
    category: 'Social Media',
    description: 'Engaging social media creatives and campaign materials for digital marketing success.',
    color: 'from-neon-magenta/20 to-neon-purple/20',
  },
  {
    id: 3,
    title: 'Print Collateral',
    category: 'Print Design',
    description: 'Professional brochures, flyers, and marketing materials for offline brand presence.',
    color: 'from-neon-purple/20 to-neon-cyan/20',
  },
  {
    id: 4,
    title: 'Corporate Presentations',
    category: 'Presentations',
    description: 'Impactful presentation designs that communicate ideas with visual clarity.',
    color: 'from-neon-blue/20 to-neon-magenta/20',
  },
  {
    id: 5,
    title: 'Festival Creatives',
    category: 'Social Media',
    description: 'Eye-catching festival and event creatives for social media engagement.',
    color: 'from-neon-cyan/20 to-neon-magenta/20',
  },
  {
    id: 6,
    title: 'Product Showcase',
    category: 'Branding',
    description: 'Stunning product photography styling and creative showcase designs.',
    color: 'from-neon-purple/20 to-neon-blue/20',
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 lg:py-32 relative overflow-hidden" ref={ref}>
      {/* Background effects */}
      <div className="absolute -right-64 top-1/3 w-96 h-96 rounded-full bg-neon-magenta/10 blur-[100px]" />
      <div className="absolute -left-64 bottom-1/3 w-96 h-96 rounded-full bg-neon-cyan/10 blur-[100px]" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A selection of creative work showcasing brand identity, social media, and print design
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>

        {/* View Gallery CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-16"
        >
          <motion.a
            href="/gallery"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full glass border border-primary/30 text-foreground font-semibold text-lg transition-all duration-300 hover:border-primary/60"
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px hsl(185 100% 50% / 0.3)" }}
            whileTap={{ scale: 0.95 }}
          >
            View Full Gallery
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </motion.a>
        </motion.div>
      </div>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default ProjectsSection;
