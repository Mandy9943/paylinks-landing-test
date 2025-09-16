import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { LogoMarquee } from "@/components/logo-marquee"
import { Pricing } from "@/components/pricing"
import { AppverseFooter } from "@/components/appverse-footer"
import Script from "next/script"

// ✅ Force static generation for low TTFB
export const dynamic = "force-static"

export default function Page() {
  const pricingStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPageElement",
    "@id": "https://paylinks.ro/#pricing",
    name: "PayLinks Pricing",
    description: "PayLinks pricing - 5% per successful transaction with no setup fees or monthly subscriptions",
    url: "https://paylinks.ro/#pricing",
    mainEntity: {
      "@type": "PriceSpecification",
      name: "PayLinks Payment Processing",
      description: "Online payment processing service for Romanian entrepreneurs",
      offers: [
        {
          "@type": "Offer",
          name: "PayLinks Plan",
          price: "5",
          priceCurrency: "PERCENT",
          description: "5% per successful transaction with no hidden fees",
        },
      ],
    },
  }

  const pageStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://paylinks.ro/",
    name: "PayLinks.ro | Acceptă Plăți Online, Fără Complicații",
    description:
      "PayLinks este cea mai simplă metodă de a accepta plăți cu cardul, Apple Pay sau Google Pay special creată pentru antreprenorii români.",
    url: "https://paylinks.ro/",
    mainEntity: {
      "@type": "Organization",
      name: "PayLinks",
      url: "https://paylinks.ro",
      sameAs: ["https://twitter.com/paylinksro", "https://instagram.com/paylinksro", "https://facebook.com/paylinksro"],
    },
    hasPart: [
      {
        "@type": "WebPageElement",
        "@id": "https://paylinks.ro/#pricing",
        name: "Pricing Section",
        url: "https://paylinks.ro/#pricing",
      },
    ],
  }

  return (
    <>
      <main className="min-h-[100dvh] text-white">
        <SiteHeader />
        <Hero />
        <Features />
        <LogoMarquee />
        <Pricing />
        <AppverseFooter />
      </main>

      {/* JSON-LD structured data */}
      <Script
        id="pricing-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pricingStructuredData),
        }}
      />

      <Script
        id="page-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageStructuredData),
        }}
      />
    </>
  )
}
