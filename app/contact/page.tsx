import { pageMeta, SearchData } from "@/lib/seo"
import dynamic from "next/dynamic"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const ContactSection = dynamic(
  () => import("@/components/contact-section").then((mod) => ({ default: mod.ContactSection })),
  {
    loading: () => <div className="min-h-[800px] animate-pulse bg-muted" />,
  },
)

const FAQSection = dynamic(
  () => import("@/components/faq-section").then((mod) => ({ default: mod.FAQSection })),
  {
    loading: () => <div className="min-h-[600px] animate-pulse bg-muted" />,
  },
)

export const metadata = pageMeta("/contact",
  "Contact Strata.sg | Request a Renovation Quote",
  "Send your floor plan or book an appointment with Strata.sg in Singapore. Call or WhatsApp +65 8188 8935 to discuss a home or commercial renovation.",
)

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <SearchData path="/contact" name="Contact Strata.sg" />
      <Header />
      <div className="pt-16">
        <ContactSection />
        <FAQSection />
      </div>
      <Footer />
    </main>
  )
}
