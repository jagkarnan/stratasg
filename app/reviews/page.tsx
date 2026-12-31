import { pageMeta, SearchData } from "@/lib/seo"
import { Header } from "@/components/header"
import { GoogleReviewsSection } from "@/components/google-reviews-section"
import { Footer } from "@/components/footer"

export const metadata = pageMeta("/reviews",
  "Renovation Reviews | Strata.sg Singapore",
  "Read customer feedback on Strata.sg home and office renovations in Singapore and visit our Google reviews.",
)

export default function ReviewsPage() {
  return (
    <main className="min-h-screen">
      <SearchData path="/reviews" name="Renovation Reviews" />
      <Header />
      <div className="pt-16">
        <GoogleReviewsSection standalone />
      </div>
      <Footer />
    </main>
  )
}
