import type { Metadata } from "next"
import Navigation from "@/components/navigation"
import FeaturesPage from "@/components/features-page"
import Footer from "@/components/footer"
import {
  AUTHOR,
  OG_IMAGE,
  SITE_NAME,
  TWITTER_IMAGE,
} from "@/lib/site"

const title = "Features"
const description =
  "Attendance, timetable, marks, grades, outings, digital assignments, academic calendar, weather, and For You, all built on your own VTOP account."

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/features",
  },
  openGraph: {
    type: "article",
    url: "/features",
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

export default function Features() {
  return (
    <div className="min-h-screen bg-[#fffef0] dark:bg-zinc-950">
      <Navigation />
      <FeaturesPage />
      <Footer />
    </div>
  )
}
