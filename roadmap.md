# Roadmap

- [x] Optional email results: Board summary form, explicit consent and recipient verification through Resend from sheena@sharc.ai. Verification codes expire after 10 minutes and bind the reviewed summary. Resend accepted approved verification and sample-results test emails; desktop and phone checks pass. Policy v1.8 records the opt-in exception. Ready to publish; inbox receipt remains unconfirmed.

- [x] Public counter canceled at Sheena’s request. Remove the dated homepage count; no Lovable Cloud activation. Google Analytics stays connected.

- [x] Usage snapshot refreshed to December 9 to 16, 2026: 0 recorded successful-action visits, excluding the 2 entry-only visits; labeled as a dated snapshot.

- [x] Google Analytics: linked connection, worldwide consent controls, policy v1.7, withdrawal and phone checks; 208 tests pass.
- [ ] Google Analytics live collection: waits on publishing approval and a consented live visit. Owner should keep enhanced history page changes on and disable form interactions and site search in the Google data stream.

- [x] Search address alignment: canonical, shared-link, sitemap and crawler addresses use https://www.calc.sharc.ai, published December 16, 2026; the address is verified in Google Search Console and its sitemap is submitted.
- [x] Privacy policy: the policy's applicable address now reads www.calc.sharc.ai.
- [x] Shared-link card refresh: the card now reads "Sharc SaaS Metrics Dashboard" with a new share image, matching the app header; 204 tests pass, preview build OK, local preview HTML and image verified.

- [x] Public usage count: homepage shows 2 recorded calculator-use visits for Dec 2 to Dec 9, 2026 from existing analytics, manually refreshed with exact query dates; no backend or new tracking, phone and desktop display and analysis link verified.

- [x] Data, Privacy & Use: exposed policy before data entry, added benchmark methodology and terms at /privacy; 202 tests pass, preview build OK, 320px to 1440px navigation and preserved entries/CSV repairs verified.

- [x] BS-015: Rebuilt Glossary with shared formulas, data-driven tags and sources, generated thresholds, mobile cards, metric links, and T12M gross margin tooltip (201 tests pass; 375px, 768px and 1280px verified)
- [ ] Additional benchmark sources: waits on High Alpha and KeyBanc reports and written republication permissions before adding figures

- [x] Homepage metadata: refresh the stale title and description to match the new landing copy, with a test pinning both (189 tests pass; preview HTML verified)

- [x] Landing page: rewrite the contents around the leak-focused headline, why it matters, how it works, what you'll see, and one "Run my analysis" call to action, with the input list confirmed against the actual fields (186 tests pass; desktop and phone verified)

- [x] Dashboard sizing: tidy shared header controls, tile widths, chart fit, and tablet navigation without changing calculations (186 tests pass; all eight dashboards verified at 320px, 375px, 768px, 1125px and 1440px)

- [x] BS-014: Replace the dated prompt log with the supplied six-stage teaching method at /how-it-was-built, redirect the old address with HTTP 301, and update navigation and sitemap (186 tests pass; 375px, 768px and 1280px verified in both themes; ready to publish)

- [x] Clean up the in-app build story prompts for length and clarity, remove private details, and label combined or edited requests accurately

- [x] Publish the build story: a public /how-i-built-it page listing the 20 milestone prompts with what each produced, linked from the footer and About (186 tests pass; preview verified)

- [x] CSV repair: explain rejected imports using local validation rules and allow cell editing before importing, without AI or data uploads (desktop and phone flow verified; all 181 tests pass)

- [ ] BS-009: Add off-app Sharc booking and info links, UTM attribution, contextual prompts, analytics, policy and decision log (booking and info URLs supplied and verified live; button says 15 minutes to match the booking page; Sheena responds within one business day and stays the responder if she takes a full-time role)
- [x] Landing page: state that GitHub access is for transparency and that using the contents requires approval
- [x] Show the selected or uploaded company name on every calculator screen, including Overview
- [x] License: MIT replaced by source-available, all rights reserved, reuse by written approval (decision 18)
- [x] BS-007: CSV import hardening, fixtures, decisions 18 to 20, FTE wording, blur analytics, privacy wording, lint and audit

