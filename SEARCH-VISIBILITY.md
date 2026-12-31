# Strata.sg search visibility

## Operating the site

The six guides live in `lib/services.ts`. Use real work listed in `lib/projects-data.ts` for dated examples, verify timelines and photo permissions before release and keep a new project’s slug stable. Include job scope, constraints and observed outcomes. Do not turn a single past duration into a delivery promise. The navigation, guide index, project routes and sitemap are generated at build time. Register any additional standalone pages in `app/sitemap.ts`. Keep campaign and confirmation pages out of the sitemap.

The public address is 60 Paya Lebar Road, Singapore 409051. Update the shared `lib/seo.tsx`, visible contact details and audit expectation together if the business moves. Keep the Google Business Profile, social profiles and public directories consistent. Historical customer comments may describe an older office. Verify the 500+ claims, registration details and review dates against company records before reusing them in new copy.

## Launch and monitoring

1. Review the preview with /articles, /services/office-renovation, /services/commercial-renovation and the CityLink project. Check the WhatsApp draft and telephone number without sending anything. After approval and deployment, run the Strata search visibility workflow from main.
2. In verified Search Console and Bing Webmaster Tools accounts, submit https://www.strata.sg/sitemap.xml once. Inspect the two commercial URLs after deployment. Check for crawler challenges at the hosting layer with verified bot logs. A robots allow rule does not establish that a crawler actually reached a page.
3. The GitHub workflow tests pull requests with a production build. After merging it checks the live site daily at about 06:17 Singapore time. A failed check is visible in Actions. Live checks use a normal audit agent, parse crawl directives, and follow the sitemap. They do not impersonate AI services. The active ChatGPT task on Monday mornings separately checks unbranded web retrieval and drafts a page improvement for review.
4. Open the lead email’s entry source field. Missing referrers are unknown. New full-page loads can lose the first source, tags are self-reported, and browser restrictions reduce coverage. The data layer emits strata_entry, strata_whatsapp_click and strata_phone_click for an existing tag manager to consume. These events require an analytics destination to report centrally. They are clicks, not booked jobs. No new analytics account, advertising budget or data service is enabled here.
5. Each Monday compare qualified enquiries by source, Singapore organic clicks and citation counts separately. Review two consecutive 28-day periods. Improve a page that gets impressions without qualified enquiries, then annotate the change date. Do not auto-publish drafts or insert unverified reviews, location pages or invented pricing.

## Optional measurement

**Web-enabled AI APIs** are off by default. Requests are billable. To opt in, set the GitHub Actions variable ENABLE_AI_CHECKS to true and one or both repository secrets STRATA_OPENAI_KEY and STRATA_ANTHROPIC_KEY using project-specific budgets. Override models with STRATA_OPENAI_MODEL or STRATA_ANTHROPIC_MODEL if needed. The default branch runs four unbranded prompts per configured provider on Sunday UTC evening (normally Monday Singapore) or on manual dispatch. Multiple searches per request can incur additional charges. Disable the variable to stop. No secrets are passed to pull requests.

Open the ai-sample artifact and verify each response and URL. Compare like-for-like models and prompts. Count exact Strata.sg name mentions and citations of strata.sg or www.strata.sg independently. A source link alone is not a recommendation. Mark missing, incomplete and error samples unavailable. API responses differ from consumer ChatGPT and Claude. For consumer comparisons, repeat the same prompts in clean chats with web search enabled and record date, model, location and links. No ranking or citation is guaranteed.

**Search Console** is off unless configured in a private repository. Enable Search Console API in Google Cloud and grant a dedicated service account restricted property access. Configure Workload Identity Federation restricted to this repository and main branch, allowing the identity to impersonate that account. Set Actions variables GSC_PROVIDER to the full provider resource, GSC_ACCOUNT to the service account email and optionally GSC_PROPERTY to the verified URL prefix if sc-domain:strata.sg is unavailable. The search-console artifact compares 28 days with the prior 28, ending four days ago, for Singapore web searches. The opportunities list filters up to 1,000 returned page/query rows to non-brand queries with at least 20 impressions and mean position 4–20. These are editorial thresholds. Some queries are omitted by Google. Keep reports private.

## Local checks

Use Node 22.18+ and pnpm 10 with Python 3.11+. Run from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm exec tsc --noEmit
python3 -m unittest discover -s scripts
node --experimental-strip-types scripts/referral.test.mjs
python3 scripts/search_audit.py
# After deployment
python3 scripts/search_audit.py --live
```

Roll back by reverting this change as a unit so the static sitemap and Next sitemap route never coexist. Pause the separate ChatGPT task in Scheduled tasks if no longer needed.

References: [OpenAI crawlers](https://developers.openai.com/api/docs/bots), [Anthropic crawlers](https://support.claude.com/en/articles/8896518), [Google guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [Search Analytics](https://developers.google.com/webmaster-tools/v1/searchanalytics/query).
