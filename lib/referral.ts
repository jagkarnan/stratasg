// Store only the category of the entry source for the life of this document.
// Next navigation retains the module. No cookies, user IDs, query strings or referrer URLs stored.
const hosts: Record<string, string> = {
  "chatgpt.com": "ChatGPT", "chat.openai.com": "ChatGPT", "claude.ai": "Claude",
  "perplexity.ai": "Perplexity", "gemini.google.com": "Gemini", "copilot.microsoft.com": "Copilot",
  "google.com": "Google", "google.com.sg": "Google", "bing.com": "Bing",
  "facebook.com": "Facebook", "instagram.com": "Instagram",
}
export function classify(entry: string, referrer: string) {
  const params = new URL(entry).searchParams
  if (params.get("fbclid")) return "Facebook"
  if (params.get("gclid")) return "Google Ads"
  const tag = params.get("utm_source")?.toLowerCase()
  if (tag) {
    const source = Object.entries(hosts).find(([host, name]) => host === tag || name.toLowerCase() === tag)
    return source?.[1] || "Other campaign"
  }
  if (!referrer) return "Unknown"
  try {
    const host = new URL(referrer).hostname
    return Object.entries(hosts).find(([domain]) => host === domain || host.endsWith("." + domain))?.[1] || "Other"
  } catch { return "Unknown" }
}
export const referral = typeof document === "undefined" ? "Unknown" : classify(location.href, document.referrer)
