// A small cartoon fish facing left; the tail wiggles via CSS (.fish-tail)
export default function Fish({ color }) {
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
