import React, { useState } from 'react';
import { Styles } from '../components/sections/Styles';
import { Booking } from '../components/sections/Booking';
import { PageTransition } from '../components/ui/PageTransition';

export const ServicesPage: React.FC = () => {
  const [selectedStyle, setSelectedStyle] = useState<string>('Custom Tattoos');

  return (
    <PageTransition>
      <div className="pt-24 min-h-screen">
        <Styles onSelectStyleForBooking={(style) => setSelectedStyle(style)} />
        <Booking prefilledStyle={selectedStyle} />
      </div>
    </PageTransition>
  );
};
