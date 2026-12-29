import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { getRouteMeta } from '../data/routeMeta';
import AutoImageSlider from '../components/ui/AutoImageSlider';
import './About.css';

const aboutHeroImages = [
  '/images/about/about-hero-2.jpg',
  '/images/about/about-hero-3.jpg',
  '/images/about/about-hero-4.jpg',
  '/images/about/about-hero-5.jpg'
];

const About = () => {
  usePageMeta(getRouteMeta('about'));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whatsappMessage = encodeURIComponent(
    "Hello Dune Explorer! I read your family's story and would love to plan a personal luxury journey through Rajasthan."
  );

  return (
    <div className="about-page">
      {/* Hero Header */}
      <header className="about-hero">
        <AutoImageSlider 
          images={aboutHeroImages} 
          alt="Dune Explorer travel across Rajasthan at dusk" 
          className="about-hero-img-slider" 
        />
        <div className="about-hero-overlay"></div>
        <motion.div
          className="about-hero-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="about-hero-title">About Us</h1>
        </motion.div>
      </header>

      {/* Main Family Story */}
      <section className="about-content">
        <div className="container">
          <motion.article
            className="about-story-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="about-story-heading">
              Twenty years of Rajasthan, now with our own name on the door
            </h2>
            <div className="about-narrative-block">
              <p className="about-lead">
                Our family has been showing visitors around <Link to="/destinations">Rajasthan</Link> for about two decades. For most of that time we did it under other people's logos, including hospitality groups like Banyan Tree. We loved it, we learned a lot, and we met thousands of travellers from all over the world.
              </p>
              <p>
                But at some point the whole family looked at each other and said, <span className="about-dialogue">&ldquo;We are doing all of this already. Why not do it for ourselves?&rdquo;</span>
              </p>
              <p>
                So here we are. My father, my uncles and I decided to pool our decades of experience, our phone books (which are legendary) and our opinions on where to find the best chai (also legendary), and start Dune Explorer.
              </p>
            </div>

            <div className="about-chapter">
              <h2>What we actually do</h2>
              <p>
                We design private, <Link to="/experiences">luxury journeys across Rajasthan</Link> and the rest of India for travellers from abroad. That means <Link to="/styles/luxury">palace stays</Link>, <Link to="/styles/desert">desert camps</Link> under clear stars, <Link to="/styles/wildlife">wildlife safaris</Link>, a driver and guide who are yours for the whole trip, and itineraries built around you, not copied from a brochure.
              </p>
              <p>
                Our uncles know which palace has the best sunset terrace, which fort is best visited before the tour buses arrive, and which dusty roadside stop is worth pulling over for. We have many opinions, and we promise to share them politely.
              </p>
            </div>

            <div className="about-chapter">
              <h2>A family business, in the best and most chaotic way</h2>
              <p>
                Running a business with your father and uncles means every decision is discussed at length. Sometimes loudly. Always with tea. It also means that when you travel with us, you aren't a booking number. You're a guest, and we'll treat you the way we'd treat someone arriving at our own front door.
              </p>
              <p>
                And if something goes wrong on the road (it's India, something occasionally does), there are several of us, each with a cousin who knows someone. Problem solved, usually before the tea gets cold.
              </p>
            </div>
          </motion.article>
        </div>
      </section>

      {/* From Our Travel Diary */}
      <section className="about-diary-section">
        <div className="container">
          <motion.div
            className="about-diary-wrapper"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="about-diary-intro">
              <h2>From our travel diary</h2>
              <p className="about-diary-lead">
                Every journey leaves us with a few photos we never get tired of. These two are from our travel diaries, with guests who came to Rajasthan all the way from Europe.
              </p>
            </div>

            <div className="about-diary-layout">
              <figure className="about-diary-figure">
                <img
                  src="/images/about/about-travel-diary.jpg"
                  alt="Dune Explorer travel diary: guests on a jeep safari and laughing beside a local gentleman holding his moustache"
                  width="779"
                  height="1024"
                  className="about-diary-img"
                  loading="lazy"
                />
                <figcaption className="about-diary-caption">
                  From our travel diaries across rural Rajasthan
                </figcaption>
              </figure>

              <div className="about-diary-stories">
                <div className="diary-entry">
                  <h3>The open safari afternoon</h3>
                  <p>
                    In the top photo, a guest in dark sunglasses and a red striped top sits in the back of an open safari jeep next to my father in a crisp white shirt, with Rajasthan's dry, golden farmland rolling by behind them. Nobody is quite sure who was more relaxed. It was one of those long, easy afternoons on the road that we love most.
                  </p>
                </div>

                <div className="diary-entry">
                  <h3>The magnificent moustache</h3>
                  <p>
                    The bottom photo is our favourite. Against a sandstone wall in the golden light, two guests stand either side of a gentleman in a bright orange turban topped with a peacock feather, aviator sunglasses perched on his nose. Between them they are holding out his magnificent moustache like a prized piece of rope. He didn't flinch, and they were delighted. It's a very Rajasthani moment, and we have never once been able to look at it without smiling.
                  </p>
                </div>

                <blockquote className="diary-takeaway">
                  <p>
                    That is what we want from every trip: real people, real laughter, and memories your guests bring home that no hotel brochure could ever offer.
                  </p>
                </blockquote>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Come Travel With Us CTA */}
      <section className="about-closing">
        <div className="container">
          <motion.div
            className="about-closing-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2>Come travel with us</h2>
            <p className="about-closing-text">
              After twenty years, we still love this land and the people who come to see it. If you'd like a Rajasthan journey that's luxurious, personal, and tailored for you, <Link to="/contact">get in touch</Link>, explore our <Link to="/gallery">Rajasthan gallery</Link>, check our <Link to="/faq">travel FAQs</Link>, or plan your route directly.
            </p>

            <div className="about-closing-actions">
              <Link to="/plan-journey" className="btn btn-primary">
                <span>Plan Your Journey</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a
                href={`https://wa.me/919950620566?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline about-whatsapp-btn"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>Chat with Us on WhatsApp</span>
              </a>
            </div>

            <p className="about-closing-colophon">
              Dune Explorer · Jaipur, Rajasthan, India · Verified on{' '}
              <a
                href="https://www.tripadvisor.com/Attraction_Review-g304555-d34884828-Reviews-Dune_Explorer-Jaipur_Jaipur_District_Rajasthan.html"
                target="_blank"
                rel="noopener noreferrer"
              >
                TripAdvisor
              </a>
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
