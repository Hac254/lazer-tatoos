import React, { useState } from 'react';
import { FeaturedWork } from '../components/sections/FeaturedWork';
import { Booking } from '../components/sections/Booking';
import { PageTransition } from '../components/ui/PageTransition';

export const GalleryPage: React.FC = () => {
  const [selectedStyle, setSelectedStyle] = useState<string>('Custom Tattoos');

  return (
    <PageTransition>
      <div className="pt-24 min-h-screen">
        <FeaturedWork onBookThisStyle={(style) => setSelectedStyle(style)} />
        <Booking prefilledStyle={selectedStyle} />
      </div>
    </PageTransition>
  );
};
