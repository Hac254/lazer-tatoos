import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { GalleryPage } from './pages/GalleryPage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { BookingPage } from './pages/BookingPage';
import { ContactPage } from './pages/ContactPage';
import { OwnerPage } from './pages/OwnerPage';
import { CustomCursor } from './components/ui/CustomCursor';
import { StudioLoader } from './components/ui/StudioLoader';
import { FloatingActions } from './components/ui/FloatingActions';

// Helper component to scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// Animated Routes Wrapper
function AnimatedAppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/owner" element={<OwnerPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export function App() {
  const [hasEnteredStudio, setHasEnteredStudio] = useState<boolean>(() => {
    return sessionStorage.getItem('arun_studio_entered') === 'true';
  });

  const handleStudioLoaded = () => {
    sessionStorage.setItem('arun_studio_entered', 'true');
    setHasEnteredStudio(true);
  };

  return (
    <BrowserRouter>
      {/* Studio Loading Sequence */}
      {!hasEnteredStudio && <StudioLoader onLoaded={handleStudioLoaded} />}

      {/* Luxury Precision Custom Cursor */}
      <CustomCursor />

      {/* Auto Scroll To Top */}
      <ScrollToTop />

      <div className="min-h-screen bg-studio-950 text-metal-100 selection:bg-gold/30 selection:text-white flex flex-col font-sans relative">
        {/* Sticky Luxury Monogram Navbar */}
        <Navbar />

        {/* Animated Page Router */}
        <main className="flex-grow relative z-10">
          <AnimatedAppRoutes />
        </main>

        {/* Luxury Studio Footer */}
        <Footer />
        <FloatingActions />
      </div>
    </BrowserRouter>
  );
}

export default App;
