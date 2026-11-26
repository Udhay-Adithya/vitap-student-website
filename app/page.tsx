import type { Metadata } from "next"
import Navigation from "@/components/navigation"
import HomePage from "@/components/home-page"
import Footer from "@/components/footer"
import { JsonLd } from "@/components/json-ld"
import { FAQS } from "@/lib/faqs"
import {
  AUTHOR,
  OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_TITLE,
  SITE_URL,
  TWITTER_IMAGE,
} from "@/lib/site"

export const metadata: Metadata = {
  title: {
    absolute: SITE_TITLE,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    creator: AUTHOR.twitter,
    images: [TWITTER_IMAGE],
  },
}

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE_URL}/#faq`,
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <JsonLd data={faqJsonLd} />
      <Navigation />
      <HomePage />
      <Footer />
    </div>
  )
}
