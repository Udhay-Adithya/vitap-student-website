import type { Metadata } from "next"
import Navigation from "@/components/navigation"
import TermsPage from "@/components/terms-page"
import Footer from "@/components/footer"
import {
  AUTHOR,
  OG_IMAGE,
  SITE_NAME,
  TWITTER_IMAGE,
} from "@/lib/site"

const title = "Terms of Use"
const description =
  "The terms for using VITAP Student, an independent app for VIT-AP students, including acceptable use, the GPL-3.0 license, and warranty limits."

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    type: "article",
    url: "/terms",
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

export default function Terms() {
  return (
    <div className="min-h-screen bg-[#fffef0] dark:bg-zinc-950">
      <Navigation />
      <TermsPage />
      <Footer />
    </div>
  )
}
