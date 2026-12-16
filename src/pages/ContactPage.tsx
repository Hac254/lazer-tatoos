import React from 'react';
import { Contact } from '../components/sections/Contact';
import { PageTransition } from '../components/ui/PageTransition';

export const ContactPage: React.FC = () => {
  return (
    <PageTransition>
      <div className="pt-24 min-h-screen">
        <Contact />
      </div>
    </PageTransition>
  );
};
