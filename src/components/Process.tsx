import { motion } from 'motion/react';

const steps = [
  {
    number: '01',
    title: 'Consultation & Concept',
    description: 'We begin with a free 1-hour consultation to understand your vision, budget, and lifestyle. We then develop an initial concept with color palettes and inspiration.'
  },
  {
    number: '02',
    title: 'Detailed Design & 3D',
    description: 'Our team creates comprehensive 3D visualizations, allowing you to walk through your future space before any work begins.'
  },
  {
    number: '03',
    title: 'Technical Drawings',
    description: 'We produce precise, scaled technical drawings and specification sheets for builders to ensure flawless execution.'
  },
  {
    number: '04',
    title: 'Execution & Delivery',
    description: 'Through turnkey execution or site supervision, we manage the implementation to deliver your project smoothly and stress-free.'
  }
];

export function Process() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          <div className="lg:col-span-1">
            <h2 className="text-sm uppercase tracking-[0.2em] text-brand-muted mb-4">Workflow</h2>
            <h3 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">A Structured Path to Perfection</h3>
            <p className="text-brand-dark/70 mb-8">
              Our step-by-step design workflow is designed to make the process smooth, transparent, and stress-free. Multiple presentations ensure your vision is perfectly captured before finalization.
            </p>
            <a
              href="#contact"
              className="inline-block border-b border-brand-dark pb-1 text-sm uppercase tracking-widest hover:text-brand-accent hover:border-brand-accent transition-colors"
            >
              Start Your Project
            </a>
          </div>

          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative"
                >
                  <span className="text-6xl font-serif text-brand-light/50 absolute -top-8 -left-4 -z-10 select-none">
                    {step.number}
                  </span>
                  <h4 className="text-xl font-serif mb-4">{step.title}</h4>
                  <p className="text-brand-dark/70 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
