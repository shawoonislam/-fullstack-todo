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

// Layered waves along the bottom edge of the banner. One wave shape is reused
// four times; each layer is shifted, faded and moves at its own speed.
function Waves() {
  return (
    <svg
      className="waves"
      viewBox="0 24 150 28"
      preserveAspectRatio="none"
      shapeRendering="auto"
    >
      <defs>
        <path
          id="wave"
          d="M-160 44c30 0 58-18 88-18s58 18 88 18 58-18 88-18 58 18 88 18v44h-352z"
        />
      </defs>
      <g className="wave-layers">
        <use href="#wave" x="48" y="0" />
        <use href="#wave" x="48" y="3" />
        <use href="#wave" x="48" y="5" />
        <use href="#wave" x="48" y="7" />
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
        <Waves />
      </div>
      <main className="container">{children}</main>
    </div>
  );
}
