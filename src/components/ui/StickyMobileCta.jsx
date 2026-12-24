import { Link } from 'react-router-dom';

const StickyMobileCta = () => (
  <div className="sticky-mobile-cta" role="region" aria-label="Quick actions">
    <Link to="/plan-journey" className="btn btn-primary sticky-mobile-cta-btn">
      Plan Your Journey
    </Link>
  </div>
);

export default StickyMobileCta;
