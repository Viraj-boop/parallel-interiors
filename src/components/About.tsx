import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export function About() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  const imageY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="about" ref={containerRef} className="py-16 md:py-24 lg:py-32 bg-brand-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-sm uppercase tracking-[0.2em] text-brand-muted mb-4">Our Studio</h2>
            <h3 className="text-4xl md:text-5xl font-serif leading-tight mb-8">
              Award-winning design firm creating luxury modern & neo-classic spaces.
            </h3>
            <p className="text-brand-dark/70 leading-relaxed mb-8">
              Founded by Hisham Assi, Parallel Interiors brings over a decade of expertise in architecture and interior design. We believe in a holistic approach, where technical precision meets creative vision to deliver spaces that are not only visually stunning but perfectly tailored to your lifestyle.
            </p>
            <div className="grid grid-cols-2 gap-8 border-t border-brand-dark/10 pt-8">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <p className="text-4xl font-serif text-brand-accent mb-2">10+</p>
                <p className="text-sm uppercase tracking-wider text-brand-muted">Years Experience</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <p className="text-4xl font-serif text-brand-accent mb-2">100+</p>
                <p className="text-sm uppercase tracking-wider text-brand-muted">Projects Completed</p>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-[400px] lg:h-[600px] overflow-hidden rounded-sm"
          >
            <motion.img
              style={{ y: imageY, scale: 1.15 }}
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1000&auto=format&fit=crop"
              alt="Studio Interior"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute -bottom-8 -left-8 bg-white p-8 shadow-2xl max-w-xs hidden md:block z-10"
            >
              <p className="font-serif text-xl italic text-brand-dark">
                "Technical architecture combined with creative design."
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