- [x] BS-006: Amend decisions, remove the benchmark-derived test band, document ARR chaining, add the warning tooltip, and correct cash-flow-positive and partial-period labels with regression tests
- [x] BS-006: Add supplied Stillwater and Copperline CSV fixtures and verify all ticket results; review expected-results.md and re-import the supplied Larkspur baseline (121 tests pass; desktop and mobile uploads verified)

- [x] Rename the calculator throughout the app and exports, refresh the share thumbnail, and retain the cute shark icon and existing addresses

- [x] Benchmark history: permission granted, no repository action needed
- [x] BS-005: Correct branding, canonical/share URLs, disclaimer, repository link and shared efficiency thresholds; update tests and documentation
- [ ] BS-005: Verify LinkedIn Post Inspector and Slack share previews (waits on publishing and external preview refresh)
- [x] BS-005: Verify both secondary-domain and default-hosting redirects return 301 to the final primary domain

- [x] SEO: Add a router-derived public sitemap, reference it in crawler rules, and align page search URLs with the custom domain
- [x] Simplify homepage to the introduction only, with unframed layout and quieter spacing
- [x] Landing page at /, calculator moved to /overview, new About page at /about
- [x] Benchmarkit permission granted; bands restored and shown by default (decision 21)
- [ ] Confirm the <$5M ARR-per-employee p25 with Benchmarkit (waits on Sheena)
- [x] Replace docs/glossary.md with the BS-015 reference generated from shared definitions and glossary content
- [x] Apply uploaded brand artwork across site and favicon, with a 1200x630 shared-link thumbnail and absolute page metadata
- [x] Native cookie-free analytics for visits, calculator entry, input and settings actions, and summary outputs
- [x] Swap GITHUB_URL in src/lib/links.ts for the repository URL
- [x] Top three rule-based efficiency opportunities in a panel beside the Overview tiles
- [x] Upload validity checks: total/subtotal rows, supplied totals vs calculated, gaps, negatives, customer bridge
- [x] Warning summary at the top of Reconciliation checks
- [x] Add the supplied Sharc live-data line beside CSV import on Inputs
- [x] BS-003: Verify exact positioning hero, first-visit collapse, upgrade blocks, summary exports, and shared footer
- [x] BS-003: Verify README live-data section, decision 14, CHANGELOG entry, and updated Board Summary fixture
- [ ] Confirm sharc.ai publicly describes live accounting/CRM connections and team setup before launch (waits on the Sharc website content)

- [x] BS-008 code items: self-hosted Inter, GPC check, sidebar removed, error-report test, security headers, SECURITY.md, /privacy page, decisions 22 to 24
- [x] BS-008: Final policy v1.1 published at /privacy from src/content/privacy-policy.md; SECURITY.md matches its reporting section
- [x] BS-012: Complete policy v1.5 with the December 3, 2026 effective date, retention wording, SCCs and UK Addendum, no bracketed placeholders, and EU representative decision 27
- [ ] BS-012: Confirm the 90-day hosting log retention in Lovable's Trust Center by December 17, 2026 and update the policy if it differs (owner action)
- [x] BS-008: GitHub secret scanning and push protection enabled (confirmed by Sheena on December 3, 2026)
- [ ] BS-008: Dependabot; security@sharc.ai alias test; attorney review and EU representative question (owner actions)
- [ ] BS-008: Switch the content security policy from report-only to enforced once the live site shows no violations
- [x] Personal project switch: operator, copy, booking calls to action, domain, policy 1.3
- [x] BS-013: Sharc AI, Inc. as operator (policy 1.6), benchmark wording and tags, under-$5M p25 empty, cookie and usage wording, lint, internal renames
- [x] BS-013 item 2: the old babysharc names were replaced by calc.sharc.ai, www.calc.sharc.ai and saascalc.sheenaweinberg.com, all connected and 301 to www.saascalc.sheenaweinberg.com; the crawler rules now name the sitemap at the primary address (decision 30)
- [ ] BS-013 item 2 (owner): update the GitHub repository website field
- [x] US-only statement: policy v1.4 and the site footer say the tool is intended for users in the United States; EU privacy sections kept (decision 26)
