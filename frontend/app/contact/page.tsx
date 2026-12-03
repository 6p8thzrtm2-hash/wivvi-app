import type { Metadata } from "next";
import ContactForm from "../../components/ContactForm";
import { TextPage } from "../../components/PageShell";

export const metadata: Metadata = { title: "Contact — WIVVI" };

export default function Contact() {
  return <TextPage title="Contact" intro="A question, an idea for an investigation, something that doesn't work, or a request to delete your information. We'd like to hear from you.">
    <ContactForm />
  </TextPage>;
}
