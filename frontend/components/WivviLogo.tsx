// The wivvi emblem: a glowing path winding up through a circle of orbits.
// A simplified, scalable version of the full wivvi logo, for the header and browser tab.
export default function WivviLogo({ className = "h-7 w-7" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="wivvi-path" x1="14" y1="56" x2="50" y2="8" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#1FA99B" />
        <stop offset="0.6" stopColor="#4FE3D2" />
        <stop offset="1" stopColor="#B8FFF6" />
      </linearGradient>
      <filter id="wivvi-glow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="1.6" result="blur" />
        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    </defs>
    <circle cx="32" cy="32" r="26" stroke="#4FE3D2" strokeOpacity="0.55" strokeWidth="1.4" />
    <circle cx="32" cy="32" r="18" stroke="#F5B84A" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="1.5 3" />
    <circle cx="32" cy="20" r="5" stroke="#E6F2F1" strokeOpacity="0.45" strokeWidth="1" />
    <circle cx="12" cy="24" r="1.8" fill="#4FE3D2" />
    <circle cx="48" cy="38" r="1.5" fill="#F5B84A" />
    <path d="M14 56 C 24 52, 40 48, 30 38 C 20 28, 40 22, 46 12" stroke="url(#wivvi-path)" strokeWidth="4" strokeLinecap="round" filter="url(#wivvi-glow)" />
    <path d="M41 12.5 L46 10 L47.5 15.5" stroke="#B8FFF6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="47" cy="9.5" r="2.2" fill="#FFFFFF" filter="url(#wivvi-glow)" />
  </svg>;
}
