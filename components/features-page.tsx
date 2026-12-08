import Link from "next/link"
import {
  ArrowRight,
  BarChart3,
  Bell,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  CloudSun,
  Code2,
  ExternalLink,
  FileText,
  Fingerprint,
  FolderOpen,
  GraduationCap,
  Landmark,
  Megaphone,
  Palette,
  Receipt,
  ShieldCheck,
  Sparkles,
  Ticket,
  Users,
} from "lucide-react"
import { GITHUB_REPO } from "@/lib/site"
import { StoreBadges } from "./store-badges"

const GROUPS = [
  {
    title: "Academics",
    accent: "bg-yellow-300",
    icon: GraduationCap,
    description:
      "The pages students open VTOP for, with the details arranged so a quick check stays quick.",
    features: [
      {
        title: "Attendance",
        icon: CheckCircle2,
        description:
          "Subject-wise and day-wise attendance, including capstone and SDP. See the percentage and the classes behind it.",
      },
      {
        title: "Timetable",
        icon: CalendarDays,
        description:
          "Today and the rest of the week, sorted by time. Class reminders can be scheduled on the device.",
      },
      {
        title: "Marks and grades",
        icon: BarChart3,
        description:
          "Internal marks by course, grade history, credits, and CGPA. The optional calculator opens in your browser.",
      },
      {
        title: "Exam schedule",
        icon: GraduationCap,
        description:
          "Exam dates, times, venues, and course codes, with optional reminders before each exam.",
      },
      {
        title: "Academic calendar",
        icon: BookOpen,
        description:
          "Holidays, exam days, instructional days, and named events for the selected semester.",
      },
      {
        title: "Outings",
        icon: Ticket,
        description:
          "General and weekend outing forms, plus the requests you have already submitted.",
      },
    ],
  },
  {
    title: "Coursework",
    accent: "bg-blue-300",
    icon: FolderOpen,
    description:
      "Files and records that usually mean opening several portal pages and a file manager.",
    features: [
      {
        title: "Course materials",
        icon: FolderOpen,
        description:
          "Course pages with materials and syllabus downloads, saved through the system file dialog.",
      },
      {
        title: "Digital assignments",
        icon: FileText,
        description:
          "Upload, update, and download assignment files from the app, with progress notifications.",
      },
      {
        title: "Faculty directory",
        icon: Users,
        description:
          "Search the faculty list, then open a profile for the contact details VTOP provides.",
      },
      {
        title: "Payments",
        icon: Receipt,
        description:
          "Pending payments and payment receipts in one place, with pull to refresh.",
      },
      {
        title: "Biometric attendance",
        icon: Fingerprint,
        description:
          "Biometric punch logs, grouped by date, without a separate trip to the portal.",
      },
      {
        title: "Mentor details",
        icon: Users,
        description:
          "Your mentor and proctor details from the profile, reachable from Quick Access.",
      },
    ],
  },
  {
    title: "Campus and daily use",
    accent: "bg-pink-300",
    icon: Sparkles,
    description:
      "Small utilities that make the app part of the day rather than a page you visit once a week.",
    features: [
      {
        title: "Weather",
        icon: CloudSun,
        description:
          "Campus forecast from Open-Meteo using fixed coordinates. No location permission.",
      },
      {
        title: "For You",
        icon: Sparkles,
        description:
          "A curated feed of student tools, events, and resources, cached for fast opens.",
      },
      {
        title: "Announcements",
        icon: Megaphone,
        description:
          "Campus notices from the project's announcement feed, shown on the home screen.",
      },
      {
        title: "VTOP portal",
        icon: Landmark,
        description:
          "Open the full VTOP portal already signed in when the app does not cover a task.",
      },
      {
        title: "Reminders",
        icon: Bell,
        description:
          "Class and exam notifications scheduled locally, with adjustable lead times.",
      },
      {
        title: "Themes",
        icon: Palette,
        description:
          "Light, dark, AMOLED, and a set of colour themes, with adjustable font scale.",
      },
    ],
  },
]

