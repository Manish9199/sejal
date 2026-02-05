import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Project } from './ProjectsSection';
import { ExternalLink } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  index: number;
  onClick: () => void;
}

const ProjectCard = ({ project, index, onClick }: ProjectCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 400, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 400, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);
  const brightness = useTransform(mouseXSpring, [-0.5, 0, 0.5], [0.9, 1, 1.1]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        filter: `brightness(${brightness.get()})`,
      }}
      className="perspective-1000 cursor-pointer group"
    >
      <motion.div 
        className={`relative h-80 rounded-2xl bg-gradient-to-br ${project.color} overflow-hidden border border-border/50 group-hover:border-primary/50 transition-colors duration-500`}
        style={{ transform: "translateZ(30px)" }}
      >
        {/* Placeholder for project image */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-full h-full bg-card/80 flex items-center justify-center">
            <span className="text-6xl text-muted-foreground/30">📁</span>
          </div>
        </div>

        {/* Overlay */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        />

        {/* Content */}
        <motion.div 
          className="absolute inset-0 p-6 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
        >
          <motion.span 
            className="text-sm text-primary font-medium mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          >
            {project.category}
          </motion.span>
          <motion.h3 
            className="text-xl font-display font-bold text-foreground mb-2"
          >
            {project.title}
          </motion.h3>
          <motion.p 
            className="text-sm text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-2"
          >
            {project.description}
          </motion.p>
        </motion.div>

        {/* View Icon */}
        <motion.div
          className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ transform: "translateZ(40px)" }}
        >
          <ExternalLink className="w-5 h-5 text-primary" />
        </motion.div>

        {/* Shine effect */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: "linear-gradient(135deg, transparent 40%, hsl(185 100% 50% / 0.1) 50%, transparent 60%)",
            transform: "translateX(-100%)",
          }}
          animate={{
            transform: ["translateX(-100%)", "translateX(100%)"],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            repeatDelay: 2,
          }}
        />
      </motion.div>
    </motion.div>
  );
};

export default ProjectCard;
