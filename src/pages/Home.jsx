import HeroSection from '../components/home/HeroSection';
import TravelStyles from '../components/home/TravelStyles';
import WhyChooseUs from '../components/home/WhyChooseUs';
import FeaturedExperiences from '../components/home/FeaturedExperiences';
import ItineraryTimeline from '../components/home/ItineraryTimeline';
import Testimonials from '../components/home/Testimonials';
import { usePageMeta } from '../hooks/usePageMeta';
import { getRouteMeta } from '../data/routeMeta';

const Home = () => {
  usePageMeta(getRouteMeta(''));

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
