import type { Metadata } from "next"

export const origin = "https://www.strata.sg"
const provider = { "@id": origin + "/#business" }
const business = {
  ...provider, "@type": "GeneralContractor", name: "Strata.sg", legalName: "Strata.sg Pte Ltd",
  url: origin + "/", logo: origin + "/images/strata-logo.png", telephone: "+6581888935",
  email: "hello@strata.sg", areaServed: "Singapore",
  address: {
    "@type": "PostalAddress", streetAddress: "60 Paya Lebar Road",
    addressLocality: "Singapore", postalCode: "409051", addressCountry: "SG",
  },
  sameAs: ["https://www.facebook.com/sgstrata", "https://www.instagram.com/strata.sg/"],
}

export function pageMeta(path: string, title: string, description: string, image = "/images/hero-interior.jpg"): Metadata {
  const url = origin + path
  return {
    title, description, alternates: { canonical: url },
    openGraph: { type: "website", title, description, url, siteName: "Strata.sg", locale: "en_SG", images: [origin + image] },
    twitter: { card: "summary_large_image", title, description, images: [origin + image] },
  }
}

type Props = { path: string, name: string, service?: boolean, image?: string }
export function SearchData({ path, name, service, image }: Props) {
  const url = origin + path
  const kind = path === "/contact" ? "ContactPage" : path === "/about" ? "AboutPage" :
    ["/projects", "/articles"].includes(path) ? "CollectionPage" : "WebPage"
  const website = { "@type": "WebSite", "@id": origin + "/#site", name: "Strata.sg", url: origin + "/", publisher: provider }
  const page = {
    "@type": kind, "@id": url + "#page", url, name, inLanguage: "en-SG",
    isPartOf: { "@id": website["@id"] }, publisher: provider,
    ...(image && { image: origin + image }),
    ...(service && { mainEntity: { "@type": "Service", "@id": url + "#service", name, url, provider, areaServed: "Singapore" } }),
  }
  const graph = { "@context": "https://schema.org", "@graph": [business, website, page] }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />
}
