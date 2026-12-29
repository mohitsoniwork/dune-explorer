import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, ArrowRight, MessageCircle } from 'lucide-react';
import './RajasthanCostCalculator.css';

const TIERS = {
  boutique: {
    id: 'boutique',
    label: 'Boutique Heritage',
    rangeHint: '$360-$540/day',
    lowUsd: 360,
    highUsd: 540,
  },
  palace: {
    id: 'palace',
    label: 'Grand Royal Palace',
    rangeHint: '$700-$1,100/day',
    lowUsd: 700,
    highUsd: 1100,
  },
  bespoke: {
    id: 'bespoke',
    label: 'Ultra-Bespoke',
    rangeHint: '$1,400+/day',
    lowUsd: 1400,
    highUsd: 1850,
  },
};

const SEASONS = {
  peak: {
    id: 'peak',
    label: 'Peak Winter (Nov - Feb)',
    factor: 1.0,
    note: 'Highest palace demand; reserve 4-6 months ahead (6-9 months for Christmas, New Year or Pushkar Fair).',
  },
  shoulder: {
    id: 'shoulder',
    label: 'Shoulder Season (Oct or Mar)',
    factor: 0.85,
    note: 'Pleasant mornings with roughly 15% softer palace hotel rates than peak December weeks.',
  },
  value: {
    id: 'value',
    label: 'Early Autumn / Late Spring (Apr or Sep)',
    factor: 0.75,
    note: 'Warm afternoons paired with roughly 25% softer hotel pricing and strong April tiger sightings.',
  },
  monsoon: {
    id: 'monsoon',
    label: 'Monsoon Lake Escape (Jul - Aug)',
    factor: 0.7,
    note: 'Best suited to green Aravalli hills in Udaipur. Note: Ranthambore National Park is closed Jul - Sep.',
  },
};

const CURRENCIES = {
  USD: { symbol: '$', rate: 1 },
  GBP: { symbol: '£', rate: 0.79 },
  EUR: { symbol: '€', rate: 0.92 },
  AUD: { symbol: 'A$', rate: 1.54 },
};

const ADDONS = [
  {
    id: 'ranthambore',
    label: 'Ranthambore Private Gypsy Safari (2 drives, permits & naturalist)',
    lowUsd: 280,
    highUsd: 420,
    closedInMonsoon: true,
  },
  {
    id: 'balloon',
    label: 'Jaipur Sunrise Hot Air Balloon Flight',
    lowUsd: 260,
    highUsd: 320,
    closedInMonsoon: false,
  },
  {
    id: 'pichola',
    label: 'Private Lake Pichola Sunset Boat & Courtyard Dinner',
    lowUsd: 180,
    highUsd: 300,
    closedInMonsoon: false,
  },
];

// Shares aligned with verified costBreakdownItems on LuxuryTourCost.jsx
const BUDGET_SHARES = [
  { label: 'Heritage & palace hotels (55%)', share: 0.55 },
  { label: 'Private SUV & chauffeur (17%)', share: 0.17 },
  { label: 'Experiences & safaris (14%)', share: 0.14 },
  { label: 'Licensed city historians (10%)', share: 0.1 },
  { label: 'Monument & camera fees (4%)', share: 0.04 },
];

function formatMoney(amountUsd, currencyCode) {
  const { symbol, rate } = CURRENCIES[currencyCode];
  const rounded = Math.round((amountUsd * rate) / 10) * 10;
  return `${symbol}${rounded.toLocaleString('en-US')}`;
}

