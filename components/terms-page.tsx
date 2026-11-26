import Link from "next/link"
import { ExternalLink, Scale } from "lucide-react"
import {
  AUTHOR,
  EFFECTIVE_DATE,
  GITHUB_ISSUES,
  GITHUB_REPO,
  LICENSE_URL,
} from "@/lib/site"

function Section({
  id,
  number,
  title,
  accent,
  children,
}: {
  id: string
  number: string
  title: string
  accent: string
  children: React.ReactNode
}) {
  return (
    <section aria-labelledby={id} className="scroll-mt-24">
      <div className="flex items-start gap-3">
        <span
          className={`${accent} mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border-2 border-black text-sm font-black text-black shadow-[2px_2px_0_#000]`}
        >
          {number}
        </span>
        <h2 id={id} className="text-xl font-black uppercase leading-tight tracking-tight text-black sm:text-2xl dark:text-white">
          {title}
        </h2>
      </div>
      <div className="mt-4 space-y-4 pl-0 sm:pl-11">{children}</div>
    </section>
  )
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="border-2 border-black bg-white p-5 shadow-[3px_3px_0_#000] dark:border-zinc-700 dark:bg-zinc-900">
      {children}
    </div>
  )
}

export default function TermsPage() {
  return (
    <main id="main" className="min-h-screen bg-[#fffef0] dark:bg-zinc-950">
      <section className="border-b-2 border-black bg-pink-300 pb-12 pt-28 dark:border-yellow-300 dark:bg-zinc-900">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="inline-block border-2 border-black bg-black px-3 py-1 text-xs font-black uppercase tracking-widest text-pink-300 shadow-[3px_3px_0_#555]">
            Legal
          </div>
          <h1 className="mt-4 text-4xl font-black uppercase leading-none tracking-tight text-black sm:text-5xl dark:text-white">
            Terms of Use
          </h1>
          <div className="mt-4 h-2 w-24 border border-black bg-black dark:border-pink-300 dark:bg-pink-300" />
          <p className="mt-4 text-sm font-bold text-zinc-800 dark:text-zinc-300">
            <span className="bg-black px-2 py-0.5 text-xs font-black uppercase text-white">
              Effective date
            </span>{" "}
            {EFFECTIVE_DATE}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
        <div className="border-2 border-black border-l-8 border-l-pink-500 bg-pink-50 p-5 shadow-[4px_4px_0_#000] dark:border-zinc-600 dark:border-l-pink-400 dark:bg-zinc-900">
          <div className="flex items-start gap-3">
            <Scale className="mt-0.5 h-5 w-5 shrink-0 text-pink-700 dark:text-pink-300" aria-hidden="true" />
            <p className="text-sm font-medium leading-relaxed text-zinc-800 sm:text-base dark:text-zinc-200">
              These terms cover your use of VITAP Student, an independent app by{" "}
              {AUTHOR.name}. By using the app, you agree to them. If you do not
              agree, do not use the app.
            </p>
          </div>
        </div>

        <Section id="independent" number="01" title="An independent app" accent="bg-yellow-300">
          <Card>
            <p className="text-sm font-medium leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
              VITAP Student is built and maintained independently by{" "}
              {AUTHOR.name}, a student. It is not affiliated with, endorsed by,
              sponsored by, or operated by VIT-AP University, VTOP, or any
              university department. The names VIT-AP and VTOP belong to the
              university and are used only to describe what the app connects to.
            </p>
            <p className="mt-3 text-sm font-medium leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
              The app is not an official source of academic records. Always check
              VTOP or the university for official attendance, marks, schedules,
              and notices.
            </p>
          </Card>
        </Section>

        <Section id="account" number="02" title="Your account and your responsibility" accent="bg-pink-300">
          <Card>
            <p className="text-sm font-medium leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
              You need your own valid VTOP credentials to use the app. You are
              responsible for keeping your username, password, and OTPs private,
              and for following the university&apos;s rules for VTOP. Do not
              share your credentials with anyone, including someone asking for
              help with the app.
            </p>
            <p className="mt-3 text-sm font-medium leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
              If you change your VTOP password, update it in the app too.
              If you believe your account is compromised, change the password on
              VTOP and contact the university. The app cannot recover your
              account or reset your VTOP password.
            </p>
          </Card>
        </Section>

        <Section id="acceptable-use" number="03" title="Acceptable use" accent="bg-blue-300">
          <p className="text-sm font-medium leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            Use the app for your own account and in line with university rules
            and the law. In particular, do not:
          </p>
          <ul className="space-y-3">
            {[
              "Sign in to another student's VTOP account or collect their data.",
              "Try to bypass VTOP's password, OTP, or other security checks.",
              "Send excessive automated requests to VTOP or otherwise disrupt the service.",
              "Use the app to break university policy, privacy law, or any other applicable law.",
              "Claim that the app or a fork is official, endorsed, or operated by VIT-AP University.",
              "Distribute a modified version without meeting the license and branding terms.",
            ].map((item) => (
              <li
                key={item}
                className="flex gap-3 text-sm font-medium leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-black bg-blue-200 text-xs font-black text-black">
                  !
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="license" number="04" title="Open source license" accent="bg-green-300">
          <Card>
            <p className="text-sm font-medium leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
              The app&apos;s source code is licensed under the GNU General Public
              License, version 3 only (GPL-3.0-only). The repository also carries
              additional terms under section 7 of that license, covering
              attribution and the project name and icon. If you distribute a
              modified version, its source must be available under the same
              license, the attribution must remain, and the fork must use its own
              name and icon. Read the repository&apos;s LICENSE, NOTICE, and
              BRANDING files for the exact terms.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={GITHUB_REPO}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-sm"
              >
                GitHub repository
                <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={LICENSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-sm"
              >
                GPL-3.0 text
                <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Card>
        </Section>

        <Section id="third-parties" number="05" title="Third-party services" accent="bg-orange-300">
          <p className="text-sm font-medium leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            The app connects to services the project does not control: VTOP,
            Firebase Analytics, Open-Meteo, GitHub, the For You feed API, and the
            external CGPA calculator. Their availability, accuracy, and data
            practices are their own. Your use of those services may also be
            covered by their terms and privacy policies.
          </p>
        </Section>

        <Section id="warranty" number="06" title="No warranty" accent="bg-yellow-300">
          <p className="text-sm font-medium leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            The app is provided as is and as available, without warranties of any
            kind, express or implied. There is no guarantee that data is accurate,
            complete, or current, that VTOP will keep working the same way, or
            that the app will be free of bugs. VTOP changes can break features
            without notice.
          </p>
        </Section>

        <Section id="liability" number="07" title="Limitation of liability" accent="bg-purple-300">
          <p className="text-sm font-medium leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            To the extent permitted by law, the developer is not liable for
            indirect, incidental, special, or consequential damages, or for lost
            data, lost marks, account issues, missed deadlines, or academic
            decisions made using the app. Nothing here excludes liability that
            cannot be excluded under applicable law.
          </p>
        </Section>

        <Section id="changes" number="08" title="Changes and ending use" accent="bg-blue-300">
          <p className="text-sm font-medium leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            These terms may change when the app changes. The effective date at
            the top will be updated and the new version posted on this page.
            Continuing to use the app after a change means you accept the updated
            terms. You can stop using the app at any time by logging out and
            uninstalling it. The developer may stop distributing or supporting
            the app at any time.
          </p>
        </Section>

        <Section id="law" number="09" title="Governing law" accent="bg-green-300">
          <p className="text-sm font-medium leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            These terms are governed by the laws of India. Any dispute will be
            handled under applicable Indian law.
          </p>
        </Section>

        <Section id="contact" number="10" title="Contact" accent="bg-pink-300">
          <Card>
            <p className="text-sm font-medium leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
              Questions about these terms can be raised in the public issue
              tracker. Do not post your VTOP password, an OTP, your full
              registration number, or screenshots with personal data in a public
              issue.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={GITHUB_ISSUES}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm"
              >
                Open a GitHub issue
                <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
              <Link href="/privacy" className="btn-secondary text-sm">
                Privacy policy
              </Link>
            </div>
          </Card>
        </Section>
      </div>
    </main>
  )
}
