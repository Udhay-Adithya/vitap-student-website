import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  BookOpen,
  Bug,
  CalendarClock,
  Clock,
  Check,
  CloudSun,
  Code2,
  Coffee,
  Download,
  FileText,
  HardDrive,
  KeyRound,
  Landmark,
  LogOut,
  MapPin,
  Palette,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { FAQS } from "@/lib/faqs";
import {
  AUTHOR,
  GITHUB_ISSUES,
  GITHUB_NEW_ISSUE,
  GITHUB_REPO,
  LICENSE_URL,
} from "@/lib/site";
import { StoreBadges } from "./store-badges";

type Shot = { src: string; alt: string; width: number; height: number };

const SHOTS = {
  home: {
    src: "/screenshots/home.webp",
    alt: "VITAP Student home screen with the class happening now, weather and quick access",
    width: 640,
    height: 1386,
  },
  timetable: {
    src: "/screenshots/timetable.webp",
    alt: "Timetable screen listing the day's classes with times, rooms and faculty",
    width: 640,
    height: 1386,
  },
  attendance: {
    src: "/screenshots/attendance.webp",
    alt: "Attendance screen with a percentage for every theory course",
    width: 640,
    height: 1386,
  },
  exams: {
    src: "/screenshots/exams.webp",
    alt: "Exam schedule screen with date, time, venue and seat for each exam",
    width: 640,
    height: 1386,
  },
  outing: {
    src: "/screenshots/outing.webp",
    alt: "Weekend outing form with place, time slot and outing date",
    width: 640,
    height: 1386,
  },
  account: {
    src: "/screenshots/account.webp",
    alt: "Account screen showing CGPA, credits and the semester switcher",
    width: 640,
    height: 1386,
  },
} satisfies Record<string, Shot>;

type ChipSpec = { content: ReactNode; className: string; tilt?: string };

type Feature = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  shot: Shot;
  card: string;
  chips: ChipSpec[];
};

