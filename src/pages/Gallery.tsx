import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import Navigation from '@/components/navigation/Navigation';
import Footer from '@/components/footer/Footer';

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  color: string;
}

// Placeholder gallery items - ready for real images
const galleryItems: GalleryItem[] = [
  { id: 1, title: 'Brand Identity', category: 'Branding', color: 'from-neon-cyan/20 to-neon-blue/20' },
  { id: 2, title: 'Social Post', category: 'Social Media', color: 'from-neon-magenta/20 to-neon-purple/20' },
  { id: 3, title: 'Festival Creative', category: 'Social Media', color: 'from-neon-purple/20 to-neon-cyan/20' },
  { id: 4, title: 'Brochure Design', category: 'Print', color: 'from-neon-blue/20 to-neon-magenta/20' },
  { id: 5, title: 'Logo Design', category: 'Branding', color: 'from-neon-cyan/20 to-neon-magenta/20' },
  { id: 6, title: 'Presentation', category: 'Corporate', color: 'from-neon-purple/20 to-neon-blue/20' },
  { id: 7, title: 'Product Showcase', category: 'Branding', color: 'from-neon-magenta/20 to-neon-cyan/20' },
  { id: 8, title: 'Event Banner', category: 'Print', color: 'from-neon-blue/20 to-neon-purple/20' },
  { id: 9, title: 'Instagram Story', category: 'Social Media', color: 'from-neon-cyan/20 to-neon-purple/20' },
  { id: 10, title: 'Flyer Design', category: 'Print', color: 'from-neon-magenta/20 to-neon-blue/20' },
  { id: 11, title: 'Brand Guidelines', category: 'Branding', color: 'from-neon-purple/20 to-neon-magenta/20' },
  { id: 12, title: 'Campaign Visual', category: 'Social Media', color: 'from-neon-cyan/20 to-neon-blue/20' },
];

const Gallery = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', 'Branding', 'Social Media', 'Print', 'Corporate'];
  
  const filteredItems = filter === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
  };

  const closeLightbox = () => {
    setSelectedIndex(null);
  };

  const goToPrevious = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === 0 ? filteredItems.length - 1 : selectedIndex - 1);
    }
  };

  const goToNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === filteredItems.length - 1 ? 0 : selectedIndex + 1);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4">
              Creative <span className="gradient-text">Gallery</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A collection of design work showcasing branding, social media, and print projects
            </p>
          </motion.div>

          {/* Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  filter === category
                    ? 'bg-primary text-primary-foreground'
                    : 'glass text-foreground hover:bg-primary/10'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {/* Masonry Grid */}
          <motion.div 
            className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4"
            layout
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="break-inside-avoid group cursor-pointer"
                  onClick={() => openLightbox(index)}
                >
                  <motion.div
                    className={`relative rounded-2xl bg-gradient-to-br ${item.color} overflow-hidden border border-border/50 group-hover:border-primary/50 transition-all duration-500`}
                    style={{ 
                      height: `${200 + (index % 3) * 80}px`,
                    }}
                    whileHover={{ scale: 1.02, y: -5 }}
                  >
                    {/* Placeholder */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-4xl opacity-30">🖼️</span>
                    </div>

                    {/* Overlay on hover */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-4 flex flex-col justify-end"
                    >
                      <span className="text-xs text-primary font-medium">{item.category}</span>
                      <span className="text-foreground font-semibold">{item.title}</span>
                    </motion.div>

                    {/* Glow effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-primary/5 blur-xl" />
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </main>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-background/95 backdrop-blur-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
            />

            {/* Close button */}
            <motion.button
              className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full glass flex items-center justify-center text-foreground hover:text-primary transition-colors"
              onClick={closeLightbox}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X className="w-6 h-6" />
            </motion.button>

            {/* Navigation */}
            <motion.button
              className="absolute left-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full glass flex items-center justify-center text-foreground hover:text-primary transition-colors"
              onClick={goToPrevious}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>

            <motion.button
              className="absolute right-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full glass flex items-center justify-center text-foreground hover:text-primary transition-colors"
              onClick={goToNext}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>

            {/* Content */}
            <motion.div
              className="relative w-full max-w-4xl aspect-video mx-4"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              <div className={`w-full h-full rounded-3xl bg-gradient-to-br ${filteredItems[selectedIndex]?.color} flex items-center justify-center`}>
                <div className="text-center">
                  <span className="text-8xl opacity-30 block mb-4">🖼️</span>
                  <h3 className="text-2xl font-display font-bold text-foreground">
                    {filteredItems[selectedIndex]?.title}
                  </h3>
                  <p className="text-primary mt-2">{filteredItems[selectedIndex]?.category}</p>
                </div>
              </div>
            </motion.div>

            {/* Counter */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground text-sm">
              {selectedIndex + 1} / {filteredItems.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default Gallery;
