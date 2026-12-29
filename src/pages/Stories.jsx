import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { usePageMeta } from '../hooks/usePageMeta';
import { getRouteMeta } from '../data/routeMeta';
import StoryForm from '../components/stories/StoryForm';
import './Stories.css';

const Stories = () => {
  usePageMeta(getRouteMeta('stories'));

  const [explorerStories, setExplorerStories] = useState([]);

  const handleAddStory = (newStory) => {
    setExplorerStories([newStory, ...explorerStories]);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="stories-page">
      <header className="stories-hero">
        <img
          src="/images/india-village.webp"
          alt="India Journey"
          width="1500"
          height="1000"
          fetchPriority="high"
          className="stories-hero-img"
        />
        <div className="stories-hero-overlay"></div>
        <motion.div
          className="stories-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1>The Story Behind Dune Explorer</h1>
          <p className="stories-tagline">Beyond Travel, Into Experience</p>
        </motion.div>
      </header>

      <section className="stories-content">
        <div className="container">
          <motion.div
            className="stories-body"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p>
              There are journeys that take you to new places, and then there are journeys that change the way you see the world. Dune Explorer was born from the second kind.
            </p>
            <p>
              Growing up in Rajasthan, I was surrounded by historic forts, heritage palaces, colourful bazaars, seasonal festivals, and stories passed down through generations. To me, these were not tourist stops; they were part of everyday life. Travelling across India showed me every destination holds its own character and people worth knowing.
            </p>
            <p>
              What inspired me most was not simply moving between places; it was seeing guests experience Rajasthan in ways no guidebook prepares them for. A quiet sunrise over <Link to="/destination/pushkar">Pushkar</Link> and the Aravalli Hills. Talking with a <Link to="/styles/local">local artisan</Link> whose family has practised block printing for generations, or visiting <Link to="/styles/village">rural Rajasthan villages</Link>. Silence in the Thar Desert on our <Link to="/experience/thar-desert-adventures">desert adventures</Link>.
            </p>

            <blockquote className="stories-quote">
              That is why I created Dune Explorer.
              <br />
              To craft private Rajasthan journeys guests remember for the rest of their lives.
            </blockquote>

            <p>
              Every itinerary we design is personal. Every palace hotel, <Link to="/experience/rajasthan-heritage-palaces">heritage fort tour</Link>, <Link to="/experience/ranthambore-wildlife-safari">wildlife safari</Link>, and <Link to="/styles/heritage">architectural walk</Link> is chosen so you experience India with genuine depth.
            </p>
            <p>
              True luxury means having the freedom to experience a destination without logistics getting in the way: sunrise at the Taj Mahal before crowds arrive, <Link to="/experience/rajasthan-luxury-escapes">private palace escapes</Link>, or tracking leopards in <Link to="/styles/wildlife">Rajasthan wilderness reserves</Link>.
            </p>
            <p className="stories-emphasis">
              These are the experiences that become lifelong memories.
            </p>
            <p>
              Dune Explorer is built around your story as much as ours: explore our <Link to="/experiences">curated experiences</Link> or <Link to="/plan-journey">start planning your route</Link>.
            </p>
            <p>
              Every traveller who joins us brings a different dream, a different perspective, and a different reason for exploring India. From celebrating a honeymoon or travelling with family to seeking wilderness safaris or fulfilling a lifelong ambition, your journey becomes part of the Dune Explorer story.
            </p>
            <p>
              This space is where we share those moments: our experiences, your experiences, travel inspiration, hidden discoveries, and the unforgettable memories created along the way. We hope these stories inspire others to explore with curiosity, travel with purpose, and appreciate the beauty of meaningful experiences.
            </p>

            <blockquote className="stories-quote stories-quote-final">
              Because at the end of every journey, we don't remember the number of kilometres we travelled or the hotels we stayed in.
              <br /><br />
              We remember the people we met, the stories we heard, the places that touched our hearts, and the memories that changed us forever.
            </blockquote>
          </motion.div>
        </div>
      </section>

      {/* NEW SECTION: Stories from the Explorer */}
      <section className="explorer-stories-section">
        <div className="container">
          <motion.div
            className="explorer-stories-header text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Stories from the Explorer</h2>
            <p>Read about the experiences of those who have travelled with us.</p>
          </motion.div>

          {explorerStories.length > 0 && (
            <div className="explorer-stories-grid">
              {explorerStories.map((story, idx) => (
                <motion.div
                  className="explorer-story-card"
                  key={story.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <div className="story-card-quote">&ldquo;</div>
                  <p className="story-card-text">{story.text}</p>
                  <div className="story-card-footer">
                    <span className="story-card-author">{story.author}</span>
                    <span className="story-card-date">{story.date}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          <StoryForm onAddStory={handleAddStory} />
        </div>
      </section>

      <section className="stories-closing">
        <div className="container">
          <motion.div
            className="stories-closing-content"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p>Welcome to the Dune Explorer family.</p>
            <p className="stories-closing-cta">
              Let's build a community of travellers who believe that the best journeys aren't measured by destinations, but by the experiences they create.
            </p>
            <div className="stories-closing-brand">
              <strong>Dune Explorer</strong>
              <span>Beyond Travel, Into Experience.</span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Stories;