const FEATURES: Feature[] = [
  {
    id: "attendance",
    eyebrow: "Attendance",
    title: "Know where you stand before the next class",
    body: "Every subject's percentage at a glance, split into theory and lab, with the day-by-day record a tap away.",
    points: [
      "Subject-wise and day-wise attendance",
      "Capstone and SDP attendance included",
      "Low attendance stands out in red",
    ],
    shot: SHOTS.attendance,
    card: "bg-[#FBD3E3] dark:bg-[#3b2430]",
    chips: [
      {
        content: <span className="text-2xl font-black">93%</span>,
        className:
          "flex flex-col items-center justify-center rounded-full text-center leading-none right-5 top-6 h-[4.5rem] w-[4.5rem] bg-[#FFE97A]",
        tilt: "-8deg",
      },
      {
        content: "Theory · Lab",
        className: "rounded-full px-3.5 py-1.5 left-4 top-28 bg-white",
        tilt: "-4deg",
      },
      {
        content: (
          <span>
            <span className="text-red-600">74%</span> Machine Learning
          </span>
        ),
        className: "rounded-2xl px-3.5 py-2.5 bottom-8 right-5 bg-white",
        tilt: "3deg",
      },
    ],
  },
  {
    id: "timetable",
    eyebrow: "Timetable",
    title: "Your day, sorted the way it actually runs",
    body: "Classes in time order with the room, slot and faculty, and reminders that fire on your phone before each one.",
    points: [
      "Today's classes and the week ahead",
      "Rooms, slots and faculty on every class",
      "Class reminders scheduled on your device",
    ],
    shot: SHOTS.timetable,
    card: "bg-[#CDEFD8] dark:bg-[#1f3327]",
    chips: [
      {
        content: "5 classes today",
        className: "rounded-full px-3.5 py-1.5 right-5 top-6 bg-[#FFE97A]",
        tilt: "5deg",
      },
      {
        content: (
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            10:00 AM · AB2-108
          </span>
        ),
        className: "rounded-2xl px-3.5 py-2.5 bottom-10 left-4 bg-white",
        tilt: "-3deg",
      },
      {
        content: <MapPin className="h-6 w-6" />,
        className:
          "flex flex-col items-center justify-center rounded-full text-center leading-none bottom-28 right-6 h-14 w-14 bg-[#FBD3E3]",
        tilt: "8deg",
      },
    ],
  },
  {
    id: "exams",
    eyebrow: "Exams",
    title: "Dates, venues and seats, all in one list",
    body: "CAT, FAT and the rest, with the time, venue, seat location and reporting time for every paper.",
    points: [
      "Every exam type in its own tab",
      "Venue, seat number and reporting time",
      "Exam reminders before the day",
    ],
    shot: SHOTS.exams,
    card: "bg-[#DCD5FB] dark:bg-[#29243d]",
    chips: [
      {
        content: "CAT-1",
        className: "rounded-full px-3.5 py-1.5 left-5 top-8 bg-white",
        tilt: "-5deg",
      },
      {
        content: (
          <span className="flex flex-col leading-tight">
            <span className="text-[10px] uppercase tracking-widest">Seat</span>
            <span className="text-xl font-black">R1C7</span>
          </span>
        ),
        className: "rounded-xl px-3 py-2 right-5 top-20 bg-[#FFE97A]",
        tilt: "6deg",
      },
      {
        content: (
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            Reporting 01:30 PM
          </span>
        ),
        className: "rounded-2xl px-3.5 py-2.5 bottom-8 left-5 bg-white",
        tilt: "2deg",
      },
    ],
  },
  {
    id: "outings",
    eyebrow: "Outings",
    title: "Apply for an outing in under a minute",
    body: "Weekend and general outings from the same screen, with the places and time slots VTOP offers right now.",
    points: [
      "Weekend and general outing forms",
      "Outing history with approval status",
      "Only offered while VTOP's form is open",
    ],
    shot: SHOTS.outing,
    card: "bg-[#CFE6FB] dark:bg-[#1f2c3b]",
    chips: [
      {
        content: "Weekend",
        className: "rounded-full px-3.5 py-1.5 right-5 top-7 bg-white",
        tilt: "4deg",
      },
      {
        content: "9:30 AM to 3:30 PM",
        className: "rounded-2xl px-3.5 py-2.5 left-4 top-36 bg-[#FFE97A]",
        tilt: "-4deg",
      },
      {
        content: <Check className="h-7 w-7" strokeWidth={3} />,
        className:
          "flex flex-col items-center justify-center rounded-full text-center leading-none bottom-10 right-6 h-16 w-16 bg-[#CDEFD8]",
        tilt: "-6deg",
      },
    ],
  },
  {
    id: "grades",
    eyebrow: "Grades",
    title: "CGPA, credits and every grade you've earned",
    body: "Marks by component, your grade history semester by semester, and a CGPA calculator when you want to plan ahead.",
    points: [
      "Internal marks for every course",
      "Grade history and earned credits",
      "A CGPA calculator to plan ahead",
    ],
    shot: SHOTS.account,
    card: "bg-[#FFF1A6] dark:bg-[#3a3418]",
    chips: [
      {
        content: (
          <>
            <span className="text-2xl font-black">9.22</span>
            <span className="mt-1 text-[10px] uppercase tracking-widest">
              CGPA
            </span>
          </>
        ),
        className:
          "flex flex-col items-center justify-center rounded-full text-center leading-none left-4 top-10 h-20 w-20 bg-[#FBD3E3]",
        tilt: "-10deg",
      },
      {
        content: (
          <>
            <span className="text-xl font-black">160</span>
            <span className="mt-0.5 text-[10px] uppercase tracking-widest">
              credits
            </span>
          </>
        ),
        className:
          "flex flex-col items-center justify-center rounded-full text-center leading-none right-5 top-24 h-[4.5rem] w-[4.5rem] bg-[#FFE97A]",
        tilt: "8deg",
      },
      {
        content: "Grade history",
        className: "rounded-full px-3.5 py-1.5 bottom-9 right-6 bg-white",
        tilt: "-3deg",
      },
    ],
  },
];

