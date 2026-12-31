import { pageMeta, SearchData } from "@/lib/seo"
import dynamic from "next/dynamic"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const ProjectsSection = dynamic(
  () => import("@/components/projects-section").then((mod) => ({ default: mod.ProjectsSection })),
  {
    loading: () => <div className="min-h-[800px] animate-pulse bg-muted" />,
  },
)

export const metadata = pageMeta("/projects",
  "Singapore Renovation Projects | Strata.sg",
  "Explore Strata.sg projects in Singapore, from four-room HDB flats and condos to a CityLink shop and Novena restaurant. See photographs and project durations.",
)

export default function ProjectsPage() {
  return (
    <main className="min-h-screen">
      <SearchData path="/projects" name="Singapore Renovation Projects" />
      <Header />
      <div className="pt-16">
        <ProjectsSection />
      </div>
      <Footer />
    </main>
  )
}
