import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "../../components/PageShell";

export const metadata: Metadata = { title: "Accessibility Statement — WIVVI" };

export default function Accessibility() {
  return <TextPage title="Accessibility Statement" intro="Last updated 2 December 2026">
    <p>WIVVI should be usable by everyone who is curious. We are working towards the Web Content Accessibility Guidelines (WCAG) 2.1 at level AA.</p>

    <h2>What we have done</h2>
    <ul>
      <li>Light text on a dark background, with high contrast for the main text and buttons.</li>
      <li>Pages can be used with a keyboard. Menus and dialogs close with the Escape key, and the item in focus is outlined.</li>
      <li>Buttons that show only an icon have text labels for screen readers.</li>
      <li>Headings are used in order, so pages can be navigated by heading.</li>
      <li>Text can be enlarged with your browser&apos;s zoom without losing content.</li>
    </ul>

    <h2>Known limitations</h2>
    <ul>
      <li><strong>The discovery map.</strong> The 2D and 3D maps are visual and are hard to use with a screen reader. The same concepts, connections and sources are listed in text in the side panels and the Discoveries list, which work with a keyboard and screen reader.</li>
      <li><strong>Motion.</strong> The map moves while it settles into place. You can switch to the 2D view, which moves less.</li>
      <li><strong>Outside sources.</strong> Papers and pages that WIVVI links to are run by other organisations, and their accessibility is outside our control.</li>
    </ul>

    <h2>The website is hosted by Netlify</h2>
    <p>WIVVI moved from Wix to its own code in 2026, so accessibility is now our responsibility rather than the website builder&apos;s. We test new pages as they are added, and we know there is more to do.</p>

    <h2>Tell us about a problem</h2>
    <p>If something on WIVVI is hard to use, or you need information in a different format, please <Link href="/contact">contact us</Link>. Tell us the page and what went wrong, and we will try to fix it or provide the relevant information in another reasonable format.</p>
  </TextPage>;
}
