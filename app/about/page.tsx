import { pageMeta, SearchData } from "@/lib/seo"
import dynamic from "next/dynamic"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const AboutSection = dynamic(
  () => import("@/components/about-section").then((mod) => ({ default: mod.AboutSection })),
  {
    loading: () => <div className="min-h-[500px] animate-pulse bg-muted" />,
  },
)

const TeamSection = dynamic(() => import("@/components/team-section").then((mod) => ({ default: mod.TeamSection })), {
  loading: () => <div className="min-h-[600px] animate-pulse bg-muted" />,
})

export const metadata = pageMeta("/about",
  "About Strata.sg | Singapore Renovation Team",
  "Meet the Strata.sg team behind our residential, office and retail renovation projects in Singapore.",
)

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <SearchData path="/about" name="About Strata.sg" />
      <Header />
      <div className="pt-16">
        <AboutSection />
        <TeamSection />
      </div>
      <Footer />
    </main>
  )
}
