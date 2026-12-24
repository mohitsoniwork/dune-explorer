import { lazy, Suspense, useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ReactLenis } from 'lenis/react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/ui/ScrollToTop';
import SkipLink from './components/ui/SkipLink';
import Preloader from './components/ui/Preloader';
import FloatingWhatsApp from './components/ui/FloatingWhatsApp';
import StickyMobileCta from './components/ui/StickyMobileCta';
import ConsultationPopup from './components/form/ConsultationPopup';
import ErrorBoundary from './components/ui/ErrorBoundary';
import './App.css';

import Home from './pages/Home';
const PlanJourney = lazy(() => import('./pages/PlanJourney'));
const Destinations = lazy(() => import('./pages/Destinations'));
const DestinationDetail = lazy(() => import('./pages/DestinationDetail'));
const StyleDetail = lazy(() => import('./pages/StyleDetail'));
const ExperienceDetail = lazy(() => import('./pages/ExperienceDetail'));
const About = lazy(() => import('./pages/About'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Stories = lazy(() => import('./pages/Stories'));
const TermsAndConditions = lazy(() => import('./pages/TermsAndConditions'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const PaymentPolicy = lazy(() => import('./pages/PaymentPolicy'));
const Experiences = lazy(() => import('./pages/Experiences'));
const Contact = lazy(() => import('./pages/Contact'));
const Faq = lazy(() => import('./pages/Faq'));
const LuxuryTourCost = lazy(() => import('./pages/guides/LuxuryTourCost'));
const BestTimeToVisit = lazy(() => import('./pages/guides/BestTimeToVisit'));
const TenDayItinerary = lazy(() => import('./pages/guides/TenDayItinerary'));
const PrivateDriverGuide = lazy(() => import('./pages/guides/PrivateDriverGuide'));
const LuxuryTrains = lazy(() => import('./pages/guides/LuxuryTrains'));
const PalaceHotels = lazy(() => import('./pages/guides/PalaceHotels'));
const DesertCamps = lazy(() => import('./pages/guides/DesertCamps'));
const TigerSafari = lazy(() => import('./pages/guides/TigerSafari'));
const HoneymoonTour = lazy(() => import('./pages/guides/HoneymoonTour'));
const UkPackages = lazy(() => import('./pages/guides/UkPackages'));
const UsPackages = lazy(() => import('./pages/guides/UsPackages'));
const AustraliaPackages = lazy(() => import('./pages/guides/AustraliaPackages'));
const JapanPackages = lazy(() => import('./pages/guides/JapanPackages'));
const GoldenTriangleRajasthan = lazy(() => import('./pages/guides/GoldenTriangleRajasthan'));
const JawaiLeopardSafari = lazy(() => import('./pages/guides/JawaiLeopardSafari'));
const SevenDayItinerary = lazy(() => import('./pages/guides/SevenDayItinerary'));
const FourteenDayItinerary = lazy(() => import('./pages/guides/FourteenDayItinerary'));
const RajasthanSafetyTippingGuide = lazy(() => import('./pages/guides/RajasthanSafetyTippingGuide'));
const VisitIndiaOneWeek = lazy(() => import('./pages/guides/VisitIndiaOneWeek'));
const IndiaEvisaGuide = lazy(() => import('./pages/guides/IndiaEvisaGuide'));
const CityComparisonGuide = lazy(() => import('./pages/guides/CityComparisonGuide'));
const RajasthanFestivalsCalendar = lazy(() => import('./pages/guides/RajasthanFestivalsCalendar'));
const JaipurToRanthambore = lazy(() => import('./pages/guides/JaipurToRanthambore'));
const GuidesHub = lazy(() => import('./pages/GuidesHub'));
const NotFound = lazy(() => import('./pages/NotFound'));

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/plan-journey" element={<PlanJourney />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/destination/:id" element={<DestinationDetail />} />
        <Route path="/destinations/:id" element={<DestinationDetail />} />
        <Route path="/styles/:styleId" element={<StyleDetail />} />
        <Route path="/experience/:slug" element={<ExperienceDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Stories />} />
        <Route path="/stories" element={<Stories />} />
        <Route path="/guides" element={<GuidesHub />} />
        <Route path="/luxury-rajasthan-tour-cost" element={<LuxuryTourCost />} />
        <Route path="/best-time-to-visit-rajasthan" element={<BestTimeToVisit />} />
        <Route path="/10-day-luxury-rajasthan-itinerary" element={<TenDayItinerary />} />
        <Route path="/private-rajasthan-tour-driver-guide" element={<PrivateDriverGuide />} />
        <Route path="/palace-on-wheels-vs-royal-rajasthan" element={<LuxuryTrains />} />
        <Route path="/rajasthan-palace-hotel-itinerary" element={<PalaceHotels />} />
        <Route path="/luxury-jaisalmer-desert-camps" element={<DesertCamps />} />
        <Route path="/luxury-ranthambore-tiger-safari" element={<TigerSafari />} />
        <Route path="/rajasthan-luxury-honeymoon" element={<HoneymoonTour />} />
        <Route path="/luxury-rajasthan-tour-packages-uk" element={<UkPackages />} />
        <Route path="/luxury-rajasthan-tour-packages-usa" element={<UsPackages />} />
        <Route path="/luxury-rajasthan-tour-packages-australia" element={<AustraliaPackages />} />
        <Route path="/luxury-rajasthan-tour-packages-japan" element={<JapanPackages />} />
        <Route path="/golden-triangle-with-rajasthan-luxury-tour" element={<GoldenTriangleRajasthan />} />
        <Route path="/jawai-leopard-safari-rajasthan" element={<JawaiLeopardSafari />} />
        <Route path="/7-day-rajasthan-luxury-tour" element={<SevenDayItinerary />} />
        <Route path="/14-day-grand-rajasthan-luxury-itinerary" element={<FourteenDayItinerary />} />
        <Route path="/rajasthan-private-driver-safety-tipping-guide" element={<RajasthanSafetyTippingGuide />} />
        <Route path="/visit-india-for-a-week" element={<VisitIndiaOneWeek />} />
        <Route path="/india-evisa-guide-for-tourists" element={<IndiaEvisaGuide />} />
        <Route path="/jaipur-vs-udaipur-vs-jodhpur" element={<CityComparisonGuide />} />
        <Route path="/rajasthan-festivals-calendar" element={<RajasthanFestivalsCalendar />} />
        <Route path="/jaipur-to-ranthambore-travel-guide" element={<JaipurToRanthambore />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/payment-policy" element={<PaymentPolicy />} />
        <Route path="/experiences" element={<Experiences />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  const [isLoading, setIsLoading] = useState(() => {
    if (typeof window === 'undefined') return true;
    try {
      const searchParams = new URLSearchParams(window.location.search);
      if (searchParams.has('loader') || searchParams.has('preview-loader')) {
        return true;
      }
      return !sessionStorage.getItem('dune_has_loaded');
    } catch {
      return true;
    }
  });

  const safetyTimerRef = useRef(null);

  const handlePreloaderComplete = () => {
    setIsLoading(false);
    try {
      sessionStorage.setItem('dune_has_loaded', 'true');
    } catch {
      // Ignore private browsing storage restriction
    }
  };

  useEffect(() => {
    // Expose convenient test helper in the window console
    if (typeof window !== 'undefined') {
      window.replayDuneLoader = () => {
        try {
          sessionStorage.removeItem('dune_has_loaded');
        } catch {
          // ignore
        }
        window.location.reload();
      };
    }

    // Safety fallback: dismiss after 5.5s maximum if anything ever stalls
    if (isLoading) {
      safetyTimerRef.current = setTimeout(() => {
        handlePreloaderComplete();
      }, 5500);
    }

    // Initialize ScrollReveal for smooth, elegant animations
    import('scrollreveal').then((module) => {
      const ScrollReveal = module.default;
      const sr = ScrollReveal({
        distance: '40px',
        duration: 1000,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        opacity: 0,
        reset: false,
        mobile: true
      });

      // Target specific elements to animate smoothly without disturbing framer-motion
      sr.reveal('.sr-smooth-reveal', { origin: 'bottom', interval: 150 });
      sr.reveal('.testimonial-form-wrapper', { origin: 'bottom', distance: '60px', duration: 1200 });
    });

    return () => {
      if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
    };
  }, [isLoading]);

  const reducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <ReactLenis
      root
      options={{
        duration: reducedMotion ? 0 : 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: !reducedMotion,
        touchMultiplier: 1.2,
      }}
    >
      <Router>
        <Preloader isLoading={isLoading} onComplete={handlePreloaderComplete} />
        <SkipLink />
        <ScrollToTop />
        <ErrorBoundary>
          <div className="app">
            <Navbar />
            <main id="main-content">
              <Suspense fallback={<div className="route-fallback" />}>
                <AnimatedRoutes />
              </Suspense>
            </main>
            <Footer />
            <FloatingWhatsApp />
            <StickyMobileCta />
            <ConsultationPopup isAppLoading={isLoading} />
          </div>
        </ErrorBoundary>
      </Router>
    </ReactLenis>
  );
}

export default App;
