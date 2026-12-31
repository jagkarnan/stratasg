import type { MetadataRoute } from "next"
import { projects } from "@/lib/projects-data"
import { services } from "@/lib/services"
import { origin } from "@/lib/seo"

export default function sitemap(): MetadataRoute.Sitemap {
  // No synthetic lastmod values. Enquiry funnel pages stay out.
  return [
    "/", "/articles", "/about", "/contact", "/projects", "/reviews", "/privacy", "/terms",
    "/renovation-contractor-singapore", "/interior-design-singapore", "/condo-renovation-east-singapore",
    ...projects.map(p => "/projects/" + p.slug),
    ...services.map(s => "/services/" + s.slug),
  ].map(path => ({ url: origin + path }))
}
