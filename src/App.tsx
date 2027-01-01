import React, { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { LoadingScreen } from './components/LoadingScreen';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Expertise } from './components/Expertise';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { TibebBand } from './components/EthiopianMotifs';

export default function App() {
  const [introDone, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F6EF] text-[#252822] flex flex-col">
        <Analytics />
        <LoadingScreen onComplete={handleIntroComplete} />
        <ScrollProgress />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#214D37] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#F8F6EF]"
        >
          Skip to main content
        </a>

        <Navbar ready={introDone} />

        <main id="main-content" className="flex-1">
          <Hero ready={introDone} />
          <div className="mx-auto max-w-6xl px-6 md:px-10">
            <TibebBand className="opacity-85" />
          </div>
          <About />
          <Expertise />
          <Projects />
          <Experience />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
