import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { services } from "@/lib/services"
import { pageMeta, SearchData } from "@/lib/seo"

export const metadata = pageMeta("/articles", "Singapore renovation guides | Strata.sg",
  "Prepare a renovation brief with our room-by-room checklists for homes, offices, shops and restaurants. Explore examples from completed Singapore projects.")

export default function ArticlesPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-6 py-16 text-[#10263d]">
        <SearchData path="/articles" name="Singapore renovation guides" />
        <h1 className="mb-6 font-serif text-5xl">Singapore renovation guides</h1>
        <p className="mb-10 text-lg">Choose your project to see what to include in a quotation request.</p>
        {services.map(s => (
          <Link key={s.slug} href={"/services/" + s.slug} className="block border-t py-7 hover:underline">
            <h2 className="mb-2 text-xl font-semibold">{s.label} ↗</h2>
            <p>{s.question}</p>
          </Link>
        ))}
      </main>
      <Footer />
    </>
  )
}
