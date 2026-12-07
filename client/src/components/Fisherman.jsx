import Fish from './Fish';

/*
 * A fisherman sitting on the create-todo card (which bobs like a boat).
 * One 14s loop, every part runs on the same clock (see .fisher in index.css):
 *   wait with the float in the water -> bite -> pull the fish out ->
 *   swing it over the bucket and drop it -> fish peeks out of the bucket ->
 *   fish leaps out over his head back into the water.
 * Coordinates are px from the scene origin = top edge of the card, near its right end.
 */
export default function Fisherman() {
  return (
    <div className="fisher" aria-hidden="true">
      {/* Caught fish peeking out of the bucket (drawn before the bucket so it sits inside) */}
      <div className="bucket-fish">
        <div className="wiggle">
          <Fish color="#48dbfb" />
        </div>
      </div>

      <svg className="bucket" viewBox="0 0 32 26">
        <path d="M2 6 L30 6 L26 25 L6 25 Z" fill="#8395a7" />
        <path d="M2 6 L30 6 L29.2 10 L2.8 10 Z" fill="#576574" />
        <ellipse cx="16" cy="6" rx="14" ry="2.6" fill="#c8d6e5" />
        <ellipse cx="16" cy="6.4" rx="11.5" ry="1.7" fill="#54a0ff" />
        <path d="M4 6 Q16 -6 28 6" fill="none" stroke="#576574" strokeWidth="1.4" />
      </svg>

      <svg className="angler" viewBox="0 0 44 52">
        {/* legs: thigh forward, shin dangling over the edge */}
        <path d="M15 44 L29 40 L33 52" fill="none" stroke="#222f3e" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M33 52 L37 52" stroke="#1e272e" strokeWidth="4" strokeLinecap="round" />
        {/* body */}
        <rect x="9" y="22" width="14" height="22" rx="6" fill="#ee5253" />
        {/* arm reaching to the rod */}
        <path d="M17 28 L27 32" stroke="#ee5253" strokeWidth="5" strokeLinecap="round" />
        <circle cx="28" cy="32" r="2.6" fill="#f1c27d" />
        {/* head + hat */}
        <circle cx="16" cy="15" r="7" fill="#f1c27d" />
        <circle cx="19.5" cy="14" r="1" fill="#2d3436" />
        <path d="M18 18.5 Q20 19.5 21.5 18" fill="none" stroke="#2d3436" strokeWidth="0.9" strokeLinecap="round" />
        <path d="M9 10 Q16 1 23 10 Z" fill="#feca57" />
        <ellipse cx="16.5" cy="10" rx="10.5" ry="2.4" fill="#ff9f43" />
      </svg>

      {/* Rod pivots at the hand; the tip counter-rotates so the line always hangs straight down */}
      <div className="rod">
        <span className="reel" />
        <div className="rod-tip">
          <div className="line">
            <span className="bobber" />
            <div className="hooked-fish">
              <div className="wiggle">
                <Fish color="#48dbfb" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* The same fish escaping: leaps from the bucket back into the water */}
      <div className="escape-fish">
        <div className="fish face-right">
          <Fish color="#48dbfb" />
        </div>
      </div>
    </div>
  );
}
