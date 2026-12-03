/**
 * ENGLISH COPY
 * ---------------------------------------------------------------------------
 * All English text on the website. The Arabic file (locales/ar.ts) must have
 * exactly the same structure — TypeScript will report any missing key.
 * {placeholders} are filled in automatically with formatted numbers/dates.
 * Statistics themselves are NOT typed here; they come from data/stats.ts.
 */

export const en = {
  meta: {
    htmlLang: "en",
    dir: "ltr",
    languageName: "English",
    otherLanguageName: "العربية",
    switchLabel: "Switch to Arabic",
    siteName: "Ejaz Hussain Falconry",
    defaultDescription:
      "Official sponsorship website and media kit of Ejaz Hussain Falconry — falconry digital media, sponsored Facebook Reels and international brand partnerships.",
    keywords: [
      "Ejaz Hussain Falconry",
      "falconry sponsorship opportunities",
      "falconry influencer marketing",
      "falconry brand partnerships",
      "falconry content creator",
      "falconry equipment advertising",
      "falconry GPS sponsorship",
      "Arabic falconry advertising",
      "Middle East falconry influencer",
      "falconry media kit",
      "sponsored falconry videos",
    ],
  },

  a11y: {
    skipToContent: "Skip to main content",
    mainNav: "Main navigation",
    footerNav: "Footer navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menu: "Menu",
    newTab: "(opens in a new tab)",
    opensEmail: "(opens your email app)",
    viewDataTable: "View data as a table",
    logoHome: "Ejaz Hussain Falconry — home",
    breadcrumb: "Breadcrumb",
    chartCountries: "Bar chart of lifetime audience share by country",
    chartAges: "Bar chart of lifetime audience share by age group",
    chartDiscovery: "Donut chart comparing non-follower and follower views",
    chartFeaturedCountries: "Bar chart of featured Reel audience share by country",
    languageSwitcher: "Language",
  },

  nav: {
    home: "Home",
    about: "About",
    audience: "Audience & Analytics",
    mediaKit: "Media Kit",
    sponsorships: "Sponsorships",
    packages: "Packages",
    portfolio: "Portfolio",
    caseStudies: "Case Studies",
    howWeWork: "How We Work",
    faq: "FAQ",
    contact: "Contact",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    advertisingDisclosure: "Advertising Disclosure",
    responsibleFalconry: "Responsible Falconry",
    more: "More",
    cta: "Become a Partner",
  },

  common: {
    becomePartner: "Become a Brand Partner",
    viewMediaKit: "View Media Kit",
    requestQuote: "Request a Quote",
    emailUs: "Email the partnerships team",
    sendInquiry: "Send a sponsorship inquiry",
    watchOnFacebook: "Watch on Facebook",
    visitFacebook: "Visit the official Facebook profile",
    learnMore: "Learn more",
    readCaseStudy: "Read the case study",
    seeAllAnalytics: "See full audience analytics",
    seePortfolio: "See the full portfolio",
    seeServices: "Explore sponsorship opportunities",
    seeProcess: "See how collaborations work",
    officialContact: "Official business contact",
    onlyContactNote: "This is the only official business contact for Ejaz Hussain Falconry.",
    source: "Source",
    checkedOn: "Checked on {date}",
    period: "Reporting period: {range}",
    recordedFor: "Recorded for the {date} media-kit review",
    publishedOn: "Published {date}",
    historicalNote: "Historical figures for the dates shown — not real-time data.",
    approx: "approx.",
    views: "views",
    other: "Other countries",
    roundingNote: "Shares are rounded as displayed by Facebook and may not total exactly 100%.",
    sources: {
      publicProfile: "Public Facebook profile",
      creatorDashboard: "Facebook Creator Dashboard",
      reelInsights: "Facebook Reel insights",
      publicReel: "Public Facebook Reel page",
    },
    countries: {
      PK: "Pakistan",
      IN: "India",
      IQ: "Iraq",
      EG: "Egypt",
      SY: "Syria",
      LY: "Libya",
      SA: "Saudi Arabia",
      AE: "United Arab Emirates",
      QA: "Qatar",
      KW: "Kuwait",
      BH: "Bahrain",
      OM: "Oman",
    } as Record<string, string>,
    tableCountry: "Country",
    tableAge: "Age group",
    tableShare: "Share",
    tableMetric: "Metric",
    tableValue: "Value",
    days: "days",
    hours: "hours",
    seconds: "seconds",
    lastUpdated: "Last updated",
  },

  stats: {
    followers: "Facebook followers",
    cumulativeReelViews: "Profile-displayed cumulative Reel views",
    cumulativeNote: "Cumulative views, not unique viewers.",
    periodViews: "Views in the documented 28-day period",
    periodEngagement: "Engagement in the same 28-day period",
    totalViews: "Total views",
    threeSecondViews: "3-second views",
    oneMinuteViews: "1-minute views",
    watchTime: "Total watch time",
    engagement: "Total engagement",
    reactions: "Reactions",
    comments: "Comments",
    shares: "Shares",
    newFollowers: "New followers",
    netNewFollowers: "Net new followers",
    profileVisits: "Profile visits",
    nonFollowerViews: "Views from non-followers",
    followerViews: "Views from followers",
    reelsViews: "Share of views generated by Reels",
    reelsEngagement: "Share of engagement generated by Reels",
    ratio: "Engagement-to-views ratio",
    ratioBadge: "Calculated",
    ratioNote:
      "Calculated as total engagement ÷ total views for the 28-day period. It is not an official unique-reach engagement rate.",
    ages25to44: "Audience aged 25–44",
  },

  home: {
    hero: {
      eyebrow: "Official media kit & partnerships",
      headline: "Reach a Global Falconry Audience",
      subheadline: "Partner with Ejaz Hussain Falconry",
      description:
        "Connect your brand with an established international audience through authentic falconry media, original product demonstrations and professional sponsored content.",
    },
    about: {
      eyebrow: "About the creator",
      title: "Specialist falconry media with international reach",
      body: [
        "Ejaz Hussain is a digital content creator who publishes falconry and related visual media on Facebook, with a strong focus on short-form Reels.",
        "Ejaz Hussain Falconry brings that audience together with relevant businesses — from GPS and telemetry companies to equipment makers and falcon-care specialists — through transparent, clearly disclosed sponsored content.",
      ],
      cta: "Read more about Ejaz Hussain",
    },
    why: {
      eyebrow: "Why partner with us",
      title: "A specialist channel for brands that serve falconers",
      intro:
        "Falconry is a focused, passionate community. Sponsoring specialist content puts your product in front of viewers who already care about the sport.",
      items: [
        {
          title: "Established international audience",
          body: "{followers} Facebook followers, with viewers across South Asia, the Middle East and North Africa.",
        },
        {
          title: "Strong organic discovery",
          body: "In the documented 28-day period, {nonFollower} of views came from people who did not yet follow the profile.",
        },
        {
          title: "A specialised niche",
          body: "Content built around falconry, falcon care and related outdoor technology — not general lifestyle entertainment.",
        },
        {
          title: "Arabic-speaking and South Asian viewers",
          body: "The largest recorded audiences are in Pakistan, India, Iraq, Egypt and Syria.",
        },
        {
          title: "Original visual storytelling",
          body: "Every sponsored piece is produced as original content, not a reposted advertisement.",
        },
        {
          title: "Product demonstration opportunities",
          body: "Show real equipment features in use — tracking devices, gloves, hoods, perches and more.",
        },
        {
          title: "Professional campaign reporting",
          body: "Each campaign closes with a performance report based on the platform's own analytics.",
        },
        {
          title: "Meta branded content disclosure",
          body: "Sponsored posts are published with Meta's paid partnership label where the content is eligible.",
        },
      ],
    },
    portfolio: {
      eyebrow: "Featured portfolio",
      title: "Reels audiences have already watched",
      intro:
        "Selected public Reels with their rounded view counts as displayed on Facebook. These are examples of potential reach, not guaranteed campaign results.",
    },
    audience: {
      eyebrow: "Audience overview",
      title: "Who watches",
      intro: "Lifetime audience distribution from the Facebook Creator Dashboard.",
    },
    services: {
      eyebrow: "Partnership services",
      title: "Ways to work together",
      intro: "Flexible formats for product launches, always-on visibility and long-term ambassador programmes.",
    },
    process: {
      eyebrow: "Partnership process",
      title: "From first email to final report",
      steps: [
        { title: "Initial inquiry", body: "Send your brief to the official business email." },
        { title: "Planning & agreement", body: "Agree objectives, deliverables, pricing and rights in writing." },
        { title: "Content production", body: "Original content is produced around your product or service." },
        { title: "Approved publication", body: "Content goes live with the required sponsorship disclosure." },
        { title: "Performance reporting", body: "You receive a report based on platform analytics." },
      ],
    },
    final: {
      title: "Let's Build Your Next Falconry Campaign",
      body: "Tell us about your brand, product and target markets. Every proposal is reviewed personally.",
    },
  },

  services: {
    sponsoredReels: {
      title: "Sponsored Reels",
      body: "Original sponsored videos that feature your product or service within falconry content.",
    },
    productDemos: {
      title: "Product demonstrations",
      body: "Visual demonstrations that show genuine equipment features and how they work.",
    },
    equipmentReviews: {
      title: "Equipment reviews",
      body: "Balanced, transparent reviews of relevant products, including honest limitations.",
    },
    sponsoredStories: {
      title: "Sponsored Stories",
      body: "Short promotional Stories that support a wider campaign or a launch date.",
    },
    educational: {
      title: "Educational campaigns",
      body: "Informative content about falconry equipment, tracking technology and responsible falcon care.",
    },
    ambassador: {
      title: "Brand ambassador partnerships",
      body: "Long-term collaborations with agreed monthly deliverables and planning.",
    },
    partnershipAds: {
      title: "Partnership advertisements",
      body: "Optional permission for approved partners to promote specific creator content through Meta's eligible partnership ad tools.",
    },
    events: {
      title: "Exhibition & event coverage",
      body: "Coverage of licensed falconry exhibitions and events, subject to availability, travel and legal requirements.",
    },
    custom: {
      title: "Custom campaigns",
      body: "Flexible proposals designed around your objectives, markets and timeline.",
    },
  },

  about: {
    hero: {
      eyebrow: "About",
      title: "Ejaz Hussain Falconry",
      intro:
        "A falconry digital media brand connecting an international audience with relevant businesses through authentic content and professional partnerships.",
    },
    who: {
      title: "Who Ejaz Hussain is",
      body: [
        "Ejaz Hussain is a digital creator whose Facebook profile is dedicated to falconry and related visual media. The profile is listed under the Digital Creator category and displayed {followersFull} followers on {profileDate}.",
        "Most of the audience discovers the content through short-form Reels. In the documented 28-day period ({periodRange}), Reels generated {reelsPct} of all views.",
      ],
    },
    represents: {
      title: "What Ejaz Hussain Falconry represents",
      body: [
        "Ejaz Hussain Falconry is the commercial and media identity behind the profile. It exists to give falconry businesses a credible, specialist place to reach enthusiasts — and to give viewers sponsored content that is relevant, honest and clearly disclosed.",
      ],
    },
    mission: {
      title: "Mission",
      body: "To connect falconry enthusiasts and relevant businesses through authentic digital media, responsible educational content and professional international partnerships.",
    },
    vision: {
      title: "Vision",
      body: "To develop Ejaz Hussain Falconry into an internationally recognised specialist falconry media and commercial collaboration platform.",
    },
    philosophy: {
      title: "Content philosophy",
      items: [
        {
          title: "Relevance first",
          body: "Partnerships are accepted only when the product genuinely fits a falconry audience.",
        },
        {
          title: "Show, don't just tell",
          body: "Products are presented through real demonstrations rather than scripted claims.",
        },
        {
          title: "Clear disclosure",
          body: "Viewers are always told when content is sponsored, gifted or commercially connected.",
        },
        {
          title: "Respect for the birds",
          body: "Animal welfare is never compromised for a shot, a campaign or a deadline.",
        },
      ],
    },
    audienceFocus: {
      title: "International audience focus",
      body: [
        "The lifetime audience recorded by the Facebook Creator Dashboard is led by Pakistan, India, Iraq, Egypt and Syria. Individual Reels can travel further — the featured Reel published on {featuredDate} drew {featuredNAL} of its audience from Libya, Syria and Egypt combined.",
        "Ejaz Hussain Falconry also welcomes partners targeting Gulf markets such as Saudi Arabia, the United Arab Emirates, Qatar, Kuwait, Bahrain and Oman. These are commercial target markets; individual audience shares for these countries are not separately reported.",
      ],
    },
    authenticity: {
      title: "Commitment to authenticity",
      body: "Statistics on this website come directly from Facebook's own reporting and are always shown with their dates. Nothing is inflated, and no previous sponsors, testimonials or awards are claimed.",
    },
    honesty: {
      title: "Honest product demonstrations",
      body: "Sponsors pay for visibility and production, not for opinions. Demonstrations show what a product actually does, and any material limitation will not be hidden from viewers.",
    },
    responsible: {
      title: "Responsible falconry principles",
      body: "All content follows a strict responsible falconry policy: animal welfare, lawful practice, veterinary guidance where required, and no support for illegal capture or wildlife trade.",
      cta: "Read the Responsible Falconry Policy",
    },
    objectives: {
      title: "Commercial collaboration objectives",
      items: [
        "Build long-term relationships with reputable falconry equipment and technology brands.",
        "Create sponsored content that is genuinely useful to falconers.",
        "Offer advertisers clear deliverables, transparent reporting and written agreements.",
        "Grow into a specialist international falconry media business.",
      ],
    },
  },

  audience: {
    hero: {
      eyebrow: "Audience & analytics",
      title: "Verified audience data for advertisers",
      intro:
        "Figures below come from the public Facebook profile and the Facebook Creator Dashboard. Every number is labelled with its date or reporting period.",
    },
    sizeTitle: "Audience size",
    performanceTitle: "Viewing performance",
    performanceIntro: "Facebook Creator Dashboard, 28-day reporting period.",
    engagementTitle: "Engagement",
    growthTitle: "Follower growth",
    discoveryTitle: "Follower vs non-follower discovery",
    discoveryBody:
      "Almost all views came from people who did not follow the profile at the time — a sign that Facebook is actively recommending the content to new viewers.",
    formatTitle: "Content format performance",
    formatBody: "Reels are the core format. Sponsored campaigns are therefore built primarily around Reels, supported by Stories.",
    geographyTitle: "Geographic distribution",
    agesTitle: "Age distribution",
    agesInsight: "{ages25to44} of the lifetime audience is aged 25–44.",
    featuredTitle: "Featured Reel performance",
    featuredBody:
      "An organic Reel published on {featuredDate} reached approximately {featuredViews} views and {featuredViewers} individual viewers.",
    variabilityTitle: "Performance varies",
    variabilityBody:
      "In a preliminary sample of {n} recent Reels, ordinary Reels generally received about {low}–{high} views each, while one viral Reel exceeded {viral} views. Viral results show what is possible; they are not a forecast for any sponsored campaign.",
    marketsTitle: "Target markets vs verified audience",
    marketsBody:
      "Verified audience distribution is what the dashboard reports. Target markets are regions where partnerships are actively welcomed. Individual audience shares for Gulf countries are not reported and are not claimed.",
    verifiedLabel: "Verified audience (lifetime, top countries)",
    targetLabel: "Commercial target markets",
    targetGroups: {
      gulf: "Gulf",
      mena: "Middle East & North Africa",
      southAsia: "South Asia",
    },
    definitionsTitle: "Understanding the metrics",
    definitions: [
      {
        term: "Views",
        def: "The number of times content was played or displayed. One person can generate several views.",
      },
      {
        term: "Viewers",
        def: "The number of individual accounts that watched a specific piece of content, as reported for a single Reel.",
      },
      {
        term: "Followers",
        def: "Accounts that follow the profile. Most views in the documented period came from non-followers.",
      },
      {
        term: "Engagement",
        def: "Interactions such as reactions, comments and shares, as counted by Facebook for the period.",
      },
      {
        term: "Unique reach",
        def: "The number of distinct people reached over a period. It is not shown here for the 28-day period, so no unique-reach engagement rate is claimed.",
      },
    ],
  },

  mediaKit: {
    hero: {
      eyebrow: "Official media kit",
      title: "Ejaz Hussain Falconry — Media Kit",
      intro:
        "Falconry digital media, sponsored content and international brand partnerships. Everything an advertiser needs on one page.",
    },
    print: "Print / Save as PDF",
    downloadPdf: "Download PDF",
    share: "Share this media kit",
    copyLink: "Copy link",
    linkCopied: "Link copied",
    creatorLabel: "Creator",
    categoryLabel: "Category",
    platformLabel: "Primary platform",
    platformValue: "Facebook (Reels & Stories)",
    languagesLabel: "Content partnership languages",
    languagesValue: "Arabic & English proposals welcome",
    introTitle: "Introduction",
    introBody:
      "Ejaz Hussain is a digital creator publishing falconry and related visual media to an international Facebook audience. Ejaz Hussain Falconry offers brands sponsored Reels, Stories, product demonstrations and long-term ambassador partnerships — all clearly disclosed.",
    statsTitle: "Profile & performance",
    demographicsTitle: "Audience demographics",
    servicesTitle: "Advertising services",
    portfolioTitle: "Selected portfolio",
    caseTitle: "Featured Reel case study",
    processTitle: "Partnership process",
    contactTitle: "Business contact",
    disclosureTitle: "Advertising disclosure policy",
    disclosureBody:
      "All paid partnerships, sponsored demonstrations and gifted products are disclosed to viewers, using Meta's branded content tools where eligible. Advertising usage rights require a separate written agreement.",
    pricingNote: "Rates are provided on request and depend on deliverables, timing and usage rights.",
    printFooter: "Historical figures for the dates shown. No views, reach or sales are guaranteed.",
  },

  sponsorships: {
    hero: {
      eyebrow: "Sponsorship opportunities",
      title: "Sponsored content built for falconry brands",
      intro:
        "From a single product demonstration to a year-long ambassador partnership, every format is produced as original content and clearly disclosed.",
    },
    details: {
      sponsoredReels: [
        "Original vertical video produced for your campaign",
        "Paid partnership label where eligible",
        "Agreed key messages and call to action",
      ],
      productDemos: [
        "Real-world use of the product",
        "Focus on genuine features and functionality",
        "No exaggerated or unverified claims",
      ],
      equipmentReviews: [
        "Balanced assessment of strengths and limitations",
        "Editorial opinion remains independent",
        "Gifted or paid status always disclosed",
      ],
      sponsoredStories: [
        "Short-form support for launches and offers",
        "Link or call to action where available",
        "Ideal alongside a sponsored Reel",
      ],
      educational: [
        "Explains how equipment and tracking technology work",
        "Promotes responsible falcon care",
        "Suitable for veterinary and care businesses",
      ],
      ambassador: [
        "Monthly content planning",
        "Agreed publishing schedule",
        "Monthly performance reporting",
      ],
      partnershipAds: [
        "Uses Meta's eligible partnership advertising tools",
        "Requires a separate written agreement",
        "Approved individually for each piece of content",
      ],
      events: [
        "Licensed exhibitions and cultural events only",
        "Subject to availability and travel arrangements",
        "Subject to applicable legal requirements",
      ],
      custom: [
        "Built around your objectives and markets",
        "Mix formats and timelines",
        "Arabic and English briefs welcome",
      ],
    } as Record<string, string[]>,
    rightsTitle: "Advertising usage rights",
    rightsBody:
      "Publishing sponsored content on Ejaz Hussain's profile and allowing a brand to run that content as paid advertising are two different things. Advertising usage rights — including partnership ads, duration, markets and edits — require a separate written agreement and are approved individually.",
    categoriesTitle: "Who we work with",
    categoriesIntro: "Partnerships are open to legitimate businesses whose products are relevant to falconers.",
    categories: [
      {
        title: "Falconry technology",
        items: ["GPS tracking systems", "Radio telemetry equipment", "Falcon monitoring technology", "Wildlife tracking devices", "Electronic training equipment"],
      },
      {
        title: "Falconry equipment",
        items: ["Falconry gloves", "Falcon hoods", "Perches", "Transport equipment", "Responsible husbandry accessories", "Specialist protective equipment"],
      },
      {
        title: "Falcon care & animal health",
        items: ["Professional avian veterinary services", "Responsible falcon-care products", "Bird-health monitoring technology", "Veterinary diagnostic equipment", "Lawful, scientifically supported nutrition products"],
      },
      {
        title: "Additional partners",
        items: ["Outdoor clothing brands", "Cameras & video equipment", "Outdoor technology companies", "Licensed falconry exhibitions", "Cultural & sporting organisations", "Advertising & influencer agencies"],
      },
    ],
    notAcceptedTitle: "What we do not promote",
    notAccepted: [
      "Unlawful wildlife trade or unlicensed wildlife capture",
      "Illegal hunting",
      "Anything that causes or encourages animal cruelty",
      "Products with unverified health or performance claims",
    ],
    marketsTitle: "Markets",
    marketsBody:
      "Proposals are welcome from businesses in the Gulf, the wider Middle East and North Africa, South Asia and beyond. All commercial activity remains subject to applicable local advertising, wildlife, trade and payment regulations.",
  },

  packages: {
    hero: {
      eyebrow: "Partnership packages",
      title: "Choose a starting point",
      intro:
        "Each package is a starting framework. Pricing is tailored to deliverables, timing and usage rights, and is agreed by email before any work begins.",
    },
    popular: "Most balanced",
    from: "From {price}",
    quoteNote: "Pricing on request",
    includes: "Includes",
    items: {
      starter: {
        name: "Starter Partnership",
        tagline: "A focused first campaign.",
        deliverables: ["One sponsored Reel", "Paid partnership disclosure", "Agreed brand messaging", "Basic performance report"],
      },
      showcase: {
        name: "Product Showcase",
        tagline: "Built around one product.",
        deliverables: ["One dedicated product demonstration", "One supporting Story", "Product-focused content", "Campaign performance summary"],
      },
      growth: {
        name: "Growth Partnership",
        tagline: "Repeated visibility across formats.",
        deliverables: ["Two sponsored Reels", "Two sponsored Stories", "Coordinated publishing schedule", "Campaign reporting"],
      },
      ambassador: {
        name: "Brand Ambassador Partnership",
        tagline: "A long-term, monthly relationship.",
        deliverables: [
          "Four sponsored Reels",
          "Four sponsored Stories",
          "Monthly content planning",
          "Agreed publication schedule",
          "Monthly performance reporting",
          "Long-term relationship opportunities",
        ],
      },
      custom: {
        name: "Custom Partnership",
        tagline: "Designed around your brief.",
        deliverables: ["Tailored content strategy", "Negotiated deliverables", "Optional advertising rights", "Flexible campaign scheduling"],
      },
    } as Record<string, { name: string; tagline: string; deliverables: string[] }>,
    termsTitle: "Good to know",
    terms: [
      "Pricing is negotiated through the official business email only.",
      "Views, reach, sales and conversions cannot be guaranteed.",
      "Advertising usage rights are optional and require a separate written agreement.",
      "All commercial terms are confirmed in writing before production begins.",
    ],
  },

  portfolio: {
    hero: {
      eyebrow: "Portfolio",
      title: "Original falconry Reels",
      intro:
        "Public Reels from the official Facebook profile, with rounded view counts as displayed on Facebook. Results vary from Reel to Reel; these examples show potential, not guaranteed campaign performance.",
    },
    cardTitle: "Portfolio Reel {n}",
    displayedViews: "Displayed views",
    viewsValue: "≈ {value}",
    loadPreview: "Load Facebook preview",
    previewNotice:
      "The preview is provided by Facebook. Loading it connects your browser to Facebook, which may set its own cookies.",
    previewFallback: "If the preview does not appear, the Reel may not allow embedding. Use “Watch on Facebook” instead.",
    previewTitle: "Facebook Reel preview",
    thumbnailNote: "Authorised thumbnail to be added",
    categories: {
      falconCare: "Falcon care",
      training: "Training",
      equipment: "Equipment",
      technology: "Technology",
      heritage: "Heritage",
      outdoor: "Outdoor",
    } as Record<string, string>,
    moreTitle: "More on Facebook",
    moreBody: "The full catalogue of Reels is available on the official Facebook profile.",
  },

  caseStudies: {
    hero: {
      eyebrow: "Case studies",
      title: "Verified performance, reported honestly",
      intro:
        "Case studies are published only when they are backed by platform analytics. No fictional clients, logos or testimonials appear on this website.",
    },
    organicBadge: "Organic content — not a paid campaign",
    sponsoredBadge: "Sponsored campaign",
    items: {
      "organic-reel-2026-11": {
        title: "International Organic Reel Performance",
        summary:
          "A falconry Reel published on {featuredDate} travelled well beyond the existing follower base, reaching {featuredViewers} individual viewers across the Middle East, North Africa and South Asia.",
        organicNotice:
          "This was organic content performance. It was not a sponsored post or a paid advertising campaign, and no advertising spend was involved.",
        overviewTitle: "Overview",
        overview: [
          "The Reel was published on {featuredDate} as part of the regular content schedule.",
          "Facebook reports approximately {featuredViews} views from {featuredViewers} individual viewers, with {featuredNonFollower} of viewers not following the profile.",
        ],
        audienceTitle: "Where the audience came from",
        audienceBody:
          "The audience mix differed from the profile's lifetime pattern: Libya, Syria and Egypt together accounted for {featuredNAL} of viewers, alongside India and Pakistan.",
        insightsTitle: "Commercial insights",
        insights: [
          "Strong non-follower discovery means sponsored Reels can reach people who have never seen the profile before.",
          "A single Reel can attract a markedly different country mix — useful for brands targeting North Africa and the Levant.",
          "An average of {featuredSec} seconds watched ({featuredPctWatched} of the Reel) gives a product demonstration meaningful screen time when it is placed early.",
          "Viral performance like this is not typical and is not a forecast for sponsored content.",
        ],
      },
    } as Record<
      string,
      {
        title: string;
        summary: string;
        organicNotice: string;
        overviewTitle: string;
        overview: string[];
        audienceTitle: string;
        audienceBody: string;
        insightsTitle: string;
        insights: string[];
      }
    >,
    metricsTitle: "Recorded metrics",
    metricLabels: {
      views: "Facebook views",
      viewers: "Individual viewers",
      engagement: "Engagement",
      qualifiedViews: "Qualified views",
      avgWatchTime: "Average watch time",
      avgPctWatched: "Average percentage watched",
      nonFollowerViewers: "Non-follower viewers",
      comments: "Comments",
      shares: "Shares",
    } as Record<string, string>,
    countriesTitle: "Audience countries",
    templateTitle: "Future sponsored campaign reports",
    templateIntro:
      "When brands give permission, completed sponsored campaigns will be published here using the same verified format:",
    templateFields: [
      "Campaign objective and target markets",
      "Deliverables and publication dates",
      "Views, viewers and engagement from platform analytics",
      "Watch time and audience countries",
      "Link clicks or offer codes, where the platform or brand provides them",
      "What we learned and recommendations",
    ],
  },

  howWeWork: {
    hero: {
      eyebrow: "Brand collaboration process",
      title: "A clear, ten-stage process",
      intro: "Transparent from the first email to renewal, with every commercial term agreed in writing.",
    },
    stages: [
      { title: "Sponsorship inquiry", body: "You email your brief, product details and target markets to the official business address." },
      { title: "Brand suitability review", body: "We review the brand and confirm that the product is legitimate, lawful and relevant to falconers." },
      { title: "Objectives & audience", body: "We discuss campaign objectives, target audience, markets and key messages." },
      { title: "Deliverables, pricing & rights", body: "We agree content deliverables, pricing, timing and any advertising usage rights." },
      { title: "Written confirmation", body: "Commercial terms are confirmed in writing before production starts." },
      { title: "Original production", body: "Original content is produced around your product or service." },
      { title: "Claims & disclosure review", body: "Factual product claims and the required sponsorship disclosures are checked before publishing." },
      { title: "Approved publication", body: "The approved content is published using applicable branded content tools." },
      { title: "Performance reporting", body: "You receive a report based on the platform's analytics for the agreed period." },
      { title: "Renewal evaluation", body: "Together we review results and evaluate opportunities for future campaigns." },
    ],
    legalTitle: "Laws and platform policies",
    legalBody:
      "All commercial agreements are subject to applicable laws — including advertising, consumer protection, wildlife and trade regulations — and to Meta's platform policies, including its branded content policies.",
  },

  faq: {
    hero: {
      eyebrow: "Frequently asked questions",
      title: "Answers for brands and agencies",
      intro: "Can't find what you need? Email the partnerships team directly.",
    },
    items: [
      {
        q: "How can my company sponsor Ejaz Hussain Falconry?",
        a: "Email ejazhussainfalconry@gmail.com with your company name, product, target markets, preferred format and timeline. You can also use the inquiry builder on the Contact page to prepare a complete email.",
      },
      {
        q: "What types of businesses can collaborate?",
        a: "Legitimate businesses relevant to falconers: GPS and telemetry companies, falconry equipment manufacturers, avian veterinary and falcon-care businesses, outdoor clothing and camera brands, licensed exhibitions, cultural organisations and advertising agencies.",
      },
      {
        q: "Can you create Arabic and English sponsored content?",
        a: "Briefs and proposals are welcome in Arabic and English. The language approach for each piece of content — captions, on-screen text or narration — is agreed during campaign planning.",
      },
      {
        q: "What sponsorship services are available?",
        a: "Sponsored Reels, product demonstrations, equipment reviews, sponsored Stories, educational campaigns, brand ambassador partnerships, partnership advertisements, exhibition and event coverage, and custom campaigns.",
      },
      {
        q: "How much does a sponsored Reel cost?",
        a: "Pricing depends on deliverables, production requirements, timing and any advertising usage rights. A fixed rate card is not published; send your brief by email to receive a quote.",
      },
      {
        q: "Can you review our falconry equipment?",
        a: "Yes, if the product is lawful and relevant. Reviews are balanced and transparent — strengths and limitations are both covered, and the commercial relationship is always disclosed.",
      },
      {
        q: "Can brands send products for review?",
        a: "Yes, after the product has been discussed and accepted by email. Shipping details are shared privately only once a collaboration is agreed. Receiving a product does not guarantee a positive review or publication, and gifted products are disclosed.",
      },
      {
        q: "Do you offer monthly partnerships?",
        a: "Yes. The Brand Ambassador Partnership includes four sponsored Reels and four Stories per month with monthly planning and reporting. Custom monthly arrangements are also possible.",
      },
      {
        q: "Can we advertise using sponsored creator content?",
        a: "Possibly. Running creator content as paid advertising — for example through Meta's partnership ads — requires a separate written agreement that defines duration, markets and permitted edits, and each piece of content is approved individually.",
      },
      {
        q: "Can you guarantee views or sales?",
        a: "No. Past performance is shown for transparency, but views, reach, sales and conversions depend on many factors and cannot be guaranteed. Ordinary Reels perform very differently from viral ones.",
      },
      {
        q: "Do you provide campaign analytics?",
        a: "Yes. Every package includes a performance report or summary based on the platform's own analytics, such as views, engagement and audience countries for the agreed period.",
      },
      {
        q: "How do you disclose paid partnerships?",
        a: "Sponsored content is published with Meta's paid partnership label where the content is eligible, and disclosed clearly in the content or caption. Gifted products and other commercial relationships are disclosed too.",
      },
      {
        q: "Which countries can you work with?",
        a: "Businesses worldwide are welcome, with particular interest in the Gulf, the wider Middle East and North Africa, and South Asia. Every collaboration must comply with the advertising, wildlife, trade and payment rules that apply to it.",
      },
      {
        q: "Can an advertising agency request a media kit?",
        a: "Yes. The full media kit is public at the Media Kit page and can be printed or saved as a PDF. Agencies can also email for a tailored briefing.",
      },
      {
        q: "What is the official business contact?",
        a: "ejazhussainfalconry@gmail.com is the only official business contact. Ejaz Hussain Falconry does not take business inquiries by phone, WhatsApp or personal email.",
      },
      {
        q: "Do you work with veterinary and falcon-care businesses?",
        a: "Yes. Professional avian veterinary services, responsible care products, bird-health monitoring technology and lawful, scientifically supported nutrition products are welcome. Health claims must be accurate and supportable.",
      },
    ],
  },

  contact: {
    hero: {
      eyebrow: "Contact",
      title: "Start a partnership conversation",
      intro: "Business inquiries only. Choose a ready-made email below or build a complete brief in the inquiry builder.",
    },
    quickTitle: "Quick email templates",
    quickIntro: "Each button opens your email app with a prepared subject and outline.",
    types: {
      general: {
        label: "General sponsorship inquiry",
        subject: "Sponsorship inquiry — Ejaz Hussain Falconry",
        body: "Hello Ejaz Hussain Falconry team,\n\nWe are interested in a sponsorship partnership.\n\nCompany:\nWebsite:\nProduct or service:\nTarget markets:\nPreferred timeline:\n\nKind regards,",
      },
      demo: {
        label: "Product demonstration request",
        subject: "Product demonstration request — Ejaz Hussain Falconry",
        body: "Hello Ejaz Hussain Falconry team,\n\nWe would like to request a product demonstration.\n\nCompany:\nProduct:\nKey features to demonstrate:\nTarget markets:\nPreferred timeline:\n\nKind regards,",
      },
      review: {
        label: "Equipment review request",
        subject: "Equipment review request — Ejaz Hussain Falconry",
        body: "Hello Ejaz Hussain Falconry team,\n\nWe would like to request a review of our equipment.\n\nCompany:\nProduct:\nProduct website:\nTarget markets:\n\nWe understand reviews are balanced and that the commercial relationship will be disclosed.\n\nKind regards,",
      },
      ambassador: {
        label: "Brand ambassador inquiry",
        subject: "Brand ambassador inquiry — Ejaz Hussain Falconry",
        body: "Hello Ejaz Hussain Falconry team,\n\nWe are interested in a long-term brand ambassador partnership.\n\nCompany:\nProducts:\nTarget markets:\nProposed duration:\n\nKind regards,",
      },
      agency: {
        label: "Advertising agency inquiry",
        subject: "Agency inquiry — Ejaz Hussain Falconry",
        body: "Hello Ejaz Hussain Falconry team,\n\nWe are an advertising / influencer marketing agency.\n\nAgency:\nClient (if it can be shared):\nCampaign objective:\nTarget markets:\nTimeline:\n\nKind regards,",
      },
      mediaKit: {
        label: "Media kit request",
        subject: "Media kit request — Ejaz Hussain Falconry",
        body: "Hello Ejaz Hussain Falconry team,\n\nPlease share your latest media kit and partnership information.\n\nCompany:\nWebsite:\nArea of interest:\n\nKind regards,",
      },
    } as Record<string, { label: string; subject: string; body: string }>,
    builder: {
      title: "Sponsorship inquiry builder",
      intro:
        "Fill in any fields you like — all are optional. Your details stay in your browser: nothing is sent or stored by this website. You review and send the email yourself.",
      fields: {
        fullName: "Full name",
        company: "Company name",
        website: "Business website",
        email: "Business email",
        country: "Country",
        category: "Product or service category",
        campaignType: "Campaign type",
        budget: "Estimated budget",
        timeline: "Campaign timeline",
        details: "Proposal details",
      },
      placeholders: {
        website: "https://",
        email: "name@company.com",
        details: "Product, objectives, target markets, key messages…",
      },
      selectPlaceholder: "Select…",
      categoryOptions: [
        "GPS / telemetry technology",
        "Falconry equipment",
        "Falcon care / veterinary",
        "Outdoor clothing",
        "Cameras & video",
        "Outdoor technology",
        "Exhibition / event",
        "Agency (multiple clients)",
        "Other",
      ],
      campaignOptions: [
        "Starter Partnership",
        "Product Showcase",
        "Growth Partnership",
        "Brand Ambassador Partnership",
        "Custom Partnership",
        "Equipment review",
        "Not sure yet",
      ],
      budgetOptions: ["Under USD 1,000", "USD 1,000 – 5,000", "USD 5,000 – 15,000", "Over USD 15,000", "To be discussed"],
      timelineOptions: ["As soon as possible", "Within 1 month", "1–3 months", "3–6 months", "Flexible"],
      open: "Open Email Draft",
      copy: "Copy Inquiry",
      copied: "Inquiry copied. Paste it into an email to ejazhussainfalconry@gmail.com.",
      copyFailed: "Copy was blocked by your browser. Select the text below and copy it manually.",
      opened: "Your email app should now open with the draft. Please review it and press send — nothing has been sent yet.",
      notSentNote: "This builder does not send anything automatically.",
      previewTitle: "Inquiry preview",
      charCount: "{n} / {max} characters",
      errors: {
        email: "Please enter a valid email address, or leave the field empty.",
        website: "Please enter a full website address starting with http:// or https://, or leave it empty.",
        tooLong: "Please shorten this field.",
        summary: "Please fix the highlighted fields.",
      },
      emailSubject: "Sponsorship inquiry — {company}",
      emailSubjectFallback: "Sponsorship inquiry — Ejaz Hussain Falconry",
      emailIntro: "Hello Ejaz Hussain Falconry team,\n\nPlease find our sponsorship inquiry below.",
      emailOutro: "Kind regards,",
      noJs: "JavaScript is turned off. Use the quick email templates above, or email ejazhussainfalconry@gmail.com directly.",
      sensitiveNote: "Please do not include passwords, bank details, ID numbers or other sensitive information.",
    },
    sidebarTitle: "Before you write",
    sidebar: [
      "Business inquiries only — no phone, WhatsApp or Messenger contact is offered.",
      "Include your product, target markets and timeline for a faster reply.",
      "Pricing and commercial terms are agreed in writing by email.",
    ],
  },

  photos: {
    ejazWhiteFalcon: {
      alt: "Ejaz Hussain holding a white falcon",
      caption: "Ejaz Hussain with a white falcon.",
    },
    ejazFalconEmbrace: {
      alt: "Ejaz Hussain holding a falcon close, wearing a falconry glove",
      caption: "Ejaz Hussain with one of his falcons.",
    },
    ejazFalconEvent: {
      alt: "Ejaz Hussain at an event with a falcon on his glove",
      caption: "Handling a falcon at a falconry event.",
    },
    falconTrackingTransmitter: {
      alt: "A falcon facing the camera, fitted with a blue tracking transmitter",
      caption: "A falcon fitted with a tracking transmitter.",
    },
    falconTransmitterProfile: {
      alt: "A dark falcon in profile on open ground, with a blue tracking transmitter visible on its back",
      caption: "Tracking equipment in real use — the kind of product a demonstration can show.",
    },
    falconDesertSky: {
      alt: "A falcon standing in the open desert under a clear blue sky",
      caption: "In the open desert.",
    },
    falconBathing: {
      alt: "A falcon standing in a shallow dish of water to bathe",
      caption: "Bathing — part of everyday falcon care.",
    },
  } as Record<string, { alt: string; caption: string }>,
  field: {
    title: "From the field",
    intro: "Photographs from Ejaz Hussain's own falconry work.",
  },

  footer: {
    tagline: "Falconry digital media, sponsored content and international brand partnerships.",
    explore: "Explore",
    partner: "Partner",
    policies: "Policies",
    contactTitle: "Business inquiries",
    statsNote:
      "Statistics are historical figures from Facebook reporting for the dates shown. No views, reach or sales are guaranteed.",
    rights: "© {year} Ejaz Hussain Falconry. All rights reserved.",
    artNote: "Photographs © Ejaz Hussain Falconry. Illustrations are original artwork.",
  },

  notFound: {
    title: "Page not found",
    body: "The page you are looking for does not exist or has moved.",
    home: "Back to home",
  },

  seo: {
    home: {
      title: "Falconry Sponsorship & Brand Partnerships",
      description:
        "Partner with Ejaz Hussain Falconry: {followers} Facebook followers, sponsored falconry Reels, product demonstrations and an official media kit for international brands.",
    },
    about: {
      title: "About Ejaz Hussain — Falconry Content Creator",
      description:
        "Meet Ejaz Hussain, the digital creator behind Ejaz Hussain Falconry. Mission, vision, content philosophy and responsible falconry principles.",
    },
    audience: {
      title: "Audience & Analytics",
      description:
        "Verified Facebook audience data for Ejaz Hussain Falconry: followers, views, engagement, countries and age groups, each with its reporting date.",
    },
    mediaKit: {
      title: "Official Media Kit",
      description:
        "The official Ejaz Hussain Falconry media kit: verified statistics, audience demographics, advertising services, portfolio and business contact. Printable PDF.",
    },
    sponsorships: {
      title: "Falconry Sponsorship Opportunities",
      description:
        "Sponsored Reels, product demonstrations, equipment reviews, Stories and ambassador partnerships for falconry equipment, GPS and falcon-care brands.",
    },
    packages: {
      title: "Partnership Packages",
      description:
        "Starter, Product Showcase, Growth, Brand Ambassador and Custom sponsorship packages from Ejaz Hussain Falconry. Request a quote by email.",
    },
    portfolio: {
      title: "Falconry Reels Portfolio",
      description:
        "Selected public falconry Reels by Ejaz Hussain with displayed view counts of up to approximately {topPortfolioViews} views each.",
    },
    caseStudies: {
      title: "Case Studies",
      description:
        "Verified case study: an organic falconry Reel that reached {featuredViewers} individual viewers across the Middle East, North Africa and South Asia.",
    },
    howWeWork: {
      title: "Brand Collaboration Process",
      description:
        "How sponsorships with Ejaz Hussain Falconry work — ten transparent stages from inquiry and written agreement to disclosure and reporting.",
    },
    faq: {
      title: "Sponsorship FAQ",
      description:
        "Answers about sponsoring Ejaz Hussain Falconry: pricing, product reviews, disclosure, analytics, advertising rights and the official contact.",
    },
    contact: {
      title: "Contact for Sponsorships",
      description:
        "Send a sponsorship inquiry to Ejaz Hussain Falconry at ejazhussainfalconry@gmail.com, or build a complete brief with the inquiry builder.",
    },
    privacy: {
      title: "Privacy Policy",
      description: "How the Ejaz Hussain Falconry website handles information: no tracking, no cookies and no server-side forms.",
    },
    terms: {
      title: "Terms of Use",
      description: "Terms of use for the Ejaz Hussain Falconry website, including historical statistics and commercial agreements.",
    },
    advertisingDisclosure: {
      title: "Advertising Disclosure",
      description:
        "How Ejaz Hussain Falconry discloses paid partnerships, gifted products and commercial relationships, and protects editorial integrity.",
    },
    responsibleFalconry: {
      title: "Responsible Falconry Policy",
      description:
        "Ejaz Hussain Falconry's commitments to animal welfare, lawful falconry, veterinary care and zero tolerance for illegal wildlife trade.",
    },
  },
};

export type Dictionary = typeof en;
