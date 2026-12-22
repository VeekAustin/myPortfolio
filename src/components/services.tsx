import type { IconType } from "react-icons";
import { FiLayers, FiMonitor, FiDatabase, FiUploadCloud } from "react-icons/fi";
import Reveal from "./reveal";

interface Service {
  title: string;
  description: string;
  icon: IconType;
}

const services: Service[] = [
  {
    title: "Fullstack web apps",
    description:
      "End-to-end products with a Next.js frontend, an Express API, MongoDB, and user login that works.",
    icon: FiLayers,
  },
  {
    title: "Frontend development",
    description:
      "Responsive, accessible interfaces in React and TypeScript, built from a Figma file or from scratch.",
    icon: FiMonitor,
  },
  {
    title: "APIs and databases",
    description:
      "REST APIs with JWT authentication, schema design, validation, and clear error handling.",
    icon: FiDatabase,
  },
  {
    title: "Deployment and handoff",
    description:
      "Live on Vercel or Docker, with environment setup and a README your team can follow.",
    icon: FiUploadCloud,
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-page px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <p className="mb-2 text-center text-xs font-medium uppercase tracking-[0.2em] text-ACCENT">
          How I can help
        </p>
        <h2 className="mb-3 text-center text-4xl font-bold text-ink">
          Services
        </h2>
        <p className="mb-12 text-center text-sm textfaint">
          Work I take on, for teams and clients.
        </p>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map(({ title, description, icon: Icon }, i) => (
            <Reveal key={title} delay={i * 0.08} className="h-full">
              <div className="h-full rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-ACCENT">
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-line text-xl text-ACCENT">
                  <Icon aria-hidden />
                </span>
                <h3 className="mb-2 text-lg font-bold text-ink">{title}</h3>
                <p className="text-sm leading-relaxed text-muted">
                  {description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a
            href="#contact"
            className="inline-block rounded-full border border-line-strong px-8 py-3 font-semibold textbody transition-colors hover:border-ACCENT hover:text-ink"
          >
            Start a conversation
          </a>
        </div>
      </div>
    </section>
  );
}
