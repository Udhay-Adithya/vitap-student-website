import type { Metadata } from "next"
import Navigation from "@/components/navigation"
import PrivacyPage from "@/components/privacy-page"
import Footer from "@/components/footer"
import {
  AUTHOR,
  OG_IMAGE,
  SITE_NAME,
  TWITTER_IMAGE,
} from "@/lib/site"

const title = "Privacy Policy"
const description =
  "How VITAP Student handles VTOP credentials, academic data, Firebase Analytics, weather, the For You feed, and the CGPA calculator."

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    type: "article",
    url: "/privacy",
    title: `${title} | ${SITE_NAME}`,
    description,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${SITE_NAME}`,
    description,
    creator: AUTHOR.twitter,
    images: [TWITTER_IMAGE],
  },
}

export default function Privacy() {
  return (
    <div className="min-h-screen bg-[#fffef0] dark:bg-zinc-950">
      <Navigation />
      <PrivacyPage />
      <Footer />
    </div>
  )
}
