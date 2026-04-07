import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

export function Testimonial() {
  return (
    <section className="py-20 md:py-32 bg-brand-accent text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2000&auto=format&fit=crop"
          alt="Texture"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-8"
        >
          <Quote size={48} className="text-white/50" />
        </motion.div>
        
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-2xl sm:text-3xl md:text-5xl font-serif leading-tight mb-12"
        >
          "Their fresh, outside-the-box thinking turned our space into something dynamic and full of character."
        </motion.h3>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="text-sm uppercase tracking-widest font-medium">Private Residential Client</p>
          <p className="text-white/70 text-sm mt-2">Amman, Jordan</p>
        </motion.div>
      </div>
    </section>
  );
}
