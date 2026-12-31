import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { projects } from "@/lib/projects-data"
import { services } from "@/lib/services"
import { pageMeta, SearchData } from "@/lib/seo"

type Props = { params: { slug: string } }
export const dynamicParams = false
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }))
}
function findService(slug: string) {
  const service = services.find(item => item.slug === slug)
  if (!service) notFound()
  return service
}
export function generateMetadata({ params }: Props) {
  const s = findService(params.slug)
  const image = projects.find(p => p.slug === s.work[0])?.mainImage
  return pageMeta("/services/" + s.slug, s.title + " | Strata.sg", s.summary, image)
}

export default function ServicePage({ params }: Props) {
  const s = findService(params.slug)
  const work = projects.filter(p => s.work.includes(p.slug))
  const related = findService(s.related)
  const message = encodeURIComponent("Hi Strata.sg, I’d like a quote for " + s.label.toLowerCase() + ". Can I share my floor plan?")
  return (
    <>
      <Header />
      <main className="bg-[#fbfaf7] text-[#10263d]">
        <SearchData path={"/services/" + s.slug} name={s.title} service />
        <div className="mx-auto max-w-6xl px-6 py-12 md:py-20">
          <Link className="text-sm underline underline-offset-4" href="/articles">Renovation guides</Link>
          <h1 className="mt-6 max-w-4xl font-serif text-5xl tracking-tight text-balance md:text-7xl">{s.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8">{s.summary}</p>
          <a href={"https://wa.me/6581888935?text=" + message} className="mt-7 inline-block rounded-md bg-[#10263d] px-6 py-4 font-medium text-white">Discuss your quote on WhatsApp ↗</a>
          <section className="mt-14 grid gap-6 border-t border-[#10263d]/20 pt-10 md:grid-cols-5 md:gap-16">
            <h2 className="font-serif text-4xl md:col-span-2">{s.question}</h2>
            <div className="md:col-span-3">
              <p className="text-lg leading-8">{s.answer}</p>
              <dl className="mt-8">{s.lines.map(([term, detail]) => (
                <div key={term} className="border-t border-[#10263d]/20 py-5">
                  <dt className="font-semibold">{term}</dt>
                  <dd className="mt-2 leading-7">{detail}</dd>
                </div>
              ))}</dl>
            </div>
          </section>
          {work.length > 0 && <section className="my-12">
            <h2 className="mb-6 font-serif text-4xl">Completed projects</h2>
            <div className="grid gap-8 md:grid-cols-2">{work.map(p => (
              <Link key={p.slug} href={"/projects/" + p.slug} className="group">
                <Image alt={p.title} src={p.mainImage} width={720} height={480} className="aspect-[3/2] w-full rounded-md object-cover" />
                <h3 className="mt-4 text-xl font-medium group-hover:underline">{p.title} ↗</h3>
                <p className="mt-1">{p.duration} · {p.gallery.length} photos</p>
              </Link>
            ))}</div>
          </section>}
          <section className="mt-8 border-t border-[#10263d]/20 pt-9">
            <h2 className="font-serif text-3xl">Before requesting a quote</h2>
            <p className="my-5 max-w-2xl leading-7">{s.extra}</p>
            <div className="flex flex-wrap gap-6 underline underline-offset-4">
              <Link href="/contact">Contact Strata.sg</Link>
              <Link href={"/services/" + related.slug}>{related.label}</Link>
              {s.slug === "condo-renovation" && <Link href="/condo-renovation-east-singapore">East Singapore condo planner</Link>}
              <Link href="/projects">All projects</Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
