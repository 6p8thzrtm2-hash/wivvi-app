// The wivvi emblem: the glowing trail winding up through a circle of orbits.
// Uses the original logo artwork; the rounded corners soften its black background.
export default function WivviLogo({ className = "h-7 w-7" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/images/wivvi-emblem.webp" alt="" aria-hidden="true" className={`${className} rounded-lg object-cover`} />;
}
