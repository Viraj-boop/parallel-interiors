import { Phone, MapPin, Instagram, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contact" className="bg-brand-dark text-brand-light pt-16 pb-8 md:pt-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-serif mb-6">Ready to transform your space?</h2>
            <p className="text-brand-light/70 mb-8 max-w-md">
              Book your free 1-hour consultation today. Let's discuss your vision and how we can bring it to life with our end-to-end design and execution services.
            </p>
            <a
              href="https://wa.me/962790830541"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-brand-accent text-white px-8 py-4 uppercase tracking-widest text-sm hover:bg-white hover:text-brand-dark transition-colors duration-300"
            >
              Contact via WhatsApp
            </a>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-widest mb-6 text-brand-muted">Contact</h4>
            <ul className="space-y-4 text-brand-light/80">
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-brand-accent" />
                <span>+962 790 830 541</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-brand-accent" />
                <span>info@parallelinteriors.net</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-brand-accent shrink-0 mt-1" />
                <span>Amman, Jordan</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-widest mb-6 text-brand-muted">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-brand-light/20 flex items-center justify-center hover:bg-brand-accent hover:border-brand-accent transition-colors">
                <Instagram size={18} />
              </a>
              {/* Add other socials if needed */}
            </div>
          </div>
        </div>

        <div className="border-t border-brand-light/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-brand-light/50">
          <p>&copy; {new Date().getFullYear()} Parallel Interiors. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-brand-light transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-light transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
