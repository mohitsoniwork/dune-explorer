import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import './Policy.css';

const PrivacyPolicy = () => {
  usePageMeta({
    title: 'Privacy Policy | Dune Explorer',
    description: 'How Dune Explorer collects, uses, and protects your personal information.',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="policy-page">
      <header className="policy-header">
        <h1>Privacy Policy</h1>
        <p>How Dune Explorer collects, safeguards, and respects your personal travel information.</p>

        <nav className="policy-tabs" aria-label="Legal and policy documents">
          <NavLink to="/payment-policy" className={({ isActive }) => isActive ? 'policy-tab active' : 'policy-tab'}>
            Booking &amp; Cancellation
          </NavLink>
          <NavLink to="/terms-and-conditions" className={({ isActive }) => isActive ? 'policy-tab active' : 'policy-tab'}>
            Terms &amp; Conditions
          </NavLink>
          <NavLink to="/privacy-policy" className={({ isActive }) => isActive ? 'policy-tab active' : 'policy-tab'}>
            Privacy Policy
          </NavLink>
        </nav>
      </header>

      <div className="container policy-container">
        <div className="policy-meta-bar">
          <span>Official Privacy Standards · Dune Explorer Luxury Journeys</span>
          <span>Last Updated: October 2026</span>
        </div>

        <div className="policy-content">
          <p className="policy-lead">
            At Dune Explorer, your privacy and trust are paramount. We are committed to protecting your personal information and handling it responsibly. Any information you share with us is collected solely to plan, manage, and deliver your travel experience efficiently.
          </p>

          <h2>1. Information We Collect</h2>
          <p>
            When you inquire about or book a journey with Dune Explorer, we collect only the necessary details required to deliver your bespoke itinerary:
          </p>
          <ul>
            <li><strong>Personal Contact Details:</strong> Full name, email address, telephone/WhatsApp number, and country of residence.</li>
            <li><strong>Travel Details &amp; Preferences:</strong> Desired destinations, travel dates, party size, accommodation preferences, and dietary requirements.</li>
            <li><strong>Official Documents (Where Required):</strong> Passport details and identification documents necessary for mandatory hotel check-ins, flight reservations, and national park safari permits (such as Ranthambore or Jawai).</li>
          </ul>

          <h2>2. How We Use Your Information</h2>
          <p>
            We use your personal information strictly for legitimate travel-related purposes:
          </p>
          <ul>
            <li>To process and confirm hotel reservations, transport, chauffeurs, and licensed destination guides.</li>
            <li>To coordinate with trusted travel partners such as luxury heritage hotels, airlines, and wildlife department registries.</li>
            <li>To communicate itinerary updates, invoices, travel advice, and customer support throughout your stay.</li>
          </ul>
          <p>
            <strong>Your information is never sold, rented, or shared with third parties for marketing purposes without your explicit consent.</strong>
          </p>

          <h2>3. Cookies &amp; Digital Experience</h2>
          <p>
            Our website uses cookies and similar technologies to improve your browsing experience, measure site performance, and ensure smooth navigation. You may manage or disable cookies through your browser settings, though certain interactive features may function less effectively without them.
          </p>

          <h2>4. Data Security &amp; Confidentiality</h2>
          <p>
            Dune Explorer follows reasonable technical and organizational security measures to protect your personal information from unauthorized access, loss, misuse, or alteration. Access to personal data is restricted strictly to authorized staff and partners directly involved in orchestrating your journey.
          </p>
          <p>
            While we strive to uphold the highest standards of data security, no method of transmission over the internet or electronic storage can be guaranteed to be 100% impenetrable.
          </p>

          <h2>5. Your Rights &amp; Preferences</h2>
          <p>
            You have the right to request access to the personal data we hold about you, request corrections to inaccurate records, or request deletion of your information once travel and regulatory retention requirements are fulfilled.
          </p>
          <p>
            By using our website or booking our services, you consent to the collection and use of your information as outlined in this Privacy Policy.
          </p>

          <hr className="policy-divider" />

          <h2>6. Privacy Desk &amp; Data Inquiries</h2>
          <div className="policy-contact">
            <h3>Dune Explorer Privacy Desk</h3>
            <p><strong>Data Officer:</strong> Aditya Vikram Singh</p>
            <p><strong>Registered Address:</strong> Khatipura, Jaipur, Rajasthan, India</p>
            <p><strong>Direct Inquiries:</strong> +91 63750 60566</p>
            <p><strong>Email:</strong> info@duneexplorer.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
