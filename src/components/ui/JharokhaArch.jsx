export const JHAROKHA_CLIP_ID = 'jharokha-window-clip';

/**
 * Shared SVG clipPath matching the scalloped Rajasthani jharokha arch of the site logo.
 */
export const JharokhaArchDefs = () => (
  <svg className="jharokha-defs" width="0" height="0" aria-hidden="true">
    <defs>
      <clipPath id={JHAROKHA_CLIP_ID} clipPathUnits="objectBoundingBox">
        <path d="M 0,1 L 0,0.657 C 0.01,0.621 0.01,0.579 0.06,0.564 C 0.1,0.55 0.12,0.536 0.12,0.514 A 0.065,0.0928 0 0,1 0.135,0.314 A 0.06,0.0857 0 0,1 0.24,0.221 A 0.055,0.0786 0 0,1 0.34,0.143 A 0.05,0.0714 0 0,1 0.435,0.086 C 0.445,0.036 0.475,0.021 0.5,0.014 C 0.525,0.021 0.555,0.036 0.565,0.086 A 0.05,0.0714 0 0,1 0.66,0.143 A 0.055,0.0786 0 0,1 0.76,0.221 A 0.06,0.0857 0 0,1 0.865,0.314 A 0.065,0.0928 0 0,1 0.88,0.514 C 0.88,0.536 0.9,0.55 0.94,0.564 C 0.99,0.579 0.99,0.621 1,0.657 L 1,1 Z" />
      </clipPath>
    </defs>
  </svg>
);

/**
 * Vector border overlay tracing the jharokha arch down to meet the card walls flush.
 */
export const JharokhaArchBorder = ({ className = '' }) => (
  <svg
    className={className}
    viewBox="0 0 400 280"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path d="M 1,280 L 1,184 C 4,174 4,162 24,158 C 40,154 48,150 48,144 A 26,26 0 0,1 54,88 A 24,24 0 0,1 96,62 A 22,22 0 0,1 136,40 A 20,20 0 0,1 174,24 C 178,10 190,6 200,4 C 210,6 222,10 226,24 A 20,20 0 0,1 264,40 A 22,22 0 0,1 304,62 A 24,24 0 0,1 346,88 A 26,26 0 0,1 352,144 C 352,150 360,154 376,158 C 396,162 396,174 399,184 L 399,280" />
  </svg>
);
