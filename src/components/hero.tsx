"use client";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { CV_PATH } from "../utils/links";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

export default function Hero() {
  const reduce = useReducedMotion();
  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };
  return (
    <section
      id="home"
      className="flex min-h-screen items-center justify-center bg-page px-4 pt-20 text-body"
    >
      <motion.div
        className="max-w-3xl text-center"
        variants={container}
        initial={reduce ? "show" : "hidden"}
        animate="show"
      >
        <motion.div
          variants={item}
          className="relative mx-auto mb-6 h-28 w-28 overflow-hidden rounded-full ring-2 ring-ACCENT ring-offset-2 ring-offset-page"
        >
          <Image
            src="/myprofilepic.png"
            alt="Victor Augustine"
            fill
            sizes="112px"
            className="object-cover"
            priority
          />
        </motion.div>
        <motion.div variants={item} className="mb-6 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-line bgsurface px-4 py-1.5 text-sm text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-ACCENT opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex h2 w-2 rounded-full bg-ACCENT" />
            </span>
            Open to fullstack, frontend and backend roles
          </div>
        </motion.div>
        <motion.h1
          variants={item}
          className="mb-4 text-5xl font-bold textink md:text-7xl"
        >
          Victor Augustine Inieke
        </motion.h1>
        <motion.h2
          variants={item}
          className="mb-6 text-2xl text-muted md:text-3xl"
        >
          Fullstack Developer
        </motion.h2>
        <motion.p
          variants={item}
          className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-muted"
        >
          I build full-stack web apps with React, Next.js, TypeScript, Node.js,
          Prisma and MongoDB.
        </motion.p>
        <motion.div
          variants={item}
          className="flex flex-wrap justify-center gap-4"
        >
          <Link
            href="#projects"
            className="rounded-full bg-accent px-8 py-3 font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            View My Work
          </Link>
          <a
            href={CV_PATH}
            download
            className="rounded-full border borderline-strong px-8 py-3 font-semibold text-body transition-colors hover:border-ACCENT hover:textink"
          >
            Download CV
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