export default function FeaturesPage() {
  return (
    <main id="main" className="min-h-screen bg-[#fffef0] dark:bg-zinc-950">
      <section className="border-b-2 border-black bg-yellow-300 pb-12 pt-28 dark:border-yellow-300 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-block border-2 border-black bg-black px-3 py-1 text-xs font-black uppercase tracking-widest text-yellow-300 shadow-[3px_3px_0_#555]">
            Features
          </div>
          <h1 className="mt-4 max-w-4xl text-4xl font-black uppercase leading-none tracking-tight text-black sm:text-5xl lg:text-6xl dark:text-white">
            Everything the app does today
          </h1>
          <div className="mt-4 h-2 w-24 border border-black bg-black dark:border-yellow-300 dark:bg-yellow-300" />
          <p className="mt-5 max-w-2xl border-l-4 border-black pl-4 text-base font-bold text-zinc-800 sm:text-lg dark:border-yellow-300 dark:text-zinc-300">
            No roadmap items, no invented numbers. These are the screens and
            tools in the current release, built on the VTOP account you already
            use.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:px-8">
        {GROUPS.map(({ title, accent, icon: GroupIcon, description, features }) => (
          <section key={title} aria-labelledby={`group-${title.toLowerCase().replace(/\s+/g, "-")}`}>
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className={`${accent} flex h-12 w-12 shrink-0 items-center justify-center border-2 border-black text-black shadow-[4px_4px_0_#000]`}>
                <GroupIcon className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h2
                  id={`group-${title.toLowerCase().replace(/\s+/g, "-")}`}
                  className="text-2xl font-black uppercase tracking-tight text-black sm:text-3xl dark:text-white"
                >
                  {title}
                </h2>
                <p className="mt-2 max-w-2xl text-sm font-medium leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
                  {description}
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {features.map(({ title: featureTitle, icon: Icon, description: featureDescription }) => (
                <article
                  key={featureTitle}
                  className="flex h-full flex-col border-2 border-black bg-white p-6 shadow-[4px_4px_0_#000] transition-transform duration-150 ease-out hover:-translate-y-1 dark:border-zinc-600 dark:bg-zinc-900"
                >
                  <Icon className="h-5 w-5 text-black dark:text-yellow-300" aria-hidden="true" />
                  <h3 className="mt-4 text-lg font-black uppercase tracking-tight text-black dark:text-white">
                    {featureTitle}
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {featureDescription}
                  </p>
                </article>
              ))}
            </div>
          </section>
        ))}

        <section className="border-2 border-black bg-green-100 p-7 shadow-[5px_5px_0_#000] sm:p-10 dark:border-zinc-600 dark:bg-zinc-900">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-6 w-6 text-black dark:text-green-300" aria-hidden="true" />
              <h2 className="text-2xl font-black uppercase tracking-tight text-black sm:text-3xl dark:text-white">
                Privacy is part of the feature list
              </h2>
            </div>
            <p className="mt-4 text-sm font-medium leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
              Credentials stay in the platform secure store. Academic data stays
              in a local database. Analytics are coarse and can be switched off.
              Logging out clears the account&apos;s local data.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/privacy" className="btn-primary text-sm">
                Read the privacy policy
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={GITHUB_REPO}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-sm"
              >
                <Code2 className="mr-2 h-4 w-4" aria-hidden="true" />
                Read the code
                <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="border-t-2 border-black pt-10 text-center dark:border-yellow-300">
          <h2 className="text-2xl font-black uppercase tracking-tight text-black sm:text-3xl dark:text-white">
            Get the app
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Free on Android and iOS. Independent, open source, and not
            affiliated with VIT-AP University.
          </p>
          <div className="mt-6 flex justify-center">
            <StoreBadges className="justify-center" />
          </div>
        </section>
      </div>
    </main>
  )
}
