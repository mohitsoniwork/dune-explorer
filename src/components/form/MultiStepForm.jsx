import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Send, CheckCircle, Loader } from 'lucide-react';
import { submitInquiry } from '../../services/contactService';
import Turnstile from './Turnstile';
import './MultiStepForm.css';

const MultiStepForm = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const paramDest = searchParams.get('destination') || '';

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isDuplicate, setIsDuplicate] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState(null);
  const [consent, setConsent] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    country: '',
    whatsapp: '',
    travelDates: '',
    travelers: '',
    accommodation: '',
    interests: [],
    destinations: paramDest ? [paramDest.charAt(0).toUpperCase() + paramDest.slice(1).toLowerCase()] : [],
    referralSource: '',
    notes: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.whatsapp.trim()) {
      newErrors.whatsapp = 'WhatsApp number is required';
    } else if (!/^\+?[\d\s\-()]{7,15}$/.test(formData.whatsapp.trim())) {
      newErrors.whatsapp = 'Please enter a valid phone number';
    }

    if (!consent) {
      newErrors.consent = 'Please agree to be contacted before submitting.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await submitInquiry({ ...formData, consent }, turnstileToken);

      if (result.status === 'success' || result.status === 'duplicate') {
        setIsDuplicate(result.status === 'duplicate');
        setIsSubmitted(true);
      } else if (result.httpStatus === 429) {
        setSubmitError('Too many requests. Please wait a few minutes and try again.');
      } else {
        let debugMsg = result.message || 'Something went wrong.';
        if (result.email && result.email.message) debugMsg += ` (Email Error: ${result.email.message})`;
        if (result.sheets && result.sheets.message) debugMsg += ` (Sheets Error: ${result.sheets.message})`;
        setSubmitError(debugMsg);
      }
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitError('Something went wrong. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      country: '',
      whatsapp: '',
      travelDates: '',
      travelers: '',
      accommodation: '',
      interests: [],
      destinations: [],
      referralSource: '',
      notes: '',
    });
    setIsSubmitted(false);
    setIsDuplicate(false);
    setErrors({});
    setConsent(false);
    setTurnstileToken(null);
    setSubmitError('');
  };

  // Success screen after submission
  if (isSubmitted) {
    return (
      <div className="multistep-form-container">
        <motion.div
          className="submission-success"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <motion.div
            className="success-icon"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          >
            <CheckCircle size={64} aria-hidden="true" />
          </motion.div>

          {isDuplicate && (
            <div className="duplicate-banner">
              Welcome back! We’ve updated your previous inquiry with the latest details.
            </div>
          )}

          <h2>Thank You, {formData.name || 'Explorer'}!</h2>
          <p>
            Your travel inquiry has been received. Our team will reach out to you
            at <strong>{formData.email}</strong> or <strong>{formData.whatsapp}</strong> shortly.
          </p>
          <button className="btn btn-primary" onClick={resetForm} style={{ marginTop: '2rem' }}>
            Submit Another Inquiry
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="multistep-form-container">
      {isSubmitting && (
        <div className="submit-loading" role="status">
          <Loader size={40} className="spinner" aria-hidden="true" />
          <p>Sending your inquiry…</p>
        </div>
      )}

      <div className="form-header">
        <h2>Request Your Bespoke Itinerary</h2>
      </div>

      <form onSubmit={handleSubmit} className="form-content" noValidate>
        <div className="form-section-block">
          <h3 className="form-section-title">Your Details</h3>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label" htmlFor="form-name">Full Name</label>
              <input
                type="text"
                className="form-control"
                id="form-name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="form-email">
                Email Address <span className="mandatory-star" aria-hidden="true">*</span>
              </label>
              <input
                type="email"
                className={`form-control ${errors.email ? 'input-error' : ''}`}
                id="form-email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                aria-invalid={errors.email ? 'true' : 'false'}
                aria-describedby={errors.email ? 'form-email-error' : undefined}
              />
              {errors.email && (
                <span id="form-email-error" className="field-error" role="alert">{errors.email}</span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="form-country">Country</label>
              <input
                type="text"
                className="form-control"
                id="form-country"
                name="country"
                value={formData.country}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="form-whatsapp">
                WhatsApp Number <span className="mandatory-star" aria-hidden="true">*</span>
              </label>
              <input
                type="tel"
                className={`form-control ${errors.whatsapp ? 'input-error' : ''}`}
                id="form-whatsapp"
                name="whatsapp"
                value={formData.whatsapp}
                onChange={handleInputChange}
                aria-invalid={errors.whatsapp ? 'true' : 'false'}
                aria-describedby={errors.whatsapp ? 'form-whatsapp-error' : undefined}
              />
              {errors.whatsapp && (
                <span id="form-whatsapp-error" className="field-error" role="alert">{errors.whatsapp}</span>
              )}
            </div>
          </div>
        </div>

        <div className="form-section-block">
          <h3 className="form-section-title">Trip Details</h3>
          <div className="form-grid form-grid-trip">
            <div className="form-group">
              <label className="form-label" htmlFor="form-travel-dates">Expected Travel Dates</label>
              <input
                type="text"
                className="form-control"
                id="form-travel-dates"
                name="travelDates"
                placeholder="e.g. Nov 10 – Nov 20"
                value={formData.travelDates}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="form-travelers">Number of Travelers</label>
              <input
                type="number"
                className="form-control"
                id="form-travelers"
                min="1"
                name="travelers"
                value={formData.travelers}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="form-accommodation">Accommodation Type</label>
              <select
                className="form-control"
                id="form-accommodation"
                name="accommodation"
                value={formData.accommodation}
                onChange={handleInputChange}
              >
                <option value="">Select Stay Tier</option>
                <option value="heritage">Heritage Hotels</option>
                <option value="luxury-resorts">5-Star Luxury Resorts</option>
                <option value="boutique">Boutique Stays</option>
                <option value="camps">Luxury Desert Camps</option>
              </select>
            </div>
          </div>
        </div>

        <div className="form-section-block">
          <div className="form-group" style={{ marginBottom: '1.25rem' }}>
            <label className="form-label" htmlFor="form-referral-source">
              How did you hear about us?
            </label>
            <select
              className="form-control"
              id="form-referral-source"
              name="referralSource"
              value={formData.referralSource}
              onChange={handleInputChange}
            >
              <option value="">Select an option (optional)</option>
              <optgroup label="AI Search &amp; Assistants">
                <option value="ChatGPT">ChatGPT</option>
                <option value="Google Gemini">Google Gemini</option>
                <option value="Perplexity">Perplexity</option>
                <option value="Other AI Tool (Claude, Copilot, etc.)">Other AI Tool (Claude, Copilot, etc.)</option>
              </optgroup>
              <optgroup label="Search Engines">
                <option value="Google Search">Google Search</option>
                <option value="Bing / Other Search Engine">Bing / Other Search Engine</option>
              </optgroup>
              <optgroup label="Social Media">
                <option value="Instagram">Instagram</option>
                <option value="YouTube">YouTube</option>
                <option value="Facebook">Facebook</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="Reddit">Reddit</option>
                <option value="X (Twitter)">X (Twitter)</option>
                <option value="Pinterest">Pinterest</option>
              </optgroup>
              <optgroup label="Travel Platforms &amp; Guides">
                <option value="TripAdvisor">TripAdvisor</option>
                <option value="Tourist.com">Tourist.com</option>
                <option value="Travel Blog / Article">Travel Blog / Article</option>
              </optgroup>
              <optgroup label="Referrals &amp; In-Person">
                <option value="Friend / Family (In-Person Referral)">Friend / Family (In-Person Referral)</option>
                <option value="Hotel / Concierge Referral">Hotel / Concierge Referral</option>
                <option value="Past Guest / Returning Traveler">Past Guest / Returning Traveler</option>
              </optgroup>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="form-notes">Additional Notes or Special Requirements</label>
            <textarea
              className="form-control"
              id="form-notes"
              rows="3"
              name="notes"
              placeholder="Preferred cities (Jaipur, Udaipur, Jodhpur, Jaisalmer, Ranthambore), special occasions, or room requests..."
              value={formData.notes}
              onChange={handleInputChange}
            ></textarea>
          </div>

          <div className="consent-row">
            <input
              type="checkbox"
              id="form-consent"
              name="consent"
              checked={consent}
              onChange={(e) => {
                setConsent(e.target.checked);
                if (errors.consent) setErrors((prev) => ({ ...prev, consent: '' }));
              }}
              aria-invalid={errors.consent ? 'true' : 'false'}
            />
            <label className="consent-label" htmlFor="form-consent">
              I agree to be contacted about my travel inquiry and consent to Dune Explorer
              processing my details as described in the{' '}
              <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.
            </label>
          </div>
          {errors.consent && (
            <span id="form-consent-error" className="field-error" role="alert">{errors.consent}</span>
          )}

          <div className="turnstile-wrap">
            <Turnstile
              onToken={(token) => {
                setTurnstileToken(token);
                setSubmitError('');
              }}
              onError={() => {
                setTurnstileToken(null);
                setSubmitError('Security check unavailable. Please try again.');
              }}
            />
          </div>

          {submitError && (
            <p className="submit-error" role="alert">{submitError}</p>
          )}
        </div>

        <div className="form-actions form-actions-single">
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            Submit Inquiry <Send size={18} style={{ marginLeft: '8px' }} aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default MultiStepForm;
