import fs from "node:fs"
import path from "node:path"
import Link from "next/link"
import {
  ArrowRight,
  BarChart3,
  Bell,
  BookOpen,
  Bug,
  CalendarDays,
  CheckCircle2,
  CloudSun,
  Code2,
  Coffee,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  HardDrive,
  KeyRound,
  Landmark,
  LogOut,
  Palette,
  ShieldCheck,
  Sparkles,
  Star,
  Ticket,
  Users,
} from "lucide-react"
import { FAQS } from "@/lib/faqs"
import {
  APP_STORE,
  AUTHOR,
  GITHUB_ISSUES,
  GITHUB_NEW_ISSUE,
  GITHUB_REPO,
  LICENSE_URL,
  PLAY_STORE,
} from "@/lib/site"
import { PhoneFrame } from "./phone-frame"
import { StoreBadges } from "./store-badges"

const SCREENSHOT_SLOTS = [
  {
    src: "/home.png",
    label: "Home",
    alt: "VITAP Student home screen showing today's classes and quick access",
  },
  {
    src: "/screenshots/attendance.png",
    label: "Attendance",
    alt: "Attendance screen with subject-wise percentages",
  },
  {
    src: "/screenshots/timetable.png",
    label: "Timetable",
    alt: "Weekly timetable screen with class times and rooms",
  },
  {
    src: "/screenshots/marks.png",
    label: "Marks",
    alt: "Marks screen with internal assessment details",
  },
  {
    src: "/screenshots/outing.png",
    label: "Outing",
    alt: "Outing screen for general and weekend requests",
  },
  {
    src: "/screenshots/assignments.png",
    label: "Assignments",
    alt: "Digital assignments screen with upload and download actions",
  },
  {
    src: "/screenshots/for-you.png",
    label: "For You",
    alt: "For You feed with student tools and campus resources",
  },
]

const ACADEMIC_FEATURES = [
  {
    title: "Attendance",
    icon: CheckCircle2,
    description:
      "Subject-wise and day-wise attendance, including capstone and SDP. See where you stand before the next class.",
  },
  {
    title: "Timetable",
    icon: CalendarDays,
    description:
      "Today's classes, rooms, and upcoming sessions in one schedule, sorted the way a day actually runs.",
  },
  {
    title: "Marks and grades",
    icon: BarChart3,
    description:
      "Internal marks by course, grade history, and CGPA, with a calculator you can open when you need it.",
  },
  {
    title: "Outings",
    icon: Ticket,
    description:
      "Apply for general and weekend outings, and see the forms VTOP currently has open.",
  },
  {
    title: "Digital assignments",
    icon: FileText,
    description:
      "Upload, update, and download assignment files without hunting through the portal.",
  },
  {
    title: "Academic calendar",
    icon: BookOpen,
    description:
      "Holidays, exam days, instructional days, and named events for the semester in one view.",
  },
]

const EXTRA_FEATURES = [
  { title: "Campus weather", icon: CloudSun, description: "Open-Meteo forecast for the campus, with no location permission." },
  { title: "For You", icon: Sparkles, description: "A curated feed of student tools, events, and resources, cached for quick opens." },
  { title: "Course materials", icon: Download, description: "Course pages with materials and syllabus downloads." },
  { title: "Faculty directory", icon: Users, description: "Search faculty, then open a profile for contact details." },
  { title: "Exam schedule", icon: GraduationCap, description: "Exam dates, times, venues, and reminders set on your phone." },
  { title: "VTOP portal", icon: Landmark, description: "Open the full portal already signed in when the app is not enough." },
  { title: "Reminders", icon: Bell, description: "Class and exam notifications scheduled locally on your device." },
  { title: "Themes", icon: Palette, description: "Light, dark, AMOLED, and a set of colour themes for the app." },
]

const TRUST_POINTS = [
  { label: "Local data", icon: HardDrive },
  { label: "Open source", icon: Code2 },
  { label: "Free to use", icon: Star },
]

