/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { BeforeAfter } from './components/BeforeAfter';
import { PanoramaViewer } from './components/PanoramaViewer';
import { Process } from './components/Process';
import { Testimonial } from './components/Testimonial';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-light selection:bg-brand-accent selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <BeforeAfter />
        <PanoramaViewer />
        <Process />
        <Testimonial />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

