import React from 'react';
import { About } from '../components/sections/About';
import { Process } from '../components/sections/Process';
import { Contact } from '../components/sections/Contact';
import { PageTransition } from '../components/ui/PageTransition';

export const AboutPage: React.FC = () => {
  return (
    <PageTransition>
      <div className="pt-24 min-h-screen">
        <About />
        <Process />
        <Contact />
      </div>
    </PageTransition>
  );
};
