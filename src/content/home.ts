import { offerLines } from "./site";
import type { HomeContent } from "./types";

export const home = {
  hero: {
    eyebrow: "SEO and GEO for local businesses and startups",
    title: "Be seen by people and by the machines they ask.",
    // States the offer on the first screen (Fable's ruling 2): free audit, then fixed-price fixes. 40 words max.
    subtitle:
      "Get a free audit in about a minute: a ranked list of what stops Google and AI assistants like ChatGPT from reading your site. Then we make up to 8 code fixes for $149, with no contract and before/after proof.",
    primaryCta: { label: "Run a free audit", href: "/audit" },
    secondaryCta: { label: "See services", href: "/services" },
  },

  // The hero showcase: one invented example of the problem (a business missing from an AI answer)
  // beside what the audit reports. Always rendered with `note`; the names are fictional and it is
  // never presented as what a real assistant said.
  showcase: {
    note: "Illustration",
    askLabel: "A customer asks an AI assistant",
    question: "Which dentist near me is open on Saturdays?",
    answerLead: "Three clinics that fit:",
    picks: [
      { name: "Riverside Dental", meta: "Open Saturdays, 9 to 5" },
      { name: "Oak Street Dental Care", meta: "Open Saturdays, 10 to 2" },
      { name: "Northgate Family Dentists", meta: "Open Saturdays, 9 to 1" },
    ],
    missing: { name: "Your clinic", status: "Not in the answer" },
    auditLabel: "What the free audit found",
    host: "your-clinic.example",
    score: 58,
    findings: [
      { severity: "high", title: "AI crawlers are blocked in robots.txt", gain: "+9 pts" },
      { severity: "high", title: "Opening hours appear only inside an image", gain: "+7 pts" },
      { severity: "medium", title: "No local business structured data", gain: "+4 pts" },
    ],
    cta: { label: "See a full sample report", href: "/sample-report" },
  },

  // Four facts about the free audit, set as large numerals under the showcase.
  facts: [
    { figure: "1 min", label: "Typical time for a free audit" },
    { figure: "6", label: "Pages read on every audit" },
    { figure: "6", label: "AI crawlers simulated against your server" },
    { figure: "0", label: "Emails needed to see your scores" },
  ],

  // The line between hairlines above the engine strip (v1.1 layout, T033). States what the audit is
  // made of; it does not claim to report how you appear in any engine.
  proofLine:
    "One report for Google and AI answer engines: fixed-rule checks, one AI model's reading of your pages and Google's own speed test.",

  problem: {
    kicker: "The shift to AI answers",
    title: "Buyers now ask AI, not only Google",
    body: "Many buyers now ask ChatGPT, Perplexity or Google's AI Overviews and get one written answer instead of a list of links. If those systems can't read or quote your site, you are not in the answer, however well you rank on Google. In BrightLocal's October 2026 survey of 1,002 US local business owners, 46% had not checked or did not know whether they appear in AI results.",
    points: [
      {
        icon: "bot",
        title: "AI crawlers get blocked by accident",
        body: "One line in robots.txt or a firewall rule can stop GPTBot, ClaudeBot or PerplexityBot from ever reading your pages.",
      },
      {
        icon: "file",
        title: "Pages don't answer the question",
        body: "Answer engines quote short, clear statements. A page that never says what you do, where and for how much gives them nothing to quote.",
      },
      {
        icon: "eye",
        title: "Machines can't tell who you are",
        body: "Without consistent names, structured data and an About page, engines struggle to connect your site to your business.",
      },
      {
        icon: "gauge",
        title: "Slow pages lose visitors and rankings",
        body: "A slow page ranks lower on Google and loses visitors on phones. Pages that depend on heavy scripts are also harder for crawlers to read.",
      },
    ],
  },

  tabs: [
    {
      id: "seo",
      label: "SEO",
      title: "What Google needs to index you",
      body: "We read your homepage and up to five more pages the way a crawler does, and check the basics that decide whether you get indexed and clicked.",
      bullets: [
        {
          icon: "search",
          title: "Titles and descriptions",
          body: "Present, unique and short enough not to be cut off in results.",
        },
        {
          icon: "list",
          title: "Headings and structure",
          body: "One clear H1 per page and a heading order that makes sense.",
        },
        {
          icon: "link",
          title: "Indexing, robots.txt and sitemap",
          body: "Search engines can find, crawl and index the pages you care about.",
        },
        {
          icon: "shield",
          title: "HTTPS, mobile and language",
          body: "Secure URLs, a mobile viewport and a declared page language.",
        },
      ],
    },
    {
      id: "geo",
      label: "GEO",
      title: "Ready to be read and cited by AI",
      body: "GEO is making your site easy for AI answer engines to read and quote. We check what they need from a source, and a language model reads your pages to see how clearly they describe you.",
      bullets: [
        {
          icon: "bot",
          title: "AI crawler access",
          body: "Which AI bots your robots.txt allows or blocks, plus a simulated request as each bot to see whether a firewall refuses it.",
        },
        {
          icon: "sparkles",
          title: "How an AI model reads you",
          body: "A language model reads your pages and reports which core facts are clear, vague or missing and which customer questions you answer. One model's reading, not what ChatGPT or Gemini say.",
        },
        {
          icon: "eye",
          title: "Facts a crawler can actually see",
          body: "Whether your name, prices, hours and contact details are in the plain HTML, or only appear after JavaScript runs or inside an image or PDF.",
        },
        {
          icon: "list",
          title: "Old, hidden and conflicting facts",
          body: "Crossed-out prices, hidden text, and phone numbers or opening hours that differ from page to page.",
        },
        {
          icon: "file",
          title: "llms.txt and answer-ready content",
          body: "A short plain-text guide for AI tools, plus clear definitions, summaries and FAQs an engine can lift into an answer.",
        },
        {
          icon: "shield",
          title: "Who you are",
          body: "Structured data that names your business, the same name everywhere, named authors and visible dates.",
        },
      ],
    },
    {
      id: "performance",
      label: "Performance",
      title: "Speed measured with Google's own tool",
      body: "We run Google PageSpeed Insights on the mobile version of your homepage and explain the numbers in plain words.",
      bullets: [
        {
          icon: "gauge",
          title: "Performance score",
          body: "The same 0 to 100 lab score Google reports, on a mobile connection.",
        },
        {
          icon: "clock",
          title: "Time until the main content shows",
          body: "How long it takes for the main content to appear on screen.",
        },
        {
          icon: "chart",
          title: "Layout shift and blocking time",
          body: "Whether the page jumps around and how long scripts freeze it.",
        },
      ],
    },
    {
      id: "fixes",
      label: "Fixes",
      title: "A ranked list of what to fix first",
      body: "Every problem comes with why it matters, how to fix it and how much work it takes, ordered by the points it can recover on your score.",
      bullets: [
        {
          icon: "list",
          title: "Prioritised by impact",
          body: "Critical issues first, each labelled quick, moderate or involved.",
        },
        {
          icon: "file",
          title: "Copy-paste snippets and drafts",
          body: "The exact tag, rule or schema to add, plus AI-drafted titles, llms.txt and schema built only from facts on your site. Review them before you publish.",
        },
        {
          icon: "link",
          title: "Hand-off for your developer",
          body: "Export the list as Markdown tickets, or as one prompt you can give a coding agent.",
        },
        {
          icon: "sparkles",
          title: "Or we do it for you",
          body: "Hand the list to us as a Fix sprint, at a fixed price, if you'd rather not touch the code.",
        },
      ],
    },
  ],

  // Round 4 research (docs/MARKET_RESEARCH_4_LOCAL.md): for a local business the map results and
  // AI answers lean on the same four things. Every point is in the scope of "Local AI visibility
  // setup" (src/content/services.ts); nothing here promises a ranking or a mention.
  local: {
    kicker: "For local businesses",
    title: "Clinics, salons and trades are found through four things",
    body: "Google Maps and AI assistants read your business profile, your reviews, your listings and your own pages. The Local AI visibility setup puts all four in order for one location.",
    points: [
      {
        icon: "eye",
        title: "One set of facts",
        body: "A single fact sheet with your name, address, phone, hours and services, and every profile made to match it.",
      },
      {
        icon: "link",
        title: "The profiles that get read",
        body: "Google Business Profile, Bing Places, Apple Business, and Yelp or your local equivalent such as Justdial.",
      },
      {
        icon: "sparkles",
        title: "A review plan",
        body: "Your reviews against three competitors, and wording for asking every customer. No incentives and no filtering.",
      },
      {
        icon: "file",
        title: "Pages a machine can quote",
        body: "Services, location and common questions in plain text, with local business structured data.",
      },
    ],
    cta: { label: "See the local setup", href: "/services#local-ai-setup" },
  },

  howItWorks: {
    kicker: "How it works",
    title: "From web address to a ranked fix list in three steps",
    steps: [
      {
        title: "Paste your website address",
        body: "Nothing to install. We read only public pages.",
      },
      {
        title: "Get your scores in about a minute",
        body: "An overall score plus separate SEO, GEO and Performance scores, your top three issues, and a short reading of how an AI model describes your business.",
      },
      {
        title: "Unlock the full report with your email",
        body: "Enter your email to see every issue with its fix. Send the list to whoever builds your site, or have us fix it at a fixed price.",
      },
    ],
  },

  sampleReport: {
    kicker: "What you get",
    title: "A report a business owner can read",
    body: "Each issue says what is wrong, why it matters and how to fix it.",
    note: "Illustrative sample report",
  },

  servicesTeaser: {
    kicker: "Services",
    title: "We can fix it for you",
    // Render as the SectionHeading body above the services index (R5 edit 4, Fable's ruling 2).
    body: `${offerLines.noContract} ${offerLines.proof}`,
  },

  pricingTeaser: {
    kicker: "Pricing",
    title: "Start free, then pay a fixed price",
    body: "The audit is free. Each paid service has a published price or starting price, and you see the total in writing before you pay.",
    cta: { label: "See pricing", href: "/pricing" },
  },

  faq: [
    {
      q: "What is GEO (Generative Engine Optimization)?",
      a: "GEO, or Generative Engine Optimization, is making your website easy for AI answer engines such as ChatGPT, Perplexity, Claude, Gemini and Google AI Overviews to read and quote. SEO gets a page ranked in a list of results; GEO gets its content quoted inside an AI-written answer. The foundations are shared, and GEO adds direct answers, one consistent description of your business and letting AI crawlers in.",
    },
    {
      q: "What are Google AI Overviews?",
      a: "Google AI Overviews are AI-generated summaries that appear at the top of some Google search results, with links to the sources they draw on. Google decides which sources to link. Pages that are crawlable, well structured and answer the question clearly are easier to use as a source, and that is what our GEO checks look at.",
    },
    {
      q: "What is llms.txt?",
      a: "llms.txt is a plain-text file at the root of a website, for example example.com/llms.txt, that gives AI tools a short summary of the site and links to its most useful pages. It is a proposed standard described at llmstxt.org. It is optional and quick to add.",
    },
    {
      q: "What does the free noticr audit check?",
      a: "Your homepage and up to five more pages. It checks whether Google and AI crawlers can reach and read them, whether your name, prices, hours and contact details are in plain text and agree from page to page, and how fast the page loads on a phone. It also runs a simulated AI-crawler test. Every check and its weight is on the methodology page.",
    },
    {
      q: "Does the audit use AI?",
      a: "Yes, for one part. Most checks are fixed rules. Separately, an open-weight language model hosted on NVIDIA's API reads your page text, reports which basic facts about your business are clear, vague or missing, and drafts fixes from facts already on your site. It is one model's reading, not what ChatGPT, Gemini or Perplexity say about you, and it can be wrong, so check every draft before you publish it.",
    },
    {
      q: "Why do you ask for my email to see the full report?",
      a: "So we can contact you about your report. Scores and your top three issues need no email. You can ask us to delete it at any time.",
    },
    {
      q: "What if an AI assistant says something wrong about my business?",
      a: "You cannot edit an AI answer, so fix what it reads. A wrong phone number, an old price or a \"permanently closed\" label usually traces back to your site, a business profile or a directory. Correct your own site and profiles first, then ask the other sites to fix theirs. Our AI fact-check & fix service does this and re-tests after 30 days. Answers vary between runs, so we cannot promise a result.",
    },
    {
      q: "Can you guarantee rankings or AI citations?",
      a: "No. We cannot control what Google or an AI engine shows. We remove what stops your site being read and quoted.",
    },
  ],

  finalCta: {
    title: "See how your site looks to search and AI.",
    body: "Free. Takes about a minute.",
    cta: { label: "Run a free audit", href: "/audit" },
  },
} satisfies HomeContent;

/** Heading of the home FAQ section (R5 edit 15; replaces the hard-coded "Questions, answered plainly"). */
export const homeFaqHeading = "Questions";

/**
 * Source of the one statistic on the home page (named in home.problem.body). Optional for the UI:
 * render it as a small "Source" link under the problem paragraph if there is room.
 */
export const homeProblemSource = {
  label: "BrightLocal, October 2026",
  href: "https://www.brightlocal.com/research/smb-report-confident-visibility/",
} as const;

/** Home page meta. The title is used as-is (no " · noticr" suffix), so it carries the brand itself. */
export const homeMeta = {
  metaTitle: "noticr: SEO and GEO audits for Google and AI search",
  metaDescription:
    "Free SEO and GEO audit in about a minute, then fixed-price fixes done for you: Full audit $39, Fix sprint $149 for up to 8 code fixes. No contract.",
};

/** Meta for /sample-report (an illustrative report, built by frontend from sample data). */
export const sampleReportMeta = {
  metaTitle: "Sample audit report: see every check and fix",
  metaDescription:
    "An illustrative noticr audit report: SEO, GEO and speed scores, the AI reading, every check with its fix, and the export for your developer.",
};
