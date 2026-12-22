"use client";

import Reveal from "./reveal";
import { GITHUB_URL } from "../utils/links";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";

const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then((m) => m.GitHubCalendar),
  {
    ssr: false,
    loading: () => (
      <div className="h-[170px] animate-pulse rounded-lg bg-line" />
    ),
  },
);

const USERNAME = "VeekAustin";

export default function GithubActivity() {
  const { resolvedTheme } = useTheme();
  const scheme = resolvedTheme === "light" ? "light" : "dark";
  return (
    <section id="activity" className="bg-surface px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-3 text-center text-4xl font-bold text-ink">
          GitHub Activity
        </h2>
        <p className="mb-12 text-center text-sm text-faint">
          My contributions over the last year.
        </p>

        <Reveal>
          <div className="rounded-2xl border border-line bg-page p-6">
            {/* Scrolls sideways inside the card on small screens */}
            <div className="overflow-x-auto">
              <GitHubCalendar
                username={USERNAME}
                colorScheme={scheme}
                blockSize={12}
                blockMargin={4}
                fontSize={13}
                theme={{
                  light: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
                  dark: ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"],
                }}
              />
            </div>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-medium text-ACCENT transition-colors hover:text-accent-hover"
            >
              View my GitHub profile →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
