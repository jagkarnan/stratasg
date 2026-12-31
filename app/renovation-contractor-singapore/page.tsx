import { pageMeta, SearchData } from "@/lib/seo"
import dynamic from "next/dynamic"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import RenovationHero from "@/components/renovation-hero"

const RenovationContent = dynamic(() => import("@/components/renovation-content"), {
  loading: () => <div className="min-h-[1000px] animate-pulse bg-muted" />,
})

const RenovationForm = dynamic(() => import("@/components/renovation-form"), {
  loading: () => <div className="min-h-[600px] animate-pulse bg-muted" />,
})

export const metadata = pageMeta("/renovation-contractor-singapore",
  "Renovation Contractor Singapore | Services and Process | Strata.sg",
  "Compare renovation services, view commercial and residential projects and see how Strata.sg plans work from the initial brief to handover in Singapore.",
)

export default function RenovationContractorPage() {
  return (
    <main className="min-h-screen">
      <SearchData path="/renovation-contractor-singapore" name="Renovation Contractor Singapore" service />
      <Header />
      <RenovationHero />
      <RenovationContent />
      {/* <RenovationForm /> */}
      <Footer />
    </main>
  )
}
