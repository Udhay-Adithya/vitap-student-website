"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { Bug, Menu, Moon, Sun, X } from "lucide-react"
import { GITHUB_ISSUES, GITHUB_REPO } from "@/lib/site"
import { StoreBadges } from "./store-badges"

const LINKS = [
  { href: "/features", label: "Features" },
  { href: "/#faq", label: "FAQ" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
]

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()
  const pathname = usePathname()

  useEffect(() => {
    setMounted(true)
  }, [])

  const isActive = (path: string) => pathname === path
  const isDark = mounted && resolvedTheme === "dark"

  return (
    <nav className="fixed z-50 w-full border-b-2 border-black bg-yellow-300 dark:border-yellow-300 dark:bg-zinc-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-3 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-black dark:focus-visible:outline-yellow-300"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-black bg-white shadow-[2px_2px_0_#000] dark:border-yellow-300 dark:bg-zinc-800">
              <img
                src="/app_icon.png"
                alt=""
                width={28}
                height={28}
                className="h-7 w-7 object-contain"
              />
            </span>
            <span className="truncate text-lg font-black uppercase tracking-tight text-black sm:text-xl dark:text-yellow-300">
              VITAP Student
            </span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {LINKS.map(({ href, label }) => {
              const active = isActive(href)
              return (
                <Link
                  key={href}
                  href={href}
                  className={`px-3 py-2 text-sm font-bold uppercase tracking-wide focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-black dark:focus-visible:outline-yellow-300 ${
                    active
                      ? "border-2 border-black bg-black text-yellow-300 dark:border-yellow-300 dark:bg-yellow-300 dark:text-black"
                      : "border-2 border-transparent text-black hover:border-black hover:bg-black hover:text-yellow-300 dark:text-yellow-300 dark:hover:border-yellow-300 dark:hover:bg-yellow-300 dark:hover:text-black"
                  }`}
                >
                  {label}
                </Link>
              )
            })}

            <span className="mx-2 h-6 w-0.5 bg-black/30 dark:bg-yellow-300/30" aria-hidden="true" />

            <a
              href={GITHUB_REPO}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="VITAP Student source code on GitHub"
              title="GitHub repository"
              className="flex h-9 w-9 items-center justify-center border-2 border-black bg-black text-white transition-transform duration-150 ease-out hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-black dark:border-yellow-300 dark:bg-yellow-300 dark:text-black dark:focus-visible:outline-yellow-300"
            >
              <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
            <a
              href={GITHUB_ISSUES}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Report an issue with VITAP Student"
              title="Report an issue"
              className="flex h-9 w-9 items-center justify-center border-2 border-black bg-white text-black transition-transform duration-150 ease-out hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-black dark:border-yellow-300 dark:bg-zinc-800 dark:text-yellow-300 dark:focus-visible:outline-yellow-300"
            >
              <Bug className="h-4 w-4" aria-hidden="true" />
            </a>

            <StoreBadges compact className="ml-1" />

            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="ml-1 flex h-9 w-9 items-center justify-center border-2 border-black bg-white text-black transition-transform duration-150 ease-out hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-black dark:border-yellow-300 dark:bg-zinc-800 dark:text-yellow-300 dark:focus-visible:outline-yellow-300"
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            >
              {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="flex h-9 w-9 items-center justify-center border-2 border-black bg-white text-black focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-black dark:border-yellow-300 dark:bg-zinc-800 dark:text-yellow-300 dark:focus-visible:outline-yellow-300"
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            >
              {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="flex h-9 w-9 items-center justify-center border-2 border-black bg-white text-black focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-black dark:border-yellow-300 dark:bg-zinc-800 dark:text-yellow-300 dark:focus-visible:outline-yellow-300"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div id="mobile-menu" className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t-2 border-black bg-yellow-300 px-4 py-4 dark:border-yellow-300 dark:bg-zinc-900 lg:hidden">
          <div className="space-y-1">
            {[{ href: "/", label: "Home" }, ...LINKS].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block border-2 px-4 py-2 text-sm font-bold uppercase tracking-wide focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-black dark:focus-visible:outline-yellow-300 ${
                  isActive(href)
                    ? "border-black bg-black text-yellow-300 dark:border-yellow-300 dark:bg-yellow-300 dark:text-black"
                    : "border-transparent text-black hover:border-black hover:bg-black hover:text-yellow-300 dark:text-yellow-300 dark:hover:border-yellow-300 dark:hover:bg-yellow-300 dark:hover:text-black"
                }`}
              >
                {label}
              </Link>
            ))}
            <a
              href={GITHUB_ISSUES}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 border-2 border-transparent px-4 py-2 text-sm font-bold uppercase tracking-wide text-black hover:border-black hover:bg-black hover:text-yellow-300 dark:text-yellow-300 dark:hover:border-yellow-300 dark:hover:bg-yellow-300 dark:hover:text-black"
            >
              <Bug className="h-4 w-4" aria-hidden="true" />
              Report an issue
            </a>
            <a
              href={GITHUB_REPO}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="block border-2 border-transparent px-4 py-2 text-sm font-bold uppercase tracking-wide text-black hover:border-black hover:bg-black hover:text-yellow-300 dark:text-yellow-300 dark:hover:border-yellow-300 dark:hover:bg-yellow-300 dark:hover:text-black"
            >
              GitHub repository
            </a>
          </div>
          <div className="mt-4 border-t-2 border-black pt-4 dark:border-yellow-300">
            <p className="mb-3 text-xs font-black uppercase tracking-widest text-black dark:text-yellow-300">
              Get the app
            </p>
            <StoreBadges />
          </div>
        </div>
      )}
    </nav>
  )
}
