import React from 'react';
import { Booking } from '../components/sections/Booking';
import { Contact } from '../components/sections/Contact';
import { PageTransition } from '../components/ui/PageTransition';

export const BookingPage: React.FC = () => {
  return (
    <PageTransition>
      <div className="pt-24 min-h-screen">
        <Booking />
        <Contact />
      </div>
    </PageTransition>
  );
};
