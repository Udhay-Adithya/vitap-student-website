export type Faq = {
  question: string
  answer: string
}

export const FAQS: Faq[] = [
  {
    question: "Is this an official VIT-AP app?",
    answer:
      "No. VITAP Student is built and maintained independently by Udhay Adithya J, a student. It is not affiliated with, endorsed by, or operated by VIT-AP University or the VTOP team. It reads your data from VTOP with your own login, the same way you would by visiting the portal.",
  },
  {
    question: "Is my VTOP password safe?",
    answer:
      "Your VTOP username and password are stored only on your phone, in the iOS Keychain or Android Keystore-backed secure storage. They are used to sign in to VTOP from your device. The app does not send them to a developer server, and the source code is public so you can check how they are handled. Use your device lock, and log out before handing your phone to someone else.",
  },
  {
    question: "Does it cost anything?",
    answer:
      "No. The app is free to download and use on both stores. There are no ads, subscriptions, or in-app purchases. Donations are optional, support the developer, and unlock nothing.",
  },
  {
    question: "Which platforms are supported?",
    answer:
      "VITAP Student is available for Android through Google Play and for iPhone through the App Store. Both versions are built from the same Flutter codebase, with small platform differences such as how downloaded files are saved.",
  },
  {
    question: "Is it open source?",
    answer:
      "Yes. The source code is on GitHub under the GNU GPL v3.0 only, with additional terms under section 7 for attribution and naming. You can read the code, report an issue, or build it yourself.",
  },
  {
    question: "Why does VTOP ask for an OTP?",
    answer:
      "VIT-AP enabled two-step verification on VTOP itself, so any sign-in, including the website, has to pass it. The app cannot skip the check. VTOP sends the OTP to your registered university email, and the app asks for it when it needs a fresh VTOP session. Once verified, the app continues with what it was fetching until VTOP expires the session.",
  },
  {
    question: "What data does the app collect?",
    answer:
      "Academic data stays on your phone. The app uses Firebase Analytics for anonymous usage events, screen views, and error reports scrubbed of URLs, emails, and long digit runs. It records only your joining year and branch, taken from the first five characters of your registration number, with the unique digits discarded on device. There is no user ID, name, registration number, password, or academic record in analytics. You can turn it off in Account, Settings, Usage Analytics.",
  },
  {
    question: "What happens when I log out?",
    answer:
      "Logging out deletes the academic data stored on your phone, removes your saved credentials from secure storage, cancels scheduled notifications, and clears the analytics identity. Uninstalling the app removes its local data as well.",
  },
]
