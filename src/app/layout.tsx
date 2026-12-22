import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../utils/navbar";
import Footer from "../components/footer";
import FloatingChat from "../components/floating-chat";
import ThemeProvider from "../components/theme-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Victor Augustine Inieke | Junior Full Stack Developer",
  description:
    "Junior Full Stack Developer building responsive web applications and REST APIs with React, Next.js, TypeScript, Node.js and MongoDB.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className="scroll-smooth"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className={`${inter.className} bg-page text-body`}>
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="dark"
          enableSystem={false}
        >
          <Navbar />
          {children}
          <Footer />
          <FloatingChat />
        </ThemeProvider>
      </body>
    </html>
  );
}
