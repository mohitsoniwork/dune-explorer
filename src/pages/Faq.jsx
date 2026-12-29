import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { getRouteMeta } from '../data/routeMeta';
import './Faq.css';

const faqItems = [
  {
    q: 'How do I book a journey with Dune Explorer?',
    a: 'Head to our Plan Your Journey page and fill out the inquiry form with your preferences: destinations, travel dates, number of travelers, and interests. Our travel experts reply within 24 hours with a bespoke itinerary and quote, with no payment required until you approve.',
  },
  {
    q: 'Can you customise the itineraries?',
    a: 'Yes. Every Dune Explorer journey is bespoke and built around your pace, interests, budget, and travel style, whether you want royal heritage forts, desert camps, wildlife safaris, or a honeymoon route.',
  },
  {
    q: 'What types of accommodation do you offer?',
    a: 'We work with heritage palace hotels, 5-star luxury resorts, boutique havelis, and luxury desert camps across Rajasthan matched to your preferred tier and budget.',
  },
  {
    q: 'What is the best time to visit Rajasthan?',
    a: 'The most comfortable months are October through March, when days are mild for sightseeing and desert camps. April to June brings fewer crowds and strong wildlife sightings, while July to September brings monsoon lakes and green Aravalli hills.',
  },
  {
    q: 'How many travellers can you accommodate?',
    a: 'We host solo explorers, honeymoon couples, family groups, and private retreats, scaling transport from luxury sedans and SUVs to executive vans with dedicated chauffeurs and licensed guides.',
  },
  {
    q: 'Is it safe to travel with Dune Explorer?',
    a: 'Yes. We work with licensed, experienced drivers and vetted local guides, and every itinerary includes reliable transport and secure accommodation. Our team is available throughout your journey to assist with anything you need.',
  },
  {
    q: 'What is your payment and cancellation policy?',
    a: 'A booking deposit confirms your itinerary, with the balance due before departure. See our Payment Policy for full installment and cancellation terms, or contact us directly if plans shift.',
  },
  {
    q: 'Does a private Rajasthan driver quote include fuel, state permits, tolls, and driver lodging?',
    a: 'Yes. Every Dune Explorer luxury tour package covers fuel, highway tolls, interstate permits across Delhi, Agra, and Rajasthan, parking fees, and separate driver lodging and meal allowances in writing.',
  },
  {
    q: 'How does Dune Explorer guarantee zero commissioned shopping stops in Jaipur?',
    a: 'We pay our vetted chauffeurs fair retainers rather than relying on shop kickbacks, and enforce a strict written no-shopping-detour policy so you never face pressured gem or carpet emporiums.',
  },
  {
    q: 'Do you include flights or international travel?',
    a: 'Our itineraries cover accommodation, transport, guides, and curated activities within India. International flights are booked separately, and our team advises on optimal connections.',
  },
];

const FaqItem = ({ item, isOpen, onToggle, index }) => {
  return (
    <div className={`faq-item ${isOpen ? 'open' : ''}`}>
      <button
        type="button"
        className="faq-question"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${index}`}
        id={`faq-question-${index}`}
      >
        <span>{item.q}</span>
        <ChevronDown size={22} className="faq-chevron" aria-hidden="true" />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`faq-answer-${index}`}
            role="region"
            aria-labelledby={`faq-question-${index}`}
            className="faq-answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <p>{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(0);

  usePageMeta(getRouteMeta('faq'));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="faq-page">
      <header className="faq-hero">
        <img
          src="/images/home-hero.webp"
          alt="Golden sand dunes of the Thar Desert at sunset"
          width="1500"
          height="1000"
          fetchPriority="high"
          className="faq-hero-img"
        />
        <div className="faq-hero-overlay"></div>
        <motion.div
          className="faq-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1>Frequently Asked Questions</h1>
          <p className="faq-tagline">
            Essential travel details before your journey. Reach out anytime for bespoke inquiries.
          </p>
        </motion.div>
      </header>

      <section className="faq-section">
        <div className="container">
          <motion.div
            className="faq-list"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {faqItems.map((item, index) => (
              <FaqItem
                key={item.q}
                item={item}
                index={index}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </motion.div>

          <div className="faq-contact text-center">
            <h2>Still Have Questions?</h2>
            <p>Our travel experts are happy to help you plan the perfect journey.</p>
            <div className="faq-contact-actions">
              <Link to="/contact" className="btn btn-primary">Contact Us</Link>
              <Link to="/plan-journey" className="btn btn-outline">Plan Your Journey</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Faq;
