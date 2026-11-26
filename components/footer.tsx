import Link from "next/link"
import { Bug, Code2, ExternalLink } from "lucide-react"
import {
  AUTHOR,
  GITHUB_ISSUES,
  GITHUB_NEW_ISSUE,
  GITHUB_REPO,
  LICENSE_URL,
} from "@/lib/site"
import { StoreBadges } from "./store-badges"

export default function Footer() {
  return (
    <footer className="border-t-2 border-black bg-black text-white dark:border-yellow-300 dark:bg-zinc-950">
      <div className="flex h-2" aria-hidden="true">
        <div className="flex-1 bg-yellow-300" />
        <div className="flex-1 bg-pink-400" />
        <div className="flex-1 bg-blue-400" />
        <div className="flex-1 bg-green-400" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="group flex w-fit items-center gap-3 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-yellow-300"
            >
              <span className="flex h-10 w-10 items-center justify-center border-2 border-yellow-300 bg-zinc-900 shadow-[3px_3px_0_#FFE500]">
                <img src="/app_icon.png" alt="" width={28} height={28} className="h-7 w-7 object-contain" />
              </span>
              <span className="text-xl font-black uppercase tracking-tight text-white group-hover:text-yellow-300">
                VITAP Student
              </span>
            </Link>
            <p className="mt-5 max-w-sm border-l-2 border-yellow-300 pl-4 text-sm font-medium leading-relaxed text-zinc-400">
              An independent, open source app for VIT-AP students. Attendance,
              timetable, marks, outings, and campus tools, built on the VTOP
              account you already have.
            </p>
            <p className="mt-4 text-xs font-medium leading-relaxed text-zinc-500">
              Not affiliated with VIT-AP University. VIT-AP and VTOP are the
              university&apos;s names, not this project&apos;s.
            </p>
            <div className="mt-6">
              <StoreBadges />
            </div>
          </div>

          <div>
            <h2 className="border-b-2 border-yellow-300 pb-2 text-sm font-black uppercase tracking-widest text-yellow-300">
              Product
            </h2>
            <ul className="mt-4 space-y-3">
              {[
                { label: "Features", href: "/features" },
                { label: "Screenshots", href: "/#screenshots" },
                { label: "FAQ", href: "/#faq" },
                { label: "Privacy policy", href: "/privacy" },
              ].map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm font-medium text-zinc-400 hover:text-yellow-300 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-yellow-300"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="border-b-2 border-pink-300 pb-2 text-sm font-black uppercase tracking-widest text-pink-300">
              Legal
            </h2>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/privacy"
                  className="text-sm font-medium text-zinc-400 hover:text-pink-300 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-pink-300"
                >
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm font-medium text-zinc-400 hover:text-pink-300 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-pink-300"
                >
                  Terms of use
                </Link>
              </li>
              <li>
                <a
                  href={LICENSE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-zinc-400 hover:text-pink-300 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-pink-300"
                >
                  GPL-3.0 license
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={GITHUB_ISSUES}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-zinc-400 hover:text-pink-300 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-pink-300"
                >
                  <Bug className="h-3 w-3" aria-hidden="true" />
                  Report an issue
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="border-b-2 border-blue-300 pb-2 text-sm font-black uppercase tracking-widest text-blue-300">
              Source
            </h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={GITHUB_REPO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-zinc-400 hover:text-blue-300 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-blue-300"
                >
                  <Code2 className="h-3 w-3" aria-hidden="true" />
                  GitHub repository
                </a>
              </li>
              <li>
                <a
                  href={GITHUB_NEW_ISSUE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-zinc-400 hover:text-blue-300 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-blue-300"
                >
                  New issue
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={AUTHOR.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-zinc-400 hover:text-blue-300 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-blue-300"
                >
                  {AUTHOR.name}
                </a>
              </li>
              <li>
                <a
                  href="/llms.txt"
                  className="text-sm font-medium text-zinc-400 hover:text-blue-300 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-blue-300"
                >
                  llms.txt
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t-2 border-zinc-800 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
            © 2026 VITAP Student. Built by{" "}
            <a
              href={AUTHOR.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow-300 hover:text-yellow-200 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-yellow-300"
            >
              {AUTHOR.name}
            </a>
          </p>
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
            Independent project. Not affiliated with VIT-AP University.
          </p>
        </div>
      </div>
    </footer>
  )
}
