# Market research round 4: local businesses (2026-12-10)

Question from the founder: what do the big technical SEO and GEO companies do, and how does noticr build a business by bringing that to small local businesses.

Builds on rounds 1-3 and the pricing research; it does not repeat their competitor and tracker tables. "Evidence" means a page was opened and read. "Inference" is our own reading. Nearly every source is a vendor with something to sell. Prices and hours in section 5 are proposals, not tested.

## 1. The short answer

1. **The enterprise machinery does not transfer; its outcomes do.** Botify, Lumar and the rest solve problems of sites with 100,000+ URLs. A 20-page dentist site needs the same four outcomes by hand: every page is fetchable, the facts are in plain HTML, no bot is blocked, nothing breaks unnoticed.
2. **For a local business, SEO and GEO are one body of work.** The best-supported levers for both the map pack and AI answers are a correct Google Business Profile, steady reviews with text, a page per service, and consistent listings on the directories each engine reads.
3. **The "GEO levers" sold by tools have weak evidence.** Schema, llms.txt and FAQ markup show no measured citation lift. Sell them as hygiene, never as the reason AI will mention a business.
4. **The gap is an honest, fixed-price local package.** Nobody visible combines a fixed setup price, a monthly plan under $150 with no term, a report in calls and direction requests, and a sampled (not promised) AI check. In India the same thing delivered over WhatsApp and paid by UPI, at a third to half of a local retainer.
5. **Start with clinics and home services, not restaurants.**

## 2. What the big companies do

### Enterprise technical SEO platforms
| Platform | What it does | Price (third-party estimates, unverified) |
|---|---|---|
| Botify | Crawl + log analysis ("AI bot analytics"), pre-rendered HTML/Markdown for bots, edge-deployed on-page changes, automated internal linking, product feeds to ChatGPT/Google | $75k-$150k/year, up to $400k+ |
| Lumar | Crawl with "GEO metrics", alerts, QA tests in CI that can block a release | not public |
| Conductor / BrightEdge / seoClarity / Semrush Enterprise | Rank and content intelligence, workflow, reporting | roughly $25k/year and up |

### GEO / AI-visibility trackers (Profound, Peec, Scrunch, Otterly and others)
They measure four things: mention and citation share over a fixed prompt set, which sources get cited, AI crawler hits from server logs, and sentiment or fact accuracy. They measure; they do not fix.

### Large agencies
- **WebFX** is the only one with a public rate card: $2,900-$9,200 a month on a 6-month commitment, for 150-300 keywords, 100-250 tracked AI prompts, 30-60 pages optimised and 2-8 content assets a month. Every plan now bundles GEO (prompt tracking, AI crawler access, JSON-LD, FAQ blocks).
- **Go Fish Digital**: semantic content audits, passage-level optimisation, technical foundations, digital PR for brand citations. No public prices.
- **India**: single-location local SEO is about Rs 8,000-25,000 a month; enterprise GEO programmes Rs 1.5-8 lakh a month (agency blogs, secondary).
- **Pattern**: a monthly retainer of audit + on-page work + content units + links/PR + a report. The deliverables are countable, which makes them easy to sell as one-off fixed units.

### Multi-location and local platforms
| Platform | Automates | Price |
|---|---|---|
| Yext, Uberall, SOCi | Listings sync, review response, location pages, AI-answer monitoring | Quote only; Uberall has a 25-location minimum |
| Birdeye, Podium | Review requests by SMS, inbox, AI replies | Hidden / custom |
| Thryv | Listings to 60+ directories, review management, website | $99 and $399/month |
| Semrush Local | GBP agent, posts, review auto-replies, map rank tracker | $30 and $60/location/month |
| Local Falcon | Geo-grid scans on Maps plus AI visibility | $24.99/month; a 7x7 scan costs about $0.16 |

India gap: none of these syncs Justdial, Sulekha or IndiaMART, and BrightLocal covers four countries only.

## 3. What the evidence says works

