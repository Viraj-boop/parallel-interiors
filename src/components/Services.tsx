import { motion } from 'motion/react';
import { PenTool, Home, Hammer, Armchair, TreePine, Building2, HardHat } from 'lucide-react';

const services = [
  {
    title: 'Interior Design',
    description: 'Complete home or single room design with 3D views, detailed drawings, and material selection. (1-4 weeks)',
    icon: PenTool,
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'New Build Design',
    description: 'Full visualization, technical drawings, and specification sheets for new custom homes.',
    icon: Home,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Full Remodel',
    description: 'Room-by-room redesign, material selection, and 3D visualization for complete renovations.',
    icon: Hammer,
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Furniture & Styling',
    description: 'Stress-free furniture selection, storyboards, and placement for any space.',
    icon: Armchair,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Landscape Design',
    description: 'Outdoor design including terraces, pools, and entrances with detailed plans.',
    icon: TreePine,
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Commercial Design',
    description: 'Space planning, lighting, and custom furniture for offices and retail spaces.',
    icon: Building2,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Execution & Supervision',
    description: 'Turnkey execution or supervision to ensure quality control and accurate implementation.',
    icon: HardHat,
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800&auto=format&fit=crop'
  }
];

export function Services() {
  return (
    <section id="services" className="py-16 md:py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm uppercase tracking-[0.2em] text-brand-muted mb-4">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-serif mb-6">Comprehensive Design Solutions</h3>
          <p className="text-brand-dark/70">From conceptualization to turnkey execution, we offer end-to-end services tailored to residential and commercial needs.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group cursor-pointer p-4 -m-4 rounded-xl hover:bg-brand-light/50 transition-colors duration-500"
            >
              <div className="relative h-64 mb-6 overflow-hidden rounded-sm shadow-sm group-hover:shadow-xl transition-shadow duration-500">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />
                <div className="absolute bottom-4 left-4 bg-white p-3 rounded-full shadow-lg transform group-hover:-translate-y-2 transition-transform duration-500">
                  <service.icon size={24} className="text-brand-dark" />
                </div>
              </div>
              <h4 className="text-xl font-serif mb-3 group-hover:text-brand-accent transition-colors">{service.title}</h4>
              <p className="text-brand-dark/70 text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