function getAvailableScreenshots() {
  return SCREENSHOT_SLOTS.filter((shot) =>
    fs.existsSync(path.join(process.cwd(), "public", shot.src.replace(/^\//, ""))),
  )
}

function SectionHeading({
  eyebrow,
  title,
  description,
  accent,
}: {
  eyebrow: string
  title: string
  description: string
  accent: string
}) {
  return (
    <div className="mb-10 max-w-3xl">
      <span
        className={`${accent} inline-block border-2 border-black px-3 py-1 text-xs font-black uppercase tracking-widest text-black shadow-[3px_3px_0_#000]`}
      >
        {eyebrow}
      </span>
      <h2 className="mt-5 text-3xl font-black uppercase leading-[1.05] tracking-tight text-black sm:text-4xl lg:text-5xl dark:text-white">
        {title}
      </h2>
      <div className="mt-4 h-2 w-24 border border-black bg-black dark:border-yellow-300 dark:bg-yellow-300" />
      <p className="mt-5 text-base font-medium leading-relaxed text-zinc-700 sm:text-lg dark:text-zinc-300">
        {description}
      </p>
    </div>
  )
}

export default function HomePage() {
  const screenshots = getAvailableScreenshots()

  return (
    <main id="main" className="bg-[#fffef0] dark:bg-zinc-950">
      <section className="relative overflow-hidden border-b-2 border-black dark:border-yellow-300">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-24 hidden h-40 w-40 rotate-12 border-2 border-black bg-yellow-300 lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-16 left-0 hidden h-24 w-24 -rotate-6 border-2 border-black bg-yellow-300 md:block"
        />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 pb-16 pt-28 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:px-8 lg:pb-24 lg:pt-32">
          <div className="min-w-0 motion-enter">
            <div className="inline-flex flex-wrap items-center gap-2 border-2 border-black bg-yellow-300 px-3 py-1 text-xs font-black uppercase tracking-widest text-black shadow-[3px_3px_0_#000]">
              <span>Independent</span>
              <span aria-hidden="true">/</span>
              <span>Open source</span>
              <span aria-hidden="true">/</span>
              <span>Free</span>
            </div>

            <h1 className="mt-6 text-[2.6rem] font-black uppercase leading-[0.95] tracking-tight text-black sm:text-6xl lg:text-7xl dark:text-white">
              Your VIT-AP day,{" "}
              <span className="inline-block border-2 border-black bg-yellow-300 px-2 text-black shadow-[4px_4px_0_#000]">
                in one place.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl border-l-4 border-black pl-4 text-lg font-medium leading-relaxed text-zinc-800 sm:text-xl dark:border-yellow-300 dark:text-zinc-200">
              Attendance, timetable, marks, outings, assignments, and campus
              tools. Sign in with your own VTOP account. Your academic data
              stays on your phone.
            </p>

            <div className="mt-8 flex flex-col gap-4">
              <StoreBadges />
              <a
                href={GITHUB_REPO}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-large w-full justify-center sm:w-fit"
              >
                <Code2 className="mr-2 h-5 w-5" aria-hidden="true" />
                View source on GitHub
                <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-2">
              {TRUST_POINTS.map(({ label, icon: Icon }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 border-2 border-black bg-white px-3 py-1.5 text-xs font-bold text-black dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>

            <p className="mt-6 max-w-xl text-sm font-medium leading-relaxed text-zinc-600 dark:text-zinc-400">
              Not affiliated with VIT-AP University. VITAP Student is a
              student-made client for the VTOP account you already use.
            </p>
          </div>

          <div className="relative flex justify-center lg:justify-end motion-enter motion-delay-1">
            <div className="relative w-full max-w-[270px]">
              <div
                aria-hidden="true"
                className="absolute -inset-4 -z-10 rotate-3 border-2 border-black bg-yellow-300"
              />
              <PhoneFrame
                src="/home.png"
                alt="VITAP Student home screen with today's classes and quick access"
                priority
                sizes="(max-width: 640px) 70vw, 270px"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-5 -left-5 flex h-12 w-12 items-center justify-center border-2 border-black bg-yellow-300 text-xl font-black shadow-[3px_3px_0_#000]"
              >
                V
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="border-b-2 border-black bg-black py-3 text-white dark:border-yellow-300 dark:bg-yellow-300 dark:text-black">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-7 gap-y-2 px-4 text-center text-[11px] font-black uppercase tracking-widest sm:text-xs">
          {["Attendance", "Timetable", "Marks", "Outings", "Assignments", "Calendar"].map(
            (item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="text-yellow-300 dark:text-black">
                  +
                </span>
                {item}
              </span>
            ),
          )}
        </div>
      </div>

      <section id="features" className="scroll-mt-24 border-b-2 border-black py-16 sm:py-20 dark:border-yellow-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Features"
            title="The VTOP checks you do every day"
            description="The app is built around the things students open VTOP for: attendance, classes, marks, outings, and assignments. No dashboard for its own sake."
            accent="bg-yellow-300"
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ACADEMIC_FEATURES.map(({ title, icon: Icon, description }) => (
              <article
                key={title}
                className="group flex h-full flex-col border-2 border-black bg-white p-6 shadow-[4px_4px_0_#000] transition-transform duration-150 ease-out hover:-translate-y-1 focus-within:-translate-y-1 dark:border-zinc-600 dark:bg-zinc-900"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center border-2 border-black bg-yellow-300 text-black">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-black uppercase tracking-tight text-black dark:text-white">
                  {title}
                </h3>
                <p className="mt-3 text-sm font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 border-2 border-black bg-white p-6 shadow-[4px_4px_0_#000] dark:border-zinc-600 dark:bg-zinc-900">
            <h3 className="text-lg font-black uppercase tracking-tight text-black dark:text-white">
              Also in the app
            </h3>
            <ul className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
              {EXTRA_FEATURES.map(({ title, icon: Icon, description }) => (
                <li key={title} className="flex gap-3">
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-black dark:text-yellow-300" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-black text-black dark:text-white">{title}</p>
                    <p className="mt-1 text-xs font-medium leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="screenshots" className="scroll-mt-24 border-b-2 border-black bg-white py-16 sm:py-20 dark:border-yellow-300 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Screenshots"
            title="A look inside the app"
            description="Real screens from the app. More slots appear as new screenshots are added to the site."
            accent="bg-blue-300"
          />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {screenshots.map((shot) => (
              <figure key={shot.src} className="flex flex-col items-center gap-4">
                <PhoneFrame
                  src={shot.src}
                  alt={shot.alt}
                  sizes="(max-width: 640px) 70vw, (max-width: 1024px) 40vw, 250px"
                />
                <figcaption className="border-2 border-black bg-[#fffef0] px-3 py-1 text-xs font-black uppercase tracking-widest text-black shadow-[2px_2px_0_#000] dark:border-zinc-600 dark:bg-zinc-800 dark:text-white">
                  {shot.label}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm font-medium text-zinc-600 dark:text-zinc-400">
              The store listings show the full current set of screens, including
              attendance, timetable, marks, outings, assignments, and For You.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={PLAY_STORE} target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm">
                Google Play
                <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
              <a href={APP_STORE} target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm">
                App Store
                <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="privacy" className="scroll-mt-24 border-b-2 border-black bg-green-100 py-16 sm:py-20 dark:border-yellow-300 dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Privacy"
                title="Local first. Not cloud first."
                description="The app has no account on a developer server and no central database of student records. It talks to VTOP directly, then keeps what it fetched on your phone."
                accent="bg-green-300"
              />
              <Link
                href="/privacy"
                className="inline-flex items-center gap-2 border-2 border-black bg-white px-4 py-2 text-sm font-black text-black shadow-[3px_3px_0_#000] transition-transform duration-150 ease-out hover:-translate-y-0.5 dark:border-zinc-600 dark:bg-zinc-900 dark:text-white"
              >
                Read the privacy policy
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "Credentials on device",
                  icon: KeyRound,
                  body: "Your VTOP login sits in the iOS Keychain or Android Keystore, not on a server.",
                },
                {
                  title: "Academic data on device",
                  icon: HardDrive,
                  body: "Attendance, timetable, marks, and grades live in the app's local database.",
                },
                {
                  title: "Analytics you can switch off",
                  icon: ShieldCheck,
                  body: "Only coarse cohort data is sent. No user ID, no name, no academic records.",
                },
                {
                  title: "Logout clears it",
                  icon: LogOut,
                  body: "Credentials, academic data, reminders, and the analytics identity are removed.",
                },
              ].map(({ title, icon: Icon, body }) => (
                <div
                  key={title}
                  className="border-2 border-black bg-white p-5 shadow-[3px_3px_0_#000] dark:border-zinc-600 dark:bg-zinc-900"
                >
                  <Icon className="h-5 w-5 text-black dark:text-green-300" aria-hidden="true" />
                  <h3 className="mt-3 text-sm font-black uppercase tracking-wide text-black dark:text-white">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="open-source" className="scroll-mt-24 border-b-2 border-black py-16 sm:py-20 dark:border-yellow-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Open source"
                title="Read the code before you trust it"
                description="VITAP Student is released under the GNU GPL v3.0 only. The code, the issue tracker, and the release history are public. If something looks wrong, you can check it."
                accent="bg-pink-300"
              />
              <div className="flex flex-wrap gap-3">
                <a href={GITHUB_REPO} target="_blank" rel="noopener noreferrer" className="btn-primary text-sm">
                  <Code2 className="mr-2 h-4 w-4" aria-hidden="true" />
                  GitHub repository
                </a>
                <a href={GITHUB_NEW_ISSUE} target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm">
                  <Bug className="mr-2 h-4 w-4" aria-hidden="true" />
                  Report an issue
                </a>
                <a href={LICENSE_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm">
                  GPL-3.0 license
                  <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="border-2 border-black bg-white p-6 shadow-[5px_5px_0_#000] dark:border-zinc-600 dark:bg-zinc-900">
              <h3 className="text-lg font-black uppercase tracking-tight text-black dark:text-white">
                Built in the open
              </h3>
              <dl className="mt-5 space-y-4 text-sm">
                {[
                  ["App", "Flutter and Dart"],
                  ["VTOP client", "Rust through flutter_rust_bridge"],
                  ["Local storage", "ObjectBox and platform secure storage"],
                  ["License", "GPL-3.0 only, with section 7 terms for naming and attribution"],
                  ["Author", AUTHOR.name],
                ].map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-zinc-200 pb-3 last:border-0 last:pb-0 dark:border-zinc-700">
                    <dt className="font-black uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                      {label}
                    </dt>
                    <dd className="font-medium text-zinc-800 dark:text-zinc-200">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-xs font-medium leading-relaxed text-zinc-500 dark:text-zinc-400">
                The app name and icon have their own branding terms so forks can
                use their own identity. The code license is still GPL-3.0.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 border-b-2 border-black bg-white py-16 sm:py-20 dark:border-yellow-300 dark:bg-zinc-900">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions students actually ask"
            description="Short answers about the things people check before signing in."
            accent="bg-blue-300"
          />

          <div className="space-y-4">
            {FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group border-2 border-black bg-[#fffef0] shadow-[4px_4px_0_#000] open:shadow-[6px_6px_0_#000] dark:border-zinc-600 dark:bg-zinc-950"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-left text-base font-black text-black focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-black sm:text-lg dark:text-white dark:focus-visible:outline-yellow-300 [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center border-2 border-black bg-yellow-300 text-lg leading-none text-black transition-transform duration-150 ease-out group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="border-t-2 border-black px-5 py-4 dark:border-zinc-700">
                  <p className="text-sm font-medium leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="support" className="scroll-mt-24 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="border-2 border-black bg-yellow-300 p-7 shadow-[6px_6px_0_#000] sm:p-10">
            <div className="inline-block border-2 border-black bg-black px-3 py-1 text-xs font-black uppercase tracking-widest text-yellow-300">
              Support
            </div>
            <h2 className="mt-5 text-3xl font-black uppercase leading-tight tracking-tight text-black sm:text-4xl">
              Free, and staying free
            </h2>
            <p className="mt-4 max-w-2xl text-base font-medium leading-relaxed text-zinc-800">
              A star on GitHub is the most useful support: it helps other
              students find the project. Donations are optional, go to the
              developer, and unlock nothing in the app.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={GITHUB_REPO} target="_blank" rel="noopener noreferrer" className="btn-primary justify-center">
                <Star className="mr-2 h-5 w-5" aria-hidden="true" />
                Star the repository
              </a>
              <a href={GITHUB_ISSUES} target="_blank" rel="noopener noreferrer" className="btn-secondary justify-center">
                <Bug className="mr-2 h-5 w-5" aria-hidden="true" />
                Report an issue
              </a>
              <a
                href="https://buymeacoffee.com/udhayxdw"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary justify-center"
              >
                <Coffee className="mr-2 h-5 w-5" aria-hidden="true" />
                Buy me a coffee
              </a>
            </div>
            <p className="mt-5 text-xs font-bold uppercase tracking-wider text-zinc-700">
              Not affiliated with VIT-AP University. No donation changes what
              the app does.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
