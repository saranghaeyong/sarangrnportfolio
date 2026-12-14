/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { About } from './components/About';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { FeaturedProject } from './components/FeaturedProject';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Skills } from './components/Skills';

export default function App() {
  return (
    <div className="paper-grain min-h-screen overflow-x-clip bg-[#F4F2EC] text-[#20231F]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:border focus:border-[#485341] focus:bg-[#FBFAF7] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#20231F]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Education />
        <Skills />
        <FeaturedProject />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
