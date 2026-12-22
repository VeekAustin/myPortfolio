"use client";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { FiMoon, FiSun } from "react-icons/fi";

export default function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    // The real theme is only known in the browser, so wait before showing an icon
    useEffect(() => setMounted(true), []);
    const isDark = resolvedTheme === "dark";
    return (
        <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={
                mounted
                    ? isDark
                        ? "Switch to light mode"
                        : "Switch to dark mode"
                    : "Toggle theme"
            }
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line 
                text-lg text-muted transition-colors hover:border-accent hover:text-accent"
        >
            {mounted ? isDark ? <FiSun /> : <FiMoon /> : <span className="h-4 w-4" />}
        </button>
    );
}