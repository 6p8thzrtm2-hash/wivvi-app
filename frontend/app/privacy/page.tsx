import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "../../components/PageShell";

export const metadata: Metadata = { title: "Privacy Policy — WIVVI" };

export default function Privacy() {
  return <TextPage title="Privacy Policy" intro="Effective 3 December 2026">
    <p>This policy explains what information WIVVI handles when you use wivvi.org, why, and who else is involved. WIVVI is a small, independent project, and we try to collect as little as possible.</p>

    <h2>Please don&apos;t enter personal information</h2>
    <p>Please do not enter confidential, sensitive, medical or personal information in a research question. Questions are sent to outside services to be answered (see below), so treat a question as something you would be happy to type into a search engine.</p>

    <h2>Your research questions</h2>
    <p>When you ask WIVVI a question, it is sent to two outside services so that WIVVI can answer it:</p>
    <ul>
      <li><strong>Google Gemini</strong>, an AI service from Google, which helps interpret the question and describe the connections found.</li>
      <li><strong>SerpApi</strong>, which runs Google searches for published sources related to the question.</li>
    </ul>
    <p>The WIVVI server does not save your questions or results. The discovery map is kept in your browser while the page is open, and it is gone when you close or refresh the page. Google and SerpApi handle the information under their own privacy policies.</p>

    <h2>Your SerpApi key</h2>
    <p>To run live searches, you connect your own SerpApi key. WIVVI looks after it like this:</p>
    <ul>
      <li>The key is encrypted and kept only in the server&apos;s memory. It is never written to a database or a file.</li>
      <li>Your browser holds only a random session cookie, not the key itself.</li>
      <li>The key is deleted after one hour without activity, or straight away when you disconnect.</li>
      <li>The key is used only to run your searches. It is never sent to Google Gemini.</li>
    </ul>
    <p>Searches you run use your own SerpApi account and count towards its monthly limit.</p>

    <h2>Cookies</h2>
    <p>WIVVI uses one cookie, and only after you connect a SerpApi key: a session cookie that links your browser to your encrypted key on the server. It cannot be read by scripts on the page and it expires when your session ends. WIVVI does not use advertising or analytics cookies.</p>

    <h2>The Weekly WIVVI Question</h2>
    <p>If you sign up for the Weekly WIVVI Question, your email address is collected and stored by <a href="https://buttondown.com/legal/privacy" target="_blank" rel="noreferrer">Buttondown</a>, the service that sends it. You will receive an email asking you to confirm before you are added. Your address is used only to send the weekly question and occasional WIVVI updates. It is never sold or shared. Every email has an unsubscribe link, and you can ask us to delete your address at any time through the <Link href="/contact">contact form</Link>.</p>

    <h2>Approved investigations</h2>
    <p>Some investigations submitted on the earlier version of WIVVI were approved for public sharing and are shown on the <Link href="/investigations">Approved investigations</Link> page. Only the research question and WIVVI&apos;s analysis are shown. No names or email addresses are published. If you would like an investigation you submitted removed, please <Link href="/contact">contact us</Link>.</p>

    <h2>Contact messages</h2>
    <p>If you send a message through the <Link href="/contact">contact form</Link>, we receive your name, email address and message. They are stored by Netlify, which hosts the website, and are used only to reply to you. You can ask us to delete them at any time.</p>

    <h2>Hosting and server logs</h2>
    <p>The website is hosted by Netlify and the WIVVI server runs on Render. Like most web hosts, they may keep standard technical logs, such as IP addresses, browser type and the time of each request, for security and to keep the service running.</p>

    <h2>Children&apos;s privacy</h2>
    <p>WIVVI is not directed at children under 13, and we do not knowingly collect personal information from them. If you believe a child has sent us personal information, please <Link href="/contact">contact us</Link> and we will delete it.</p>

    <h2>Your choices</h2>
    <p>You can disconnect your SerpApi key at any time from the connection settings, which deletes it from the server. To ask what information we hold about you, or to have it deleted, please <Link href="/contact">contact us</Link>.</p>

    <h2>Changes to this policy</h2>
    <p>If WIVVI starts collecting new information, for example for accounts or saved investigations, this policy will be updated before that happens, and the date at the top will change.</p>
  </TextPage>;
}