| Lever | Evidence | Verdict |
|---|---|---|
| Reviews (count, recency, text, replies) | Insites: businesses visible in ChatGPT/Perplexity averaged 133 Google reviews vs 11. BrightLocal consumers: 47% skip a business with under 20 reviews, 74% want reviews from the last three months, 89% expect replies | Strongest local signal for both Maps and AI |
| Google Business Profile | Whitespark 2026 (47 experts): primary category is the #1 map-pack factor; open-at-search-time and extra categories are top 10 | Core. Proximity (#2) cannot be optimised |
| Business website | BrightLocal (200,000 prompts): the business's own site is 42% of local AI citations | A page per service is Whitespark's #2 AI factor |
| Yelp and vertical directories | Steady Demand: Yelp grounded ChatGPT's business cards on 95.8% of runs; Foursquare 0% | List on what each engine reads |
| "Best of" lists, industry sites | Whitespark's #1 AI-visibility factor | Expert opinion; outreach with no placement promise |
| Schema / JSON-LD | Ahrefs, 1,885 pages vs 4,000 controls: no citation lift distinguishable from zero | Hygiene |
| llms.txt, FAQ schema, Core Web Vitals | SE Ranking (129k domains), Insites (10,000 local businesses): no meaningful correlation | Hygiene. Do not sell as a lever |

Two facts that shape the promise:
- **AI answers are unstable.** The same prompt returns the same business only 21-33% of the time (BrightLocal). Overlap between ChatGPT's picks and Google's is 7.5% (Steady Demand). AI visibility can be sampled, never promised.
- **Maps still leads.** Tracked businesses appeared in 66% of Maps searches against 32-38% on ChatGPT, AI Mode and AI Overviews.

## 4. Demand and the buyer

- **Consumers**: US use of AI for local recommendations rose from 6% to 45% in a year; Google is still at 71% (BrightLocal). In India 57% of online searchers used an AI assistant in the past 30 days (YouGov). Ask Maps (Gemini inside Google Maps) launched in the US and India in March 2026.
- **Owners**: 52% outsource marketing; 40% of those have dropped or switched agency, most within 6-12 months, and 60% cite no ROI (vcita). Only 30% would recommend their SEO provider (Backlinko, older).
- **Prices they see**: $500-$1,500 a month in the US; Rs 10,000-25,000 a month in India.
- **Reading**: the buyer has been burned on ROI inside a year. Report calls, direction requests and bookings, not rank charts.

## 5. The scale-down: enterprise technique to one-person delivery

Time and cost are our estimates for one person and one location.

| # | Enterprise technique | Scaled-down delivery | Time | Cost |
|---|---|---|---|---|
| 1 | Full-site crawl | noticr's own audit | 30 min | $0 |
| 2 | Log-file / AI-bot analytics | Per-bot fetch probe plus robots.txt and firewall check (already in the audit) | 30-45 min | $0 |
| 3 | Pre-rendering for bots | Move name, address, phone, hours, services and prices into HTML text | 1-2 h | $0 |
| 4 | Internal-link automation | Hand-link each service page from home, nav and footer | 30 min | $0 |
| 5 | Programmatic pages | 5-10 hand-written service and area pages | 4-8 h | $0 |
| 6 | Schema at scale | One LocalBusiness + Service JSON-LD block | 30 min | $0 |
| 7 | Indexing APIs | Search Console and Bing sitemap submission, IndexNow | 20 min | $0 |
| 8 | CI release QA | Monthly re-audit with a diff (the $19 Monitoring plan) | 10 min/month | $0 |
| 9 | Listings sync | Claim 10-15 profiles by hand: GBP, Bing Places, Apple Business, Yelp, Facebook; Justdial, Sulekha, Practo in India | 2-3 h | $0 |
| 10 | Review generation | GBP review link as a QR card plus a WhatsApp/SMS template the owner sends | 1 h | under $5 |
| 11 | AI review replies | Drafted replies in a monthly batch; the owner posts them | 20 min/month | $0 |
| 12 | Geo-grid rank tracking | One 7x7 Local Falcon scan per keyword, before and after | 15 min | about $0.16 |
| 13 | Prompt tracking | 10 buyer prompts by hand on ChatGPT, Gemini and Perplexity, screenshots logged | 45 min | $0 |
| 14 | Citation-source analysis + digital PR | From #13, list the cited directories and "best of" pages; submit to 3-5 | 2-3 h | listing fees only |
| 15 | GBP automation | One-time GBP completion plus scheduled posts | 1.5 h + 30 min/month | $0 |

