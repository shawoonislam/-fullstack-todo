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
      </div>
      <main className="container">{children}</main>
    </div>
  );
}
