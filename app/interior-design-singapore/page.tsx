import { pageMeta, SearchData } from "@/lib/seo"
import dynamic from "next/dynamic"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { InteriorDesignHero } from "@/components/interior-design-hero"

const InteriorDesignContent = dynamic(
  () => import("@/components/interior-design-content").then((mod) => ({ default: mod.InteriorDesignContent })),
  { loading: () => <div className="min-h-[1000px] animate-pulse bg-muted" /> }
)

const InteriorDesignForm = dynamic(
  () => import("@/components/interior-design-form").then((mod) => ({ default: mod.InteriorDesignForm })),
  { loading: () => <div className="min-h-[600px] animate-pulse bg-muted" /> }
)

export const metadata = pageMeta("/interior-design-singapore",
  "Interior Design Singapore | Strata.sg",
  "Explore interior design, space planning and custom carpentry for HDB flats, condos, offices and commercial interiors in Singapore.",
)

export default function InteriorDesignPage() {
  return (
    <main className="min-h-screen">
      <SearchData path="/interior-design-singapore" name="Interior Design Singapore" service />
      <Header />
      <InteriorDesignHero />
      <InteriorDesignContent />
      {/* <InteriorDesignForm /> */}
      <Footer />
    </main>
  )
}
