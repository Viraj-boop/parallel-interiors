import { useRef, useState, useEffect } from 'react';
import { motion, useAnimation, useMotionValue } from 'motion/react';
import { View } from 'lucide-react';

export function PanoramaViewer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [constraints, setConstraints] = useState({ left: 0, right: 0 });
  const x = useMotionValue(0);
  const controls = useAnimation();

  useEffect(() => {
    const updateConstraints = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        // Assuming the image is roughly 3x wider than the container for a good panorama effect
        const imageWidth = containerWidth * 2.5; 
        setConstraints({
          left: -(imageWidth - containerWidth),
          right: 0,
        });
      }
    };

    updateConstraints();
    window.addEventListener('resize', updateConstraints);
    return () => window.removeEventListener('resize', updateConstraints);
  }, []);

  // Auto-pan effect
  useEffect(() => {
    controls.start({
      x: constraints.left / 2, // Pan to middle
      transition: { duration: 20, ease: "linear", repeat: Infinity, repeatType: "mirror" }
    });
  }, [constraints, controls]);

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-brand-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h2 className="text-sm uppercase tracking-[0.2em] text-brand-muted mb-4">Immersive Experience</h2>
          <h3 className="text-4xl md:text-5xl font-serif">360° Visualization</h3>
        </div>
        <div className="flex items-center gap-3 text-brand-accent">
          <View size={24} />
          <span className="text-sm uppercase tracking-widest font-medium">Drag to explore</span>
        </div>
      </div>

      <div 
        className="w-full h-[60vh] md:h-[80vh] relative cursor-grab active:cursor-grabbing overflow-hidden"
        ref={containerRef}
      >
        <motion.div
          drag="x"
          dragConstraints={constraints}
          style={{ x }}
          animate={controls}
          onDragStart={() => controls.stop()} // Stop auto-pan when user interacts
          className="h-full w-[250vw] md:w-[200vw] absolute top-0 left-0"
        >
          <img
            src="https://images.unsplash.com/photo-1551298370-9d3d53740c72?q=80&w=4000&auto=format&fit=crop"
            alt="360 Interior View"
            className="w-full h-full object-cover pointer-events-none"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        {/* Vignette overlay for depth */}
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.3)]" />
      </div>
    </section>
  );
}
