import type { SeasonTheme } from '../themes';

interface SeasonalDecorProps {
  theme: SeasonTheme;
  animationsEnabled: boolean;
}

const SNOWFLAKES = [
  { left: '6%', size: 11, delay: '0s', duration: '11s', opacity: 0.55, glyph: '❄' },
  { left: '16%', size: 8, delay: '-4s', duration: '14s', opacity: 0.4, glyph: '✦' },
  { left: '28%', size: 13, delay: '-2s', duration: '12.5s', opacity: 0.48, glyph: '❄' },
  { left: '42%', size: 9, delay: '-7s', duration: '15s', opacity: 0.38, glyph: '•' },
  { left: '56%', size: 12, delay: '-1.5s', duration: '11.5s', opacity: 0.5, glyph: '❄' },
  { left: '70%', size: 9, delay: '-5.5s', duration: '13.5s', opacity: 0.42, glyph: '✦' },
  { left: '83%', size: 13, delay: '-3s', duration: '12s', opacity: 0.52, glyph: '❄' },
  { left: '93%', size: 10, delay: '-8.5s', duration: '14.5s', opacity: 0.4, glyph: '❄' },
];

const PETALS = [
  { left: '10%', size: 12, delay: '0s', duration: '12s', opacity: 0.5, glyph: '🌸' },
  { left: '32%', size: 10, delay: '-4s', duration: '14s', opacity: 0.42, glyph: '✿' },
  { left: '58%', size: 11, delay: '-2s', duration: '13s', opacity: 0.48, glyph: '🌸' },
  { left: '84%', size: 10, delay: '-6s', duration: '15s', opacity: 0.4, glyph: '✿' },
];

const LEAVES = [
  { left: '12%', size: 12, delay: '0s', duration: '12s', opacity: 0.48, glyph: '🍂' },
  { left: '36%', size: 11, delay: '-4s', duration: '14s', opacity: 0.42, glyph: '🍁' },
  { left: '64%', size: 12, delay: '-2s', duration: '13s', opacity: 0.46, glyph: '🍂' },
  { left: '88%', size: 10, delay: '-6s', duration: '15s', opacity: 0.4, glyph: '🍁' },
];

/**
 * Lightweight, non-intrusive seasonal top garland + subtle ambient falling particles.
 * Pointer events are always disabled so nothing ever blocks taps.
 */
export function SeasonalDecor({ theme, animationsEnabled }: SeasonalDecorProps) {
  return (
    <>
      {/* Top Festive Garland for Noël */}
      {theme.id === 'noel' && (
        <div className="seasonal-top-garland" aria-hidden="true">
          <svg
            viewBox="0 0 500 34"
            preserveAspectRatio="none"
            width="100%"
            height="32"
            style={{ display: 'block' }}
          >
            {/* Delicate evergreen pine swoops */}
            <path
              d="M0,4 Q62,24 125,6 Q187,24 250,6 Q312,24 375,6 Q437,24 500,4"
              fill="none"
              stroke="#2F7A5B"
              strokeWidth="4.5"
              strokeLinecap="round"
              opacity="0.82"
            />
            <path
              d="M0,7 Q62,27 125,9 Q187,27 250,9 Q312,27 375,9 Q437,27 500,7"
              fill="none"
              stroke="#489974"
              strokeWidth="1.6"
              strokeDasharray="4 6"
              opacity="0.7"
            />
            {/* Warm fairy light bulbs & holly berries */}
            <circle cx="32" cy="14" r="3.4" fill="#D49B35" className={animationsEnabled ? 'twinkle-a' : ''} />
            <circle cx="63" cy="18" r="3.8" fill="#C8464B" />
            <circle cx="94" cy="14" r="3.2" fill="#E8C268" className={animationsEnabled ? 'twinkle-b' : ''} />
            <circle cx="125" cy="9" r="3.8" fill="#C8464B" />
            <circle cx="156" cy="14" r="3.4" fill="#E8C268" className={animationsEnabled ? 'twinkle-a' : ''} />
            <circle cx="188" cy="18" r="3.8" fill="#C8464B" />
            <circle cx="219" cy="14" r="3.2" fill="#D49B35" className={animationsEnabled ? 'twinkle-b' : ''} />
            <circle cx="250" cy="9" r="4" fill="#D49B35" className={animationsEnabled ? 'twinkle-a' : ''} />
            <circle cx="281" cy="14" r="3.4" fill="#C8464B" />
            <circle cx="313" cy="18" r="3.6" fill="#E8C268" className={animationsEnabled ? 'twinkle-b' : ''} />
            <circle cx="344" cy="14" r="3.2" fill="#C8464B" />
            <circle cx="375" cy="9" r="3.8" fill="#D49B35" className={animationsEnabled ? 'twinkle-a' : ''} />
            <circle cx="406" cy="14" r="3.4" fill="#C8464B" />
            <circle cx="438" cy="18" r="3.6" fill="#E8C268" className={animationsEnabled ? 'twinkle-b' : ''} />
            <circle cx="469" cy="14" r="3.2" fill="#C8464B" />
          </svg>
        </div>
      )}

      {/* Subtle top ribbon for Spring / Summer / Autumn */}
      {theme.id === 'spring' && (
        <div
          className="seasonal-top-ribbon"
          aria-hidden="true"
          style={{
            background: 'linear-gradient(90deg, #F4C2D2 0%, #A7DCBC 50%, #F4DE9B 100%)',
          }}
        />
      )}
      {theme.id === 'summer' && (
        <div
          className="seasonal-top-ribbon"
          aria-hidden="true"
          style={{
            background: 'linear-gradient(90deg, #F5A352 0%, #EA734A 48%, #39A7C8 100%)',
          }}
        />
      )}
      {theme.id === 'autumn' && (
        <div
          className="seasonal-top-ribbon"
          aria-hidden="true"
          style={{
            background: 'linear-gradient(90deg, #C96839 0%, #D19438 50%, #6B8554 100%)',
          }}
        />
      )}

      {/* Ambient Falling Particles */}
      {animationsEnabled && theme.ambient === 'snow' && (
        <div className="ambient-layer" aria-hidden="true">
          {SNOWFLAKES.map((f, i) => (
            <span
              key={i}
              className="ambient-particle snow-particle"
              style={{
                left: f.left,
                fontSize: f.size,
                animationDelay: f.delay,
                animationDuration: f.duration,
                opacity: f.opacity,
              }}
            >
              {f.glyph}
            </span>
          ))}
        </div>
      )}

      {animationsEnabled && theme.ambient === 'petals' && (
        <div className="ambient-layer" aria-hidden="true">
          {PETALS.map((p, i) => (
            <span
              key={i}
              className="ambient-particle petal-particle"
              style={{
                left: p.left,
                fontSize: p.size,
                animationDelay: p.delay,
                animationDuration: p.duration,
                opacity: p.opacity,
              }}
            >
              {p.glyph}
            </span>
          ))}
        </div>
      )}

      {animationsEnabled && theme.ambient === 'leaves' && (
        <div className="ambient-layer" aria-hidden="true">
          {LEAVES.map((l, i) => (
            <span
              key={i}
              className="ambient-particle leaf-particle"
              style={{
                left: l.left,
                fontSize: l.size,
                animationDelay: l.delay,
                animationDuration: l.duration,
                opacity: l.opacity,
              }}
            >
              {l.glyph}
            </span>
          ))}
        </div>
      )}
    </>
  );
}
