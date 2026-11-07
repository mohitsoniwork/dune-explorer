import HeroSection from '../components/home/HeroSection';
import TravelStyles from '../components/home/TravelStyles';
import WhyChooseUs from '../components/home/WhyChooseUs';
import FeaturedExperiences from '../components/home/FeaturedExperiences';
import ItineraryTimeline from '../components/home/ItineraryTimeline';
import Testimonials from '../components/home/Testimonials';
import { usePageMeta } from '../hooks/usePageMeta';

const Home = () => {
  usePageMeta({
    title: 'Luxury Rajasthan Tours & Tailored Holidays | Dune Explorer',
    description:
      'Bespoke luxury Rajasthan tours. Private palace stays, royal desert camps, and chauffeured itineraries curated for discerning travellers. Enquire today.',
  });

  return (
    <div className="home-page">
      <HeroSection />
      <TravelStyles />
      <WhyChooseUs />
      <FeaturedExperiences />
      <ItineraryTimeline />
      <Testimonials />
    </div>
  );
};

export default Home;