const EXTRAS = [
  {
    title: "Digital assignments",
    icon: FileText,
    body: "Upload, replace and download assignment files.",
  },
  {
    title: "Academic calendar",
    icon: BookOpen,
    body: "Holidays, exam days and events for the semester.",
  },
  {
    title: "Campus weather",
    icon: CloudSun,
    body: "A forecast for the campus, no location permission.",
  },
  {
    title: "For You",
    icon: Sparkles,
    body: "Student-picked tools, events and resources.",
  },
  {
    title: "Course materials",
    icon: Download,
    body: "Course pages with materials and syllabus.",
  },
  {
    title: "Faculty directory",
    icon: Users,
    body: "Search faculty and open their contact details.",
  },
  {
    title: "VTOP portal",
    icon: Landmark,
    body: "The full portal, already signed in, when you need it.",
  },
  {
    title: "Reminders",
    icon: Bell,
    body: "Class and exam alerts, scheduled on your phone.",
  },
  {
    title: "Themes",
    icon: Palette,
    body: "Light, dark, AMOLED and a set of colour themes.",
  },
];

const STATS = [
  { value: "Free", label: "No paid tier, no ads", bg: "bg-[#FFE97A]" },
  { value: "0", label: "Servers holding your data", bg: "bg-[#CDEFD8]" },
  { value: "2", label: "Platforms: Android and iOS", bg: "bg-[#CFE6FB]" },
  { value: "GPL-3.0", label: "Open source, every line", bg: "bg-[#FBD3E3]" },
];

const MARQUEE = [
  "Attendance",
  "Timetable",
  "Marks",
  "Grades and CGPA",
  "Exam schedule",
  "Outings",
  "Assignments",
  "Academic calendar",
  "Reminders",
  "Campus weather",
];

const PRIVACY_POINTS = [
  {
    title: "Credentials on device",
    icon: KeyRound,
    body: "Your VTOP login sits in the iOS Keychain or Android Keystore, not on a server.",
  },
  {
    title: "Academic data on device",
    icon: HardDrive,
    body: "Attendance, timetable, marks and grades live in the app's local database.",
  },
  {
    title: "Analytics you can switch off",
    icon: ShieldCheck,
    body: "Only coarse cohort data is sent. No user ID, no name, no academic records.",
  },
  {
    title: "Logout clears it",
    icon: LogOut,
    body: "Credentials, academic data, reminders and the analytics identity are removed.",
  },
];