Rows 1-8 are "readable site" (today's audit + Fix sprint + Monitoring). Rows 9-11 and 15 are "listings and reviews". Rows 12-14 are "AI answer check". Together that is the WebFX Silver deliverable list minus content and links, in 12-20 hours of one-off work.

## 6. Recommended offer (single location)

| Package | Scope | USD | INR | Hours |
|---|---|---|---|---|
| **Local Setup** (one-off) | GBP fix, one fact sheet, 10-12 listings, LocalBusiness schema, review-ask kit (QR + WhatsApp/SMS wording), baseline report | $199-249 | Rs 7,999-9,999 | 6-8 |
| **Local Care** (monthly, no term) | 2 GBP posts, drafted review replies, review-ask nudges, one page or FAQ improvement, one-page report with a 10-prompt AI sample | $99-129 | Rs 3,999-4,999 | 3-4 |
| **Service Pages Sprint** (one-off) | 5 service or area pages with schema and internal links | $249-349 | Rs 9,999-14,999 | 8-10 |
| **Add-ons** | AI fact fix ($99); best-of-list outreach, no placement promise ($149); white-label for web designers at 30% off | | | |

How this maps onto today's catalogue:
- "Local AI visibility setup" ($99 per location) is already most of Local Setup. It is underpriced for 6-8 hours of work; either raise it or keep it as the entry offer and add the review kit and listings as the paid step up.
- Local Care does not exist yet. It is the recurring revenue the business is missing: Monitoring at $19 is software-only and should stay the tier below it.
- Margin: about $28-33 an hour in the US/UK and Rs 1,100-1,300 an hour in India. This works for founder labour or India-based delivery, and caps at roughly 35-45 monthly clients per full-time person.

**Verticals**
- **US/UK first: dentists and home-service contractors.** High ticket, urgent "near me" intent, reviews are easy to ask for at the point of service.
- **India first: dental, physio and skin clinics, and coaching centres.** Note the NMC guidelines of 2026-10-06 ban solicited testimonials and "best doctor" claims for registered medical practitioners, so clinic work must stay factual.
- **Not first: restaurants** (low ticket, aggregators own the citations) and **service-area-only businesses** for any AI claim (lower mention rate).

## 7. Getting the first 10-20 customers

Cheapest channels first:
1. **Personalised audit outreach.** One screenshot of the prospect's profile against the top three, their review count and recency gap, and one wrong fact found in an AI answer. The free audit is the lead magnet.
2. **Web designers and booking/POS resellers** as white-label partners. One partner brings several clients.
3. **Walk-in or phone in one neighbourhood** (India), with a printed one-page audit.
4. **Owner Facebook groups and Alignable.** Answer, do not pitch.
5. **Referral loop.** One free month for each referred setup.

Cold email alone converts at about 0.5% send-to-paid, so 10-20 customers would need 2,000-4,000 sends. Partners and in-person work must carry at least half.

**90 days**
- Days 1-15: pick two verticals and two cities; build the local audit one-pager and report template; run 3 free pilots for before/after proof.
- Days 16-45: 40 personalised audits a week; 5 designer partners; 50 in-person visits in India. Target 5 setups.
- Days 46-90: publish pilot data (calls and directions, with dates); convert setups to Local Care (aim for 50%); start referrals. Target 10-20 paying customers, 6-10 on the monthly plan.

## 8. Rules that keep the business safe

- **Never promise** rankings, map-pack positions, AI mentions or review counts. Promise deliverables and measurement.
- **Never add keywords to a business name** that are not in the real-world name (it ranks #3 as a factor, and gets profiles suspended).
- **Reviews**: ask every customer, never filter to happy ones, never offer incentives. US FTC rule: up to $53,088 per violation. UK: fake and incentivised reviews banned since April 2025.
- **Report** GBP calls, direction requests, website clicks and bookings first; then review count, rating and recency; then "seen in X of 10 sampled prompts on date Y" with the caveat printed.
- **Outreach law** (unverified, check before scaling): UK rules restrict cold email to sole traders; unsolicited WhatsApp promotion breaches WhatsApp's business policy.

## 9. Not verified

Enterprise platform prices; Yext, Uberall, SOCi, Birdeye and Podium amounts; Whitespark factor-group weights; Justdial paid pricing; India channel shares and rupee spend surveys; free-audit-to-paid conversion rates; Copilot's local sources; whether ChatGPT reads Justdial. Analyst market sizes for local SEO range from $2.5bn to $22bn, too wide to use.

## 10. Sources

- Whitespark, Local Search Ranking Factors 2026: https://whitespark.ca/local-search-ranking-factors/ (2025-11-06)
- BrightLocal, Local AI Visibility Study: https://www.brightlocal.com/research/local-ai-visibility-study/ (2026-11-13)
- BrightLocal, Local Consumer Review Survey 2026: https://www.brightlocal.com/research/local-consumer-review-survey/ (2026-10-21)
- Steady Demand, ChatGPT local sources study: https://www.steadydemand.com/?p=4927 (2026-08-21)
- Insites, what AI uses to choose local businesses: https://insites.com/blog/what-ai-uses-to-choose-local-businesses-and-what-it-ignores/ (2026-05-05)
- Ahrefs, schema and AI citations: https://ahrefs.com/blog/schema-ai-citations/ (2026-05-11)
- SE Ranking, ChatGPT citation factors: https://seranking.com/blog/how-to-optimize-for-chatgpt/ (2025-11-24, secondary)
- Search Engine Land, SOCi 2026 Local Visibility Index: https://searchengineland.com/ai-local-visibility-report-2026-468085 (2026-01-28)
- Google, Ask Maps: https://blog.google/products-and-platforms/products/maps/ask-maps-immersive-navigation/ (March 2026)
- WebFX SEO pricing: https://www.webfx.com/seo/pricing/ (modified 2026-12-04)
- Botify platform: https://www.botify.com/platform ; Lumar platform: https://www.lumar.io/platform/ (opened 2026-12-10)
- Profound Agent Analytics: https://www.tryprofound.com/features/agent-analytics (opened 2026-12-10)
- Go Fish Digital GEO services: https://gofishdigital.com/services/generative-engine-optimization/
- Semrush Local pricing: https://www.semrush.com/pricing/local/ ; Local Falcon: https://www.localfalcon.com/pricing ; Thryv: https://www.thryv.com/pricing/ (opened 2026-12-10)
- vcita, SMB agency churn survey: https://www.vcita.com/press/smb-survey-highlights-marketing-agency-churn (2025-07-15)
- Business Today, YouGov India Web Search and AI Report: https://www.businesstoday.in/amp/technology/artificial-intelligence/story/ai-assistants-close-in-on-search-engines-as-indias-online-discovery-habits-shift-yougov-542181-2026-07-10 (2026-07-10)
- Google, Business Profile restrictions: https://support.google.com/business/answer/14114287
- DLA Piper, FTC actions against fake reviews: https://www.dlapiper.com/en/insights/publications/2026/11/ftcs-actions-against-fake-reviews (November 2026)
- Taylor Wessing, CMA and fake reviews: https://www.taylorwessing.com/en/insights-and-events/insights/2026/03/the-cma-steps-up-its-fight-against-fake-reviews (2026-03-30)
- Medical Dialogues, NMC advertising guidelines: https://medicaldialogues.in/health-news/nmc/nmc-issues-ethical-advertising-public-communication-guidelines-for-doctors-hospitals-details-180731 (October 2026)
- India pricing (secondary): https://upgrowth.in/seo-services-cost-in-india/ ; https://www.webhopers.com/pricing/local-seo-packages
- Cold email benchmarks (vendor): https://instantly.ai/blog/cold-email-reply-rate-benchmarks (2026-07-01)
