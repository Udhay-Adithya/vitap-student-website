import Link from "next/link"
import { ExternalLink, ShieldCheck } from "lucide-react"
import {
  AUTHOR,
  EFFECTIVE_DATE,
  GITHUB_REPO,
  GITHUB_ISSUES,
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

export default function PrivacyPage() {
  return (
    <main id="main" className="min-h-screen bg-[#fffef0] dark:bg-zinc-950">
      <section className="border-b-2 border-black bg-blue-300 pb-12 pt-28 dark:border-yellow-300 dark:bg-zinc-900">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="inline-block border-2 border-black bg-black px-3 py-1 text-xs font-black uppercase tracking-widest text-blue-300 shadow-[3px_3px_0_#555]">
            Legal
          </div>
          <h1 className="mt-4 text-4xl font-black uppercase leading-none tracking-tight text-black sm:text-5xl dark:text-white">
            Privacy Policy
          </h1>
          <div className="mt-4 h-2 w-24 border border-black bg-black dark:border-blue-300 dark:bg-blue-300" />
          <p className="mt-4 text-sm font-bold text-zinc-800 dark:text-zinc-300">
            <span className="bg-black px-2 py-0.5 text-xs font-black uppercase text-white">
              Effective date
            </span>{" "}
            {EFFECTIVE_DATE}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
        <div className="border-2 border-black border-l-8 border-l-blue-500 bg-blue-50 p-5 shadow-[4px_4px_0_#000] dark:border-zinc-600 dark:border-l-blue-400 dark:bg-zinc-900">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-700 dark:text-blue-300" aria-hidden="true" />
            <p className="text-sm font-medium leading-relaxed text-zinc-800 sm:text-base dark:text-zinc-200">
              VITAP Student is an independent app by {AUTHOR.name} for students
              at VIT-AP University. This page explains what the app stores on
              your phone, what leaves it, and the choices you have. It describes
              the app as it works today.
            </p>
          </div>
        </div>

        <Card>
          <h2 className="text-lg font-black uppercase tracking-tight text-black dark:text-white">
            The short version
          </h2>
          <p className="mt-3 text-sm font-medium leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            Your VTOP credentials and academic data stay on your phone. The app
            signs in to VTOP directly with your own credentials. The only
            analytics are coarse, optional, and can be turned off. There is no
            VITAP Student account, and no developer server stores your academic
            records.
          </p>
        </Card>

        <Section id="on-device" number="01" title="What stays on your phone" accent="bg-yellow-300">
          <Card>
            <h3 className="font-black text-black dark:text-white">VTOP credentials</h3>
            <p className="mt-2 text-sm font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">
              Your VTOP username and password are stored with{" "}
              <code className="border border-zinc-300 bg-zinc-100 px-1 py-0.5 text-xs dark:border-zinc-600 dark:bg-zinc-800">
                flutter_secure_storage
              </code>
              . On iOS this is the Keychain. On Android the credentials are
              encrypted and the key is protected by the Android Keystore. They
              are used to sign in to VTOP from your device. They are not sent to
              the developer.
            </p>
          </Card>
          <Card>
            <h3 className="font-black text-black dark:text-white">Academic data</h3>
            <p className="mt-2 text-sm font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">
              Attendance, timetable, marks, grades, profile details, outings,
              assignments, exam schedules, and the academic calendar are saved
              in a local ObjectBox database on your phone. The developer does
              not operate a server that receives or stores this data.
            </p>
          </Card>
          <Card>
            <h3 className="font-black text-black dark:text-white">Settings and photos</h3>
            <p className="mt-2 text-sm font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">
              Theme, notification preferences, last sync times, and your
              analytics choice are local. If you choose a profile picture, it
              stays on the device. Photo library access is requested only when
              you pick a photo or attach a file.
            </p>
          </Card>
        </Section>

        <Section id="what-leaves" number="02" title="What the app sends, and to whom" accent="bg-pink-300">
          <Card>
            <h3 className="font-black text-black dark:text-white">VTOP</h3>
            <p className="mt-2 text-sm font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">
              When you sign in or refresh, the app sends your VTOP credentials
              and page requests directly to{" "}
              <a
                href="https://vtop.vitap.ac.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline underline-offset-2 hover:text-blue-700 dark:hover:text-blue-300"
              >
                vtop.vitap.ac.in
              </a>
              . VTOP is operated by the university, not by this project. Its
              handling of your data is covered by the university&apos;s
              policies. OTPs are sent by VTOP to your registered university
              email, and the app never sees the email delivery itself.
            </p>
          </Card>
          <Card>
            <h3 className="font-black text-black dark:text-white">Firebase Analytics (Google)</h3>
            <p className="mt-2 text-sm font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">
              The app uses Firebase Analytics for anonymous usage data. Events
              cover screens opened, features used, and handled errors. Error
              text is scrubbed of URLs, email addresses, and long digit runs
              before it is sent. The only student attributes are joining year
              and branch, taken from the first five characters of your
              registration number; the unique digits are discarded on the
              device. The app sets no Firebase user ID, and sends no name,
              registration number, password, or academic record. Firebase uses
              an app instance identifier to group events from one install, but
              the app does not attach your identity to it.
            </p>
            <p className="mt-3 text-sm font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">
              Collection is controlled by the Usage Analytics switch in Account,
              Settings. Turning it off stops collection and resets the analytics
              data stored on the device. The opt-out itself is not logged.
            </p>
          </Card>
          <Card>
            <h3 className="font-black text-black dark:text-white">Weather</h3>
            <p className="mt-2 text-sm font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">
              The weather card requests a forecast from Open-Meteo using fixed
              coordinates for the VIT-AP campus. No location permission is
              requested, and no account or academic data is sent.
            </p>
          </Card>
          <Card>
            <h3 className="font-black text-black dark:text-white">Changelog and announcements</h3>
            <p className="mt-2 text-sm font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">
              The app reads its changelog and campus announcements from{" "}
              <a
                href="https://raw.githubusercontent.com/Udhay-Adithya/vitap_student_app/main"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline underline-offset-2 hover:text-blue-700 dark:hover:text-blue-300"
              >
                raw.githubusercontent.com
              </a>
              . These requests do not include your account data.
            </p>
          </Card>
          <Card>
            <h3 className="font-black text-black dark:text-white">For You feed</h3>
            <p className="mt-2 text-sm font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">
              The For You feed loads a list of curated student tools, events, and
              resources from a small Cloudflare-hosted API. The request does not
              include your VTOP credentials or academic data. If you submit an
              item, the form sends what you type: title, author name, author
              email, image URL, type, description, link, note, and any
              requirement you select. Submissions are reviewed before they
              appear.
            </p>
          </Card>
          <Card>
            <h3 className="font-black text-black dark:text-white">CGPA calculator</h3>
            <p className="mt-2 text-sm font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">
              The optional CGPA calculator opens an external site in your
              browser. The app puts your grade history, compressed and encoded,
              into the link. The calculator site receives that data when the
              link opens. The app does not send it to a VITAP Student server.
              The calculator is a separate service with its own privacy
              practices, so use it only if you are comfortable with that.
            </p>
          </Card>
          <Card>
            <h3 className="font-black text-black dark:text-white">App stores and links</h3>
            <p className="mt-2 text-sm font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">
              Google Play and the App Store process downloads, updates, and their
              own diagnostics under their policies. Links to other sites open in
              your browser and are covered by those sites&apos; policies. The
              developer does not sell personal data.
            </p>
          </Card>
        </Section>

        <Section id="notifications" number="03" title="Notifications and reminders" accent="bg-green-300">
          <p className="text-sm font-medium leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            Class and exam reminders are scheduled locally with your device&apos;s
            notification system. They are built from data already on your phone.
            No push notification server is used, and reminder content is not sent
            to the developer. Download notifications are local too. You can turn
            reminders off in the app&apos;s settings or in system settings.
          </p>
        </Section>

        <Section id="choices" number="04" title="Your choices" accent="bg-orange-300">
          <ul className="space-y-3">
            {[
              "Turn Usage Analytics off in Account, Settings. The app then stops sending analytics and resets the analytics data on the device.",
              "Log out to delete the academic data stored on your phone, remove your saved credentials from secure storage, cancel scheduled notifications, and clear the analytics identity.",
              "Uninstall the app to remove its local database. On iOS, the system may keep Keychain items after uninstall; the app cannot use them without a matching saved session.",
            ].map((item) => (
              <li
                key={item}
                className="flex gap-3 text-sm font-medium leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-black bg-orange-200 text-xs font-black text-black">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="retention" number="05" title="How long data is kept" accent="bg-purple-300">
          <p className="text-sm font-medium leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            Local data stays on your phone until you log out, clear the app&apos;s
            data, or uninstall it. Analytics data is retained in Firebase under
            the retention period configured for the project. The app does not
            keep a separate copy.
          </p>
        </Section>

        <Section id="children" number="06" title="Children" accent="bg-blue-300">
          <p className="text-sm font-medium leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            The app is made for university students and is not directed to
            children under 13. It does not knowingly collect personal information
            from children. If you believe a child has used the app, contact the
            developer through GitHub issues so the concern can be handled.
          </p>
        </Section>

        <Section id="changes" number="07" title="Changes to this policy" accent="bg-yellow-300">
          <p className="text-sm font-medium leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            This policy may change when the app changes. The effective date at
            the top will be updated and the new version posted on this page.
            Material changes will also be noted in the app&apos;s changelog.
            Continuing to use the app after a change means you accept the
            updated policy.
          </p>
        </Section>

        <Section id="contact" number="08" title="Contact" accent="bg-green-300">
          <Card>
            <p className="text-sm font-medium leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
              Questions, corrections, or privacy concerns can be raised in the
              public issue tracker. Do not include your VTOP password, an OTP,
              your full registration number, or screenshots with personal data in
              a public issue.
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
              <a
                href={GITHUB_REPO}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-sm"
              >
                View the source
              </a>
              <Link href="/terms" className="btn-secondary text-sm">
                Terms of use
              </Link>
            </div>
          </Card>
        </Section>
      </div>
    </main>
  )
}
