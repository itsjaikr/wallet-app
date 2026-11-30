import { useId } from 'react'

// Thematic 48x48 vector emblems for each credential type's background hologram seal.
const EMBLEM_PATHS = {
  // Biometric fingerprint arcs
  Aadhaar: [
    'M24 12a12 12 0 0 1 12 12c0 5-1.5 9-4 12',
    'M12 24a12 12 0 0 1 20.5-8.5',
    'M16 24a8 8 0 0 1 16 0c0 4.5-1.5 8-3.5 10.5',
    'M20 24a4 4 0 0 1 8 0c0 4-1.5 7.5-3.5 10',
    'M24 24c0 3.5-1 6.5-2.5 9',
    'M14 29c.8-1.5 1.5-3.2 1.8-5',
  ],
  // Classical government pillar / income tax crest
  'PAN Card': [
    'M11 19h26L24 11 11 19z',
    'M13 35h22',
    'M16 19v16',
    'M21.3 19v16',
    'M26.7 19v16',
    'M32 19v16',
    'M11 38h26',
  ],
  // Verified digital identity shield
  'eKYC Profile': [
    'M24 10l12 5v9c0 7.5-5 12.5-12 15-7-2.5-12-7.5-12-15v-9l12-5z',
    'M18.5 24.5l3.8 3.8 7.5-7.6',
  ],
  // Steering wheel emblem
  'Driving Licence': [
    'M24 11a13 13 0 1 0 0 26 13 13 0 0 0 0-26z',
    'M24 20.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z',
    'M11.5 22h9.2',
    'M27.3 22h9.2',
    'M24 27.5V37',
  ],
  // Meridian globe
  Passport: [
    'M24 11a13 13 0 1 0 0 26 13 13 0 0 0 0-26z',
    'M11 24h26',
    'M13 17.5h22',
    'M13 30.5h22',
    'M24 11c3.8 3.6 6 8.1 6 13s-2.2 9.4-6 13c-3.8-3.6-6-8.1-6-13s2.2-9.4 6-13z',
  ],
  // Ballot box with checkmark
  'Voter ID': [
    'M13 23h22v13H13z',
    'M17 23l3-10h8l3 10',
    'M20.5 29.5l2.5 2.5 5-5',
  ],
  // Medical heart & ECG pulse
  'ABHA Health ID': [
    'M24 36.5s-12-7.4-12-15.5a7 7 0 0 1 12-4.8A7 7 0 0 1 36 21c0 8.1-12 15.5-12 15.5z',
    'M15.5 23.5h4.5l2-4.5 3.5 8 2-3.5h5',
  ],
  // Vehicle wheel & spokes
  'Vehicle RC': [
    'M24 11a13 13 0 1 0 0 26 13 13 0 0 0 0-26z',
    'M24 19a5 5 0 1 0 0 10 5 5 0 0 0 0-10z',
    'M24 11v8',
    'M24 29v8',
    'M12.7 17.5l7 4',
    'M28.3 26.5l7 4',
    'M35.3 17.5l-7 4',
    'M19.7 26.5l-7 4',
  ],
}

/** Decorative iridescent security hologram watermark rendered behind card metadata. */
export default function CardHologram({ type }) {
  const gradId = useId()
  const paths = EMBLEM_PATHS[type] ?? EMBLEM_PATHS['eKYC Profile']

  return (
    <div className="credential-card-hologram" aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none" stroke={`url(#${gradId})`} strokeLinecap="round" strokeLinejoin="round">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--card-accent)" />
            <stop offset="50%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>
        {/* Outer security guilloché rings */}
        <circle cx="24" cy="24" r="22" strokeWidth="1" strokeDasharray="2.5 2.5" opacity="0.7" />
        <circle cx="24" cy="24" r="18.5" strokeWidth="0.8" opacity="0.5" />
        {/* Credential-specific emblem */}
        {paths.map((d) => (
          <path key={d} d={d} strokeWidth="1.6" />
        ))}
      </svg>
    </div>
  )
}
