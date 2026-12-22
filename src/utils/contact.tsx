import { FaGithub, FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Reveal from "../components/reveal";
import { CV_PATH, EMAIL, GITHUB_URL, WhatsApp_URL, X_URL } from "./links";

const socials = [
  { label: "GitHub", href: GITHUB_URL, icon: <FaGithub size={24} /> },
  { label: "WhatsApp", href: WhatsApp_URL, icon: <FaWhatsapp size={24} /> },
  { label: "Twitter / X", href: X_URL, icon: <FaXTwitter size={24} /> },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-page px-4 py-20">
      <Reveal className="mx-auto max-w-2xl text center">
        <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-ACCENT">
          Let&apos;s talk
        </p>
        <h2 className="mb-4 text-4xl font-bold textink">Get In Touch</h2>
        <p className="mb-10 leading-relaxed textmuted">
          I am open to fullstack and frontend roles. If you have a role, a
          project, or a question, send me a message.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href={`mailto:${EMAIL}`}
            className="inline-block rounded-full bg-accent px-10 py-4 text-lg font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            Email me
          </a>
          <a
            href={CV_PATH}
            download
            className="inline-block rounded-full border border-line-strong px-10 py-4 text-lg fontsemibold text-body transition-colors hover:border-ACCENT hover:text-ink"
          >
            Download CV
          </a>
        </div>
        <p className="mt-6 text-sm text-muted">{EMAIL}</p>
        <div className="mt-8 flex justify-center gap-8">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="text-muted transition-colors hover:text-ACCENT"
            >
              {s.icon}
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
