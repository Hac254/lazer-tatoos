import React, { useState } from 'react';
import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Styles } from '../components/sections/Styles';
import { Process } from '../components/sections/Process';
import { FeaturedWork } from '../components/sections/FeaturedWork';
import { Booking } from '../components/sections/Booking';
import { Contact } from '../components/sections/Contact';
import { PageTransition } from '../components/ui/PageTransition';

export const HomePage: React.FC = () => {
  const [selectedStyle, setSelectedStyle] = useState<string>('Custom Tattoos');

  return (
    <PageTransition>
      <Hero />
      <About />
      <Styles onSelectStyleForBooking={(style) => setSelectedStyle(style)} />
      <FeaturedWork onBookThisStyle={(style) => setSelectedStyle(style)} />
      <Process />
      <Booking prefilledStyle={selectedStyle} />
      <Contact />
    </PageTransition>
  );
};