function Eyebrow({
  children,
  className = "bg-white",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`${className} inline-flex items-center rounded-full border-2 border-black px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-black`}
    >
      {children}
    </span>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  accent,
  center = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  accent?: string;
  center?: boolean;
}) {
  return (
    <div className={`mb-10 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <Eyebrow className={accent}>{eyebrow}</Eyebrow>
      <h2 className="mt-4 text-balance text-3xl font-black leading-[1.08] tracking-tight text-black sm:text-4xl lg:text-5xl dark:text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base font-medium leading-relaxed text-zinc-700 sm:text-lg dark:text-zinc-300">
          {description}
        </p>
      )}
    </div>
  );
}

/** A screenshot inside an iPhone-style body. Sizes are percentages of the
 *  width, so the frame scales with whatever width its parent gives it. */
function Phone({
  shot,
  className = "",
  sizes,
  priority = false,
}: {
  shot: Shot;
  className?: string;
  sizes: string;
  priority?: boolean;
}) {
  const button = "absolute w-[1.5%] min-w-[3px] bg-zinc-800";
  return (
    <div className={`relative select-none ${className}`}>
      <span
        aria-hidden="true"
        className={`${button} -left-[1.2%] top-[17%] h-[5%] rounded-l-sm`}
      />
      <span
        aria-hidden="true"
        className={`${button} -left-[1.2%] top-[25%] h-[9%] rounded-l-sm`}
      />
      <span
        aria-hidden="true"
        className={`${button} -left-[1.2%] top-[36%] h-[9%] rounded-l-sm`}
      />
      <span
        aria-hidden="true"
        className={`${button} -right-[1.2%] top-[28%] h-[13%] rounded-r-sm`}
      />
      <div
        className="border-2 border-black bg-zinc-900 p-[3.6%] shadow-[0_28px_40px_-18px_rgba(0,0,0,0.45)] dark:border-zinc-600"
        style={{ borderRadius: "15% / 7%" }}
      >
        <div
          className="overflow-hidden bg-black"
          style={{ borderRadius: "12% / 5.6%" }}
        >
          <Image
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            sizes={sizes}
            priority={priority}
            className="h-auto w-full"
          />
        </div>
      </div>
    </div>
  );
}

function Chip({
  children,
  className,
  tilt = "0deg",
}: {
  children: ReactNode;
  className: string;
  tilt?: string;
}) {
  return (
    <div
      aria-hidden="true"
      style={{ ["--tilt" as string]: tilt }}
      className={`${className} border-2 border-black text-xs font-bold text-black shadow-[3px_3px_0_#000] sm:text-sm`}
    >
      {children}
    </div>
  );
}

export default function HomePage() {
  return (
    <main id="main" className="bg-[#fffdf3] dark:bg-zinc-950">
      {/* Hero */}
      <section className="px-3 pt-24 sm:px-5 sm:pt-28">
        <div className="dot-grid relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border-2 border-black bg-[#F3EA8C] shadow-[6px_6px_0_#000] sm:rounded-[2.75rem] dark:border-zinc-700 dark:bg-[#2b2a12]">
          <div className="relative z-10 mx-auto max-w-3xl px-5 pt-12 text-center sm:px-8 sm:pt-16 motion-enter">
            <h1 className="text-balance text-[2.5rem] font-black leading-[1.02] tracking-tight text-black sm:text-6xl lg:text-7xl dark:text-white">
              Your VIT-AP day,
              <br className="hidden sm:block" /> all in one app
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base font-medium leading-relaxed text-zinc-800 sm:text-lg dark:text-zinc-200">
              Attendance, timetable, marks, exams, outings and assignments, on
              your own VTOP account. Everything it fetches stays on your phone.
            </p>
            <StoreBadges className="mt-8 justify-center" />
            <a
              href={GITHUB_REPO}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-black bg-white px-4 py-2 text-sm font-bold text-black transition-transform duration-150 ease-out hover:-translate-y-0.5 dark:border-zinc-600 dark:bg-zinc-900 dark:text-white"
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              Read the source on GitHub
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Phones: the home screen in front, two more fanned out behind it. */}
          <div className="relative mx-auto mt-8 h-[380px] max-w-5xl sm:mt-10 sm:h-[460px] lg:h-[500px]">
            <div className="absolute bottom-[-110px] left-1/2 z-10 w-[230px] -translate-x-1/2 sm:bottom-[-150px] sm:w-[300px] lg:w-[320px]">
              <div className="motion-enter motion-delay-1">
                <Phone
                  shot={SHOTS.home}
                  priority
                  sizes="(max-width: 640px) 230px, 320px"
                />
              </div>
            </div>
            <div className="absolute bottom-[-190px] left-[-4%] hidden w-[200px] -rotate-[9deg] sm:block md:left-[2%] lg:left-[9%] lg:w-[240px]">
              <div className="motion-enter motion-delay-2">
                <Phone shot={SHOTS.timetable} sizes="240px" />
              </div>
            </div>
            <div className="absolute bottom-[-190px] right-[-4%] hidden w-[200px] rotate-[9deg] sm:block md:right-[2%] lg:right-[9%] lg:w-[240px]">
              <div className="motion-enter motion-delay-2">
                <Phone shot={SHOTS.attendance} sizes="240px" />
              </div>
            </div>

            {/* Chips echo what the phones show. Only the first two appear on
                phones, where a single straight screenshot is shown. */}
            <Chip
              className="float-slow absolute left-[3%] top-2 z-20 rounded-full px-3.5 py-1.5 bg-[#FBD3E3] sm:left-[14%] sm:top-4"
              tilt="-6deg"
            >
              93% attendance
            </Chip>
            <Chip
              className="float-slower absolute right-[3%] top-14 z-20 rounded-2xl px-3.5 py-2.5 bg-white sm:right-[13%] sm:top-10"
              tilt="5deg"
            >
              <span className="flex items-center gap-1.5">
                <CalendarClock className="h-4 w-4" />
                Next class 10:00 AM
              </span>
            </Chip>
            <Chip
              className="float-slower absolute left-[2%] top-36 z-20 hidden h-[4.5rem] w-[4.5rem] flex flex-col items-center justify-center rounded-full text-center leading-none bg-[#CFE6FB] md:flex lg:left-[6%]"
              tilt="-10deg"
            >
              <CloudSun className="h-5 w-5" />
              <span className="mt-1 text-base font-black">28°</span>
            </Chip>
            <Chip
              className="float-slow absolute right-[1%] top-40 z-20 hidden w-52 rounded-2xl px-3.5 py-2.5 bg-[#FFE97A] lg:block xl:right-[4%]"
              tilt="4deg"
            >
              <span className="flex items-center justify-between text-[10px] uppercase tracking-widest">
                CSE3302 · Theory
                <span className="rounded-full bg-black px-1.5 py-0.5 text-[9px] text-[#FFE97A]">
                  Now
                </span>
              </span>
              <span className="mt-1 block text-base font-black">
                Database Systems
              </span>
              <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-black/15">
                <span className="block h-full w-2/5 rounded-full bg-black" />
              </span>
              <span className="mt-1 block text-[11px]">22m left</span>
            </Chip>
            <Chip
              className="float-slower absolute bottom-16 right-[5%] z-20 hidden rounded-full px-3.5 py-1.5 bg-[#CDEFD8] md:block lg:right-[25%]"
              tilt="4deg"
            >
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4" strokeWidth={3} />
                Outing applied
              </span>
            </Chip>
            <Chip
              className="float-slow absolute bottom-24 left-[5%] z-20 hidden h-20 w-20 flex flex-col items-center justify-center rounded-full text-center leading-none bg-[#DCD5FB] lg:flex lg:left-[24%]"
              tilt="9deg"
            >
              <span className="text-2xl font-black">5</span>
              <span className="mt-1 text-[10px] uppercase tracking-widest">
                classes
              </span>
            </Chip>
          </div>
        </div>
      </section>

      {/* Feature strip */}
      <div className="marquee mt-10 overflow-hidden border-y-2 border-black bg-black py-4 text-white dark:border-zinc-700">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((item, i) => (
            <span
              key={`${item}-${i}`}
              aria-hidden={i >= MARQUEE.length}
              className="flex items-center gap-6 whitespace-nowrap pr-6 text-sm font-bold uppercase tracking-widest sm:text-base"
            >
              {item}
              <span className="text-[#F3EA8C]" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Feature sections */}
      <section id="features" className="scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            center
            eyebrow="Features"
            accent="bg-[#F3EA8C]"
            title="The VTOP checks you do every day, done in seconds"
            description="Built around what students open VTOP for. No dashboard for its own sake."
          />

          <div className="space-y-16 sm:space-y-24">
            {FEATURES.map((feature, index) => {
              const flip = index % 2 === 1;
              return (
                <article
                  key={feature.id}
                  id={feature.id}
                  className="reveal grid scroll-mt-24 items-center gap-8 md:grid-cols-2 lg:gap-16"
                >
                  <div className={flip ? "md:order-2" : ""}>
                    <Eyebrow className="bg-white">{feature.eyebrow}</Eyebrow>
                    <h3 className="mt-4 text-balance text-2xl font-black leading-tight tracking-tight text-black sm:text-4xl dark:text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-zinc-700 sm:text-lg dark:text-zinc-300">
                      {feature.body}
                    </p>
                    <ul className="mt-6 space-y-3">
                      {feature.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm font-semibold text-zinc-800 sm:text-base dark:text-zinc-200"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-black bg-[#F3EA8C] text-black">
                            <Check
                              className="h-3 w-3"
                              strokeWidth={3}
                              aria-hidden="true"
                            />
                          </span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={flip ? "md:order-1" : ""}>
                    <div
                      className={`soft-card soft-lift relative mx-auto flex h-[400px] max-w-md items-start justify-center overflow-hidden px-6 pt-10 sm:h-[460px] ${feature.card}`}
                    >
                      <div
                        className="dot-grid absolute inset-0 opacity-60"
                        aria-hidden="true"
                      />
                      <div className="relative w-[230px] sm:w-[260px]">
                        <Phone shot={feature.shot} sizes="260px" />
                      </div>
                      {feature.chips.map((chip, i) => (
                        <Chip
                          key={i}
                          className={`${i % 2 ? "float-slower" : "float-slow"} absolute z-10 ${chip.className}`}
                          tilt={chip.tilt}
                        >
                          {chip.content}
                        </Chip>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Everything else */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            center
            eyebrow="And more"
            accent="bg-[#CFE6FB]"
            title="Also in the app"
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {EXTRAS.map(({ title, icon: Icon, body }) => (
              <li key={title} className="reveal">
                <div className="soft-card soft-lift flex h-full items-start gap-4 bg-white p-5 dark:bg-zinc-900">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-black bg-[#F3EA8C] text-black">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-black text-black dark:text-white">
                      {title}
                    </p>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {body}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <dl className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {STATS.map(({ value, label, bg }) => (
              <div
                key={label}
                className={`reveal soft-card p-5 text-black sm:p-6 ${bg}`}
              >
                <dt className="sr-only">{label}</dt>
                <dd>
                  <span className="block text-3xl font-black tracking-tight sm:text-4xl">
                    {value}
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-zinc-800">
                    {label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Privacy */}
      <section id="privacy" className="scroll-mt-24 px-3 py-6 sm:px-5">
        <div className="soft-card mx-auto max-w-7xl bg-[#CDEFD8] px-5 py-12 sm:px-10 sm:py-16 dark:bg-[#17261d]">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Privacy"
                title="Local first, not cloud first"
                description="No account on a developer server and no central database of student records. The app talks to VTOP directly, then keeps what it fetched on your phone."
              />
              <Link
                href="/privacy"
                className="inline-flex items-center gap-2 rounded-full border-2 border-black bg-white px-5 py-2.5 text-sm font-bold text-black shadow-[3px_3px_0_#000] transition-transform duration-150 ease-out hover:-translate-y-0.5"
              >
                Read the privacy policy
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {PRIVACY_POINTS.map(({ title, icon: Icon, body }) => (
                <div
                  key={title}
                  className="reveal rounded-3xl border-2 border-black bg-white p-5 dark:border-zinc-700 dark:bg-zinc-900"
                >
                  <Icon
                    className="h-5 w-5 text-black dark:text-[#CDEFD8]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 font-black text-black dark:text-white">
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

      {/* Open source */}
      <section id="open-source" className="scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <div>
            <SectionHeading
              eyebrow="Open source"
              accent="bg-[#FBD3E3]"
              title="Read the code before you trust it"
              description="Released under the GNU GPL v3.0. The code, the issue tracker and every release are public. If something looks wrong, you can check it."
            />
            <div className="flex flex-wrap gap-3">
              <a
                href={GITHUB_REPO}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm"
              >
                <img
                  src="https://cdn.simpleicons.org/github/000000"
                  alt=""
                  width={16}
                  height={16}
                  className="mr-2 h-4 w-4"
                />
                GitHub repository
              </a>
              <a
                href={GITHUB_NEW_ISSUE}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-sm"
              >
                <Bug className="mr-2 h-4 w-4" aria-hidden="true" />
                Report an issue
              </a>
              <a
                href={LICENSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-sm"
              >
                GPL-3.0 license
              </a>
            </div>
          </div>

          <div className="reveal soft-card bg-white p-6 sm:p-8 dark:bg-zinc-900">
            <h3 className="text-lg font-black text-black dark:text-white">
              Built in the open
            </h3>
            <dl className="mt-5 space-y-4 text-sm">
              {[
                ["App", "Flutter and Dart"],
                ["VTOP client", "Rust, through flutter_rust_bridge"],
                ["Local storage", "ObjectBox and platform secure storage"],
                [
                  "License",
                  "GPL-3.0 only, with section 7 terms for naming and attribution",
                ],
                ["Author", AUTHOR.name],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-zinc-200 pb-3 last:border-0 last:pb-0 dark:border-zinc-700"
                >
                  <dt className="font-bold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                    {label}
                  </dt>
                  <dd className="font-medium text-zinc-800 dark:text-zinc-200">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 pb-16 sm:pb-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            center
            eyebrow="FAQ"
            accent="bg-[#DCD5FB]"
            title="Questions students actually ask"
            description="Short answers about the things people check before signing in."
          />
          <div className="space-y-3">
            {FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-3xl border-2 border-black bg-white shadow-[4px_4px_0_#000] transition-shadow open:bg-[#FFF8CF] dark:border-zinc-700 dark:bg-zinc-900 dark:open:bg-zinc-900"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-3xl p-5 text-left text-base font-bold text-black focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-black sm:text-lg dark:text-white dark:focus-visible:outline-yellow-300 [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-black bg-[#F3EA8C] text-lg leading-none text-black transition-transform duration-200 ease-out group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="px-5 pb-5 text-sm font-medium leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing call to action */}
      <section
        id="support"
        className="scroll-mt-24 px-3 pb-16 sm:px-5 sm:pb-24"
      >
        <div className="dot-grid relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border-2 border-black bg-[#F3EA8C] px-5 py-14 text-center shadow-[6px_6px_0_#000] sm:rounded-[2.75rem] sm:px-10 sm:py-20 dark:border-zinc-700 dark:bg-[#2b2a12]">
          <div className="relative z-10 mx-auto max-w-2xl">
            <Image
              src="/app_icon.png"
              alt=""
              width={72}
              height={72}
              className="mx-auto h-16 w-16 rounded-2xl border-2 border-black bg-white p-1.5 shadow-[3px_3px_0_#000]"
            />
            <h2 className="mt-4 text-balance text-3xl font-black leading-tight tracking-tight text-black sm:text-5xl dark:text-white">
              Stop logging in to VTOP for every little thing
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base font-medium leading-relaxed text-zinc-800 sm:text-lg dark:text-zinc-200">
              Free on Android and iOS. Sign in once with your VTOP account and
              the day is on your home screen.
            </p>
            <StoreBadges className="mt-8 justify-center" />
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={GITHUB_REPO}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-sm"
              >
                <Star className="mr-2 h-4 w-4" aria-hidden="true" />
                Star on GitHub
              </a>
              <a
                href={GITHUB_ISSUES}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-sm"
              >
                <Bug className="mr-2 h-4 w-4" aria-hidden="true" />
                Report an issue
              </a>
              <a
                href="https://buymeacoffee.com/udhayxdw"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-sm"
              >
                <Coffee className="mr-2 h-4 w-4" aria-hidden="true" />
                Buy me a coffee
              </a>
            </div>
            <p className="mt-6 text-xs font-semibold text-zinc-700 dark:text-zinc-400">
              Not affiliated with VIT-AP University. Donations are optional and
              unlock nothing in the app.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
