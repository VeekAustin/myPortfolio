const timeline = [
  { year: "2026", event: "Learned Next.js App Router and TypeScript deeply" },
  {
    year: "2025",
    event: "Built first full-stack app with React and a REST API",
  },
  {
    year: "2024",
    event: "Started learning web development with HTML, CSS & JavaScript",
  },
  {
    year: "2021",
    event: "Discovered programming — wrote my first Python script",
  },
];

const facts = [
  ["Focus", "React & Next.js"],
  ["Language", "TypeScript"],
  ["Styling", "Tailwind CSS"],
  ["Learning style", "Project-based"],
];

export default function About() {
  return (
    <div className="min-h-screen bg-page px-6 py-24">
      <div className="max-w-4xl mx-auto">
        <p className="text-xs tracking-[0.2em] uppercase text-ACCENT font-medium mb-3">
          The person behind the code
        </p>
        <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-extrabold tracking-tight text-ink mb-12">
          About Me
        </h1>

        {/* Bio + quick facts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <p className="text-base text-muted leading-[1.85] mb-5">
              I'm Victor, a software developer passionate about building things
              for the web. I learn best by doing — which means real projects,
              real problems, and real solutions.
            </p>
            <p className="text-base text-muted leading-[1.85]">
              Right now I'm focused on the Next.js ecosystem: App Router, server
              components, TypeScript, and Tailwind CSS.
            </p>
          </div>

          <div className="bg-surface border border-line rounded-xl p-6">
            <p className="text-xs tracking-[0.15em] uppercase text-faint mb-4">
              Quick facts
            </p>
            {facts.map(([label, value]) => (
              <div
                key={label}
                className="flex justify-between py-2.5 border-b border-line last:border-0"
              >
                <span className="text-sm text-faint">{label}</span>
                <span className="text-sm text-ACCENT font-medium">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div>
          <p className="text-xs tracking-[0.15em] uppercase text-faint mb-6">
            Journey
          </p>
          <div className="flex flex-col">
            {timeline.map((item) => (
              <div
                key={item.year}
                className="grid grid-cols-[72px_1fr] gap-6 pb-7"
              >
                <span className="text-sm font-bold text-ACCENT pt-0.5">
                  {item.year}
                </span>
                <p className="text-sm text-muted leading-relaxed border-l border-line pl-6">
                  {item.event}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