const RajasthanCostCalculator = () => {
  const [days, setDays] = useState(10);
  const [guests, setGuests] = useState(2);
  const [tierId, setTierId] = useState('palace');
  const [seasonId, setSeasonId] = useState('peak');
  const [currency, setCurrency] = useState('USD');
  const [selectedAddons, setSelectedAddons] = useState({
    ranthambore: false,
    balloon: false,
    pichola: false,
  });

  const toggleAddon = (id) => {
    setSelectedAddons((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const estimate = useMemo(() => {
    const tier = TIERS[tierId];
    const season = SEASONS[seasonId];

    // Fixed chauffeur & city-guide costs spread more lightly across 3+ travelers.
    const groupFactor = guests === 1 ? 1.2 : guests === 2 ? 1.0 : guests <= 4 ? 0.92 : 0.88;

    const baseLowPp = tier.lowUsd * days * season.factor * groupFactor;
    const baseHighPp = tier.highUsd * days * season.factor * groupFactor;

    let addonLowPp = 0;
    let addonHighPp = 0;
    const activeAddonLabels = [];

    for (const addon of ADDONS) {
      if (selectedAddons[addon.id] && !(addon.closedInMonsoon && seasonId === 'monsoon')) {
        addonLowPp += addon.lowUsd;
        addonHighPp += addon.highUsd;
        activeAddonLabels.push(addon.label.split(' (')[0]);
      }
    }

    const totalLowPp = baseLowPp + addonLowPp;
    const totalHighPp = baseHighPp + addonHighPp;

    return {
      lowPp: totalLowPp,
      highPp: totalHighPp,
      lowGroup: totalLowPp * guests,
      highGroup: totalHighPp * guests,
      baseLowPp,
      baseHighPp,
      addonLowPp,
      addonHighPp,
      activeAddonLabels,
      seasonNote: season.note,
      tierLabel: tier.label,
      seasonLabel: season.label,
    };
  }, [days, guests, tierId, seasonId, selectedAddons]);

  const waMessage = useMemo(() => {
    const range = `${formatMoney(estimate.lowPp, currency)}-${formatMoney(estimate.highPp, currency)}/person`;
    const addonsText = estimate.activeAddonLabels.length
      ? ` Add-ons: ${estimate.activeAddonLabels.join(', ')}.`
      : '';
    return `Hello Dune Explorer! I used your Rajasthan Cost Calculator: ${days} days, ${guests} traveler(s), ${estimate.tierLabel}, ${estimate.seasonLabel} (est. ${range}).${addonsText} Could you share an exact itemized quote?`;
  }, [days, guests, estimate, currency]);

  return (
    <section className="cost-calc" aria-labelledby="cost-calc-heading">
      <div className="cost-calc-header">
        <div className="cost-calc-title-wrap">
          <Calculator size={24} className="cost-calc-icon" aria-hidden="true" />
          <div>
            <h3 id="cost-calc-heading" className="cost-calc-title">
              Interactive Luxury Rajasthan Cost Estimator
            </h3>
            <p className="cost-calc-sub">
              Estimate your indicative double-occupancy trip budget from our verified USD daily tiers.
            </p>
          </div>
        </div>

        <div className="cost-calc-currency" role="group" aria-label="Display currency">
          {Object.keys(CURRENCIES).map((code) => (
            <button
              key={code}
              type="button"
              className={`cost-calc-curr-btn ${currency === code ? 'active' : ''}`}
              aria-pressed={currency === code}
              onClick={() => setCurrency(code)}
            >
              {code}
            </button>
          ))}
        </div>
      </div>

      <div className="cost-calc-grid">
        <div className="cost-calc-controls">
          <div className="cost-calc-field">
            <div className="cost-calc-label-row">
              <label htmlFor="calc-days" className="cost-calc-label">Trip duration</label>
              <span className="cost-calc-value-pill">{days} days</span>
            </div>
            <input
              id="calc-days"
              type="range"
              min="5"
              max="18"
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
              className="cost-calc-range"
            />
          </div>

          <div className="cost-calc-field">
            <div className="cost-calc-label-row">
              <label htmlFor="calc-guests" className="cost-calc-label">Number of travelers</label>
              <span className="cost-calc-value-pill">{guests} {guests === 1 ? 'guest' : 'guests'}</span>
            </div>
            <input
              id="calc-guests"
              type="range"
              min="1"
              max="10"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="cost-calc-range"
            />
          </div>

          <div className="cost-calc-field">
            <span className="cost-calc-label" id="calc-tier-label">Hotel &amp; comfort tier</span>
            <div className="cost-calc-tier-group" role="group" aria-labelledby="calc-tier-label">
              {Object.values(TIERS).map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  className={`cost-calc-tier-btn ${tierId === tier.id ? 'active' : ''}`}
                  aria-pressed={tierId === tier.id}
                  onClick={() => setTierId(tier.id)}
                >
                  <strong>{tier.label}</strong>
                  <span>{tier.rangeHint}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="cost-calc-field">
            <label htmlFor="calc-season" className="cost-calc-label">Travel season</label>
            <select
              id="calc-season"
              value={seasonId}
              onChange={(e) => setSeasonId(e.target.value)}
              className="cost-calc-select"
            >
              {Object.values(SEASONS).map((season) => (
                <option key={season.id} value={season.id}>{season.label}</option>
              ))}
            </select>
          </div>

          <div className="cost-calc-field">
            <span className="cost-calc-label">Optional signature add-ons (per person)</span>
            <div className="cost-calc-addons">
              {ADDONS.map((addon) => {
                const disabled = addon.closedInMonsoon && seasonId === 'monsoon';
                return (
                  <label
                    key={addon.id}
                    className={`cost-calc-addon ${disabled ? 'disabled' : ''}`}
                  >
                    <input
                      type="checkbox"
                      checked={!disabled && selectedAddons[addon.id]}
                      disabled={disabled}
                      onChange={() => toggleAddon(addon.id)}
                    />
                    <span>
                      {addon.label} (+{formatMoney(addon.lowUsd, currency)}-{formatMoney(addon.highUsd, currency)})
                      {disabled ? ' — closed Jul-Sep' : ''}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        <div className="cost-calc-summary" aria-live="polite">
          <div className="cost-calc-result-label">Estimated Cost Per Person</div>
          <div className="cost-calc-result-main">
            {formatMoney(estimate.lowPp, currency)} - {formatMoney(estimate.highPp, currency)}
          </div>
          <div className="cost-calc-result-total">
            Total for {guests} {guests === 1 ? 'guest' : 'guests'}:{' '}
            <strong>
              {formatMoney(estimate.lowGroup, currency)} - {formatMoney(estimate.highGroup, currency)}
            </strong>
          </div>

          <ul className="cost-calc-breakdown">
            {BUDGET_SHARES.map((item) => (
              <li key={item.label}>
                <span>{item.label}</span>
                <strong>
                  {formatMoney(estimate.baseLowPp * item.share, currency)} - {formatMoney(estimate.baseHighPp * item.share, currency)}
                </strong>
              </li>
            ))}
            {estimate.addonLowPp > 0 && (
              <li>
                <span>Selected add-ons (per person)</span>
                <strong>
                  +{formatMoney(estimate.addonLowPp, currency)} - {formatMoney(estimate.addonHighPp, currency)}
                </strong>
              </li>
            )}
          </ul>

          <p className="cost-calc-note">{estimate.seasonNote}</p>

          <div className="cost-calc-actions">
            <Link to="/plan-journey" className="btn btn-primary">
              <span>Request Exact 24h Quote</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a
              href={`https://wa.me/919950620566?text=${encodeURIComponent(waMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="cost-calc-wa-btn"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>Send Estimate on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      <div className="cost-calc-assumptions">
        <p>
          <strong>Readable assumptions &amp; methodology:</strong> Estimates use Dune Explorer&apos;s published USD benchmarks ($360-$540/day Boutique Heritage, $700-$1,100/day Grand Royal Palace, $1,400-$1,850/day Ultra-Bespoke) assuming double occupancy for 2+ guests. Solo travelers include an indicative +20% adjustment because vehicle and guide costs are not shared; parties of 3-4 (-8%) and 5-10 (-12%) reflect shared chauffeur and guide savings.
        </p>
        <p>
          <strong>Included vs. excluded:</strong> Covers heritage/palace accommodation with breakfast, private AC chauffeur SUV (fuel, FASTag tolls, state permits, parking, driver lodging), licensed city guides, and listed monument entries. Excludes international airfare, Indian e-Visa fees, travel insurance, alcohol, and voluntary tipping. Non-USD figures use fixed indicative display multipliers (GBP 0.79, EUR 0.92, AUD 1.54); confirmed proposals are quoted live within 24 hours.
        </p>
      </div>
    </section>
  );
};

export default RajasthanCostCalculator;
