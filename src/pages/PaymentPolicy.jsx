import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import './Policy.css';

const PaymentPolicy = () => {
  usePageMeta({
    title: 'Booking & Payment Policy | Dune Explorer',
    description: 'Booking, payment, and cancellation policy for Dune Explorer luxury tours.',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="policy-page">
      <header className="policy-header">
        <h1>Booking &amp; Cancellation Policy</h1>
        <p>Clear, dependable guidelines for payments, advance deposits, and cancellation terms.</p>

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
          <span>Official Guest Policy · Dune Explorer Luxury Journeys</span>
          <span>Last Updated: October 2026</span>
        </div>

        <div className="policy-content">
          <p className="policy-lead">
            At Dune Explorer, we believe in providing a clear, transparent, and dependable booking experience. Please read our booking and cancellation policy carefully before confirming your journey.
          </p>

          <h2>Booking Policy</h2>
          <p>
            To secure your reservation, an advance payment of 30% of the total tour cost is required at the time of booking. Your booking will be confirmed once the advance payment has been received and acknowledged by Dune Explorer.
          </p>
          <p>
            The remaining 70% balance must be paid at least 30 days prior to your scheduled arrival or travel date. For bookings made within 30 days of departure, full payment may be required at the time of confirmation.
          </p>
          <p>
            All bookings are subject to availability of hotels, transportation, guides, safari permits, and other travel services. Once confirmed, you will receive your booking confirmation and final itinerary via email.
          </p>

          <hr className="policy-divider" />

          <h2>Payment Methods</h2>
          <p>We offer secure and convenient payment options for our guests worldwide.</p>
          <ul>
            <li><strong>Credit/Debit Card:</strong> A payment processing fee of 3.5% will be applicable to the total transaction amount.</li>
            <li><strong>Bank/Wire Transfer:</strong> Guests are responsible for any bank charges, intermediary fees, or international transfer costs associated with the transaction.</li>
          </ul>

          <hr className="policy-divider" />

          <h2>Cancellation &amp; Refund Policy</h2>
          <p>
            If you need to cancel your booking, please notify us in writing by emailing <strong>info@duneexplorer.com</strong>.
          </p>
          <p>Refunds will be processed according to the following schedule:</p>

          <div className="policy-table-wrapper">
            <table className="policy-table">
              <thead>
                <tr>
                  <th>Cancellation Period</th>
                  <th>Eligible Refund</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>30 days or more before arrival</td>
                  <td><strong>95% refund</strong> (5% cancellation fee applies)</td>
                </tr>
                <tr>
                  <td>15 to 29 days before arrival</td>
                  <td><strong>70% refund</strong></td>
                </tr>
                <tr>
                  <td>7 to 14 days before arrival</td>
                  <td><strong>40% refund</strong></td>
                </tr>
                <tr>
                  <td>Less than 7 days before arrival or No Show</td>
                  <td><strong>No Refund</strong></td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            Where applicable, approved refunds will be processed within 20 business days from the date of cancellation confirmation.
          </p>

          <hr className="policy-divider" />

          <h2>Bookings Made Through Third-Party Partners</h2>
          <p>
            If your reservation has been made through an online travel agency, travel advisor, or any third-party booking platform, the cancellation and refund policy of the respective provider may apply.
          </p>
          <p>Where Dune Explorer’s policy is applicable, the following refund schedule will be followed:</p>

          <div className="policy-table-wrapper">
            <table className="policy-table">
              <thead>
                <tr>
                  <th>Cancellation Period</th>
                  <th>Eligible Refund</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>60 days or more before arrival</td>
                  <td><strong>80% refund</strong></td>
                </tr>
                <tr>
                  <td>59 to 28 days before arrival</td>
                  <td><strong>60% refund</strong></td>
                </tr>
                <tr>
                  <td>27 to 15 days before arrival</td>
                  <td><strong>30% refund</strong></td>
                </tr>
                <tr>
                  <td>Within 14 days before arrival or No Show</td>
                  <td><strong>No Refund</strong></td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            Refunds for third-party bookings are subject to the respective booking partner’s processing timelines and terms. Dune Explorer cannot guarantee refund timelines where payments have been collected by a third-party platform.
          </p>

          <hr className="policy-divider" />

          <h2>Important Information</h2>
          <ul>
            <li><strong>Wildlife Safaris:</strong> Safari permits, including those for Ranthambore, Jawai, and other national parks, are non-refundable once confirmed, as they are governed by government regulations.</li>
            <li><strong>Peak Season:</strong> Bookings made during Christmas, New Year, festival periods, or other designated peak travel dates may be non-refundable or subject to special cancellation terms communicated at the time of booking.</li>
            <li><strong>Flight &amp; Train Tickets:</strong> Domestic flight tickets, train tickets, and certain hotel reservations are subject to the cancellation policies of the respective airline, railway, hotel, or service provider. Applicable supplier charges will be deducted from any eligible refund.</li>
            <li><strong>Amendments:</strong> Any amendment to a confirmed itinerary, including changes to travel dates, destinations, accommodation, or services, will be subject to availability and may incur additional charges.</li>
            <li><strong>Force Majeure:</strong> In the event of unforeseen circumstances such as extreme weather, natural disasters, government restrictions, political unrest, or other force majeure events, Dune Explorer will make every reasonable effort to offer suitable alternatives; however, additional costs incurred due to such events may be the responsibility of the traveler.</li>
          </ul>

          <hr className="policy-divider" />

          <h2>Need Assistance?</h2>
          <p>
            If you have any questions regarding your booking or cancellation, our dedicated concierge team is at your service.
          </p>
          <div className="policy-contact">
            <h3>Dune Explorer Concierge</h3>
            <p><strong>Email:</strong> info@duneexplorer.com</p>
            <p><strong>Direct &amp; WhatsApp:</strong> +91 63750 60566</p>
            <p><strong>Address:</strong> Khatipura, Jaipur, Rajasthan, India</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPolicy;
