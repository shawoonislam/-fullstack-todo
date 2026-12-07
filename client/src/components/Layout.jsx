// Sparkle positions (% of the banner) and delays, so they twinkle out of sync
const SPARKLES = [
  { top: 22, left: 12, delay: 0 },
  { top: 64, left: 24, delay: 1.6 },
  { top: 30, left: 41, delay: 3.1 },
  { top: 78, left: 58, delay: 0.8 },
  { top: 18, left: 72, delay: 2.4 },
  { top: 55, left: 86, delay: 1.2 },
  { top: 40, left: 94, delay: 3.6 },
];

// Fish swimming across the waves. bottom = px from the banner's bottom edge,
// dur/delay in seconds (negative delay = already mid-way when the page opens)
const FISH = [
  { color: '#ff9f43', size: 34, bottom: 30, dur: 26, delay: -4, dir: 'right' },
  { color: '#feca57', size: 24, bottom: 18, dur: 19, delay: -12, dir: 'left' },
  { color: '#ff6b9d', size: 28, bottom: 38, dur: 31, delay: -20, dir: 'left' },
  { color: '#48dbfb', size: 20, bottom: 12, dur: 23, delay: -2, dir: 'right' },
  { color: '#ffb8d0', size: 18, bottom: 26, dur: 35, delay: -27, dir: 'right' },
];

// Fish that now and then leaps out of the water
const JUMPERS = [
  { color: '#ff9f43', size: 30, left: 18, dur: 11, delay: 2 },
  { color: '#48dbfb', size: 24, left: 68, dur: 14, delay: 8 },
];

// A small cartoon fish facing left; the tail wiggles via CSS
function Fish({ color }) {
  return (
    <svg className="fish-svg" viewBox="0 0 44 24" aria-hidden="true">
      <g className="fish-tail">
        <path d="M30 12 L43 3 Q40 12 43 21 Z" fill={color} />
      </g>
      <path d="M15 4 Q19 -1 24 4 Z" fill={color} opacity="0.85" />
      <ellipse cx="17" cy="12" rx="15" ry="8" fill={color} />
      <path d="M17 13 Q21 18 25 14" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.4" />
      <circle cx="9" cy="10" r="2.6" fill="#fff" />
      <circle cx="8.4" cy="10" r="1.4" fill="#1d1f33" />
    </svg>
  );
}

// One wave shape reused for every layer; each layer is shifted, faded and
// moves at its own speed. Back layers and the front layer are separate SVGs
// so the fish can swim between them.
function WaveLayers({ layers, className }) {
  return (
    <svg
      className={`waves ${className}`}
      viewBox="0 24 150 28"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <path
          id={`wave-${className}`}
          d="M-160 44c30 0 58-18 88-18s58 18 88 18 58-18 88-18 58 18 88 18v44h-352z"
        />
      </defs>
      <g className="wave-layers">
        {layers.map((l) => (
          <use key={l.n} href={`#wave-${className}`} x="48" y={l.y} className={`wave-${l.n}`} />
        ))}
      </g>
    </svg>
  );
}

// Animated gradient banner behind the top of the page + centered content column
export default function Layout({ children }) {
  return (
    <div className="page">
      <div className="hero" aria-hidden="true">
        <span className="blob blob-1" />
        <span className="blob blob-2" />
        <span className="blob blob-3" />
        {SPARKLES.map((s, i) => (
          <span
            key={i}
            className="sparkle"
            style={{ top: `${s.top}%`, left: `${s.left}%`, animationDelay: `${s.delay}s` }}
          />
        ))}

        <WaveLayers
          className="waves-back"
          layers={[
            { n: 1, y: 0 },
            { n: 2, y: 3 },
            { n: 3, y: 5 },
          ]}
        />

        <div className="sea">
          {FISH.map((f, i) => (
            <div
              key={i}
              className={`fish-track swim-${f.dir}`}
              style={{
                bottom: f.bottom,
                animationDuration: `${f.dur}s`,
                animationDelay: `${f.delay}s`,
              }}
            >
              <div className="fish-bob" style={{ animationDelay: `${i * -0.7}s` }}>
                <div className={`fish face-${f.dir}`} style={{ width: f.size }}>
                  <Fish color={f.color} />
                </div>
              </div>
            </div>
          ))}
          {JUMPERS.map((j, i) => (
            <div
              key={`j${i}`}
              className="fish-jump"
              style={{
                left: `${j.left}%`,
                width: j.size,
                animationDuration: `${j.dur}s`,
                animationDelay: `${j.delay}s`,
              }}
            >
              <div className="fish face-right">
                <Fish color={j.color} />
              </div>
            </div>
          ))}
        </div>

        <WaveLayers className="waves-front" layers={[{ n: 4, y: 7 }]} />
      </div>
      <main className="container">{children}</main>
    </div>
  );
}
