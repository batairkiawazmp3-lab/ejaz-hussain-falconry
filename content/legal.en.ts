/**
 * LEGAL & POLICY DRAFTS — ENGLISH
 * ---------------------------------------------------------------------------
 * DRAFTS FOR OWNER REVIEW. These texts describe how this website actually
 * works (no cookies, no analytics, no server-side forms). If you add analytics,
 * a form service or other features, update the Privacy Policy first.
 * Consider having a qualified lawyer review them before relying on them.
 *
 * {email} is replaced with the official business email.
 */

export type LegalSection = { heading: string; paragraphs?: string[]; list?: string[] };
export type LegalDoc = { title: string; intro: string[]; sections: LegalSection[] };
export type LegalKey = "privacy" | "terms" | "advertisingDisclosure" | "responsibleFalconry";

/** Date shown as "Last updated" on all four documents. */
export const legalLastUpdated = "2026-12-01";

export const legalEn: Record<LegalKey, LegalDoc> = {
  privacy: {
    title: "Privacy Policy",
    intro: [
      "This policy explains how the Ejaz Hussain Falconry website handles information. The website is a public media kit and sponsorship information site. It is designed to collect as little information as possible.",
    ],
    sections: [
      {
        heading: "Summary",
        list: [
          "No user accounts, registration or payments.",
          "No cookies set by this website.",
          "No analytics, advertising pixels or tracking scripts.",
          "No forms that send or store your information on a server.",
          "Business inquiries are made by email, which you send yourself.",
        ],
      },
      {
        heading: "The sponsorship inquiry builder",
        paragraphs: [
          "The inquiry builder on the Contact page runs entirely in your web browser. The details you type are used only to prepare an email draft or text that you can copy. They are not transmitted to or stored by this website.",
          "When you choose “Open Email Draft”, your device's email application opens with a draft addressed to {email}. Nothing is sent until you press send in your email application.",
        ],
      },
      {
        heading: "Email communications",
        paragraphs: [
          "If you email {email}, your message and contact details are received through Google's Gmail service and are used to respond to your inquiry and to manage any resulting business relationship. Please do not send passwords, bank details, identification numbers or other sensitive information.",
          "Business correspondence is kept only for as long as it is reasonably needed for the inquiry, any resulting agreement and related record-keeping. You can ask for your correspondence to be deleted by emailing {email}, unless it must be kept for an ongoing agreement or a legal reason.",
        ],
      },
      {
        heading: "Facebook links and optional previews",
        paragraphs: [
          "This website links to the official Facebook profile and to public Facebook Reels. When you follow those links, Facebook's own privacy policy applies.",
          "Portfolio cards may offer a “Load Facebook preview” button. Facebook's player is only loaded if you choose it. Once loaded, your browser connects to Facebook, which may collect information and set cookies under its own policies.",
        ],
      },
      {
        heading: "Website hosting",
        paragraphs: [
          "Like any website, the hosting provider (for example Vercel) processes technical information such as IP addresses, browser type and requested pages in server logs. This is needed to deliver the website securely and reliably. The website owner does not use these logs to identify or profile visitors.",
        ],
      },
      {
        heading: "Children",
        paragraphs: ["This website is intended for businesses and advertisers. It is not directed at children."],
      },
      {
        heading: "Changes and contact",
        paragraphs: [
          "If the website's features change — for example if privacy-compliant analytics are added with the owner's approval — this policy will be updated first. Questions about privacy can be sent to {email}.",
        ],
      },
    ],
  },

  terms: {
    title: "Terms of Use",
    intro: [
      "By using the Ejaz Hussain Falconry website you agree to these terms. If you do not agree, please do not use the website.",
    ],
    sections: [
      {
        heading: "Purpose of the website",
        paragraphs: [
          "The website provides information for businesses, agencies and organisations interested in sponsorship and advertising partnerships with Ejaz Hussain Falconry. It is not a shop and does not accept orders or payments.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "The website's text, design, original illustrations, brand name and identity belong to Ejaz Hussain Falconry unless stated otherwise. Facebook Reels remain subject to their original rights. You may share links to the website and print or save the media kit for evaluating a partnership. Any other reproduction requires written permission.",
        ],
      },
      {
        heading: "Accuracy of historical statistics",
        paragraphs: [
          "Statistics are taken from Facebook's public profile display and Creator Dashboard for the specific dates and periods shown next to each figure. They are historical, not real-time, and may later change. Views are not unique viewers, and calculated ratios are labelled as such.",
        ],
      },
      {
        heading: "No guaranteed advertising performance",
        paragraphs: [
          "Past performance does not guarantee future results. Ejaz Hussain Falconry does not guarantee any number of views, reach, engagement, followers, clicks, sales or conversions for any sponsored content or campaign.",
        ],
      },
      {
        heading: "Separate written commercial agreements",
        paragraphs: [
          "Nothing on this website is an offer capable of acceptance or a binding commitment. Packages describe possible deliverables only. Every collaboration — including pricing, deliverables, timelines, disclosure, usage rights and payment terms — is governed by a separate written agreement.",
        ],
      },
      {
        heading: "External links",
        paragraphs: [
          "The website links to external services such as Facebook. Ejaz Hussain Falconry is not responsible for the content, availability or privacy practices of external websites.",
        ],
      },
      {
        heading: "Limitations relating to website information",
        paragraphs: [
          "Information on this website is provided for general business information in good faith. To the extent permitted by applicable law, Ejaz Hussain Falconry is not liable for decisions made solely on the basis of website information without a written agreement.",
        ],
      },
      {
        heading: "Acceptable use",
        paragraphs: [
          "Do not misuse the website, attempt to disrupt it, or use the business email for spam, unlawful offers or the promotion of illegal wildlife trade.",
        ],
      },
      {
        heading: "Changes and contact",
        paragraphs: ["These terms may be updated. Questions can be sent to {email}."],
      },
    ],
  },

  advertisingDisclosure: {
    title: "Advertising Disclosure",
    intro: [
      "Ejaz Hussain Falconry is a commercial media brand. This page explains how commercial relationships are disclosed so viewers and partners always know where they stand.",
    ],
    sections: [
      {
        heading: "Paid partnerships",
        paragraphs: [
          "When a brand pays for content, the content is disclosed as a paid partnership. On Facebook, Meta's branded content tools and “Paid partnership” label are used where the content and accounts are eligible, together with clear wording in the content or caption where appropriate.",
        ],
      },
      {
        heading: "Sponsored product demonstrations",
        paragraphs: [
          "Sponsored demonstrations show products in genuine use. Factual claims about a product are checked with the brand before publication, and unverified health, safety or performance claims are not made.",
        ],
      },
      {
        heading: "Gifted products",
        paragraphs: [
          "Products received free of charge are disclosed as gifted, even if no payment is made. Receiving a product does not guarantee publication or a positive review.",
        ],
      },
      {
        heading: "Other commercial relationships",
        paragraphs: [
          "Long-term ambassador agreements, affiliate arrangements, event invitations or any other material connection with a brand are disclosed whenever related content is published.",
        ],
      },
      {
        heading: "Editorial integrity",
        paragraphs: [
          "Sponsors pay for visibility and production, not for opinions. Reviews remain balanced and honest, and material limitations will not be concealed. Brands may review factual accuracy before publication but cannot require false or misleading statements.",
        ],
      },
      {
        heading: "Advertising rights and individual permissions",
        paragraphs: [
          "Publishing sponsored content on Ejaz Hussain's profile does not automatically allow a brand to use that content in its own advertising. Partnership ads and any other advertising use require a separate written agreement and individual approval for each piece of content, specifying duration, markets and permitted edits.",
        ],
      },
      {
        heading: "Website statistics",
        paragraphs: [
          "Audience statistics on this website are historical figures with their dates shown. They are presented to help advertisers make informed decisions, not as a promise of results.",
        ],
      },
    ],
  },

  responsibleFalconry: {
    title: "Responsible Falconry Policy",
    intro: [
      "Falconry is a living heritage that depends on the welfare of the birds and respect for wildlife law. These principles apply to all content and all commercial partnerships of Ejaz Hussain Falconry.",
    ],
    sections: [
      {
        heading: "Animal welfare",
        paragraphs: [
          "The health and wellbeing of every bird comes before any content, campaign or deadline. Filming will be stopped or changed if a bird appears stressed, unwell or at risk.",
        ],
      },
      {
        heading: "Lawful falconry",
        paragraphs: [
          "Content is intended to reflect lawful falconry practice. Partners and their products must also be lawful in the markets where they are promoted.",
        ],
      },
      {
        heading: "Responsible captive bird care",
        paragraphs: [
          "Content aims to promote appropriate housing, handling, diet, transport and equipment for captive birds, and responsible ownership.",
        ],
      },
      {
        heading: "Veterinary guidance",
        paragraphs: [
          "Health-related content is not a substitute for professional veterinary advice. Viewers are encouraged to consult a qualified avian veterinarian where required. Health and nutrition products must be lawful and supported by credible evidence.",
        ],
      },
      {
        heading: "What is never supported",
        list: [
          "Illegal wildlife trade, including the illegal sale or smuggling of birds of prey.",
          "Illegal or unlicensed capture of wild birds.",
          "Illegal hunting or the hunting of protected species.",
          "Any form of animal cruelty or practice that causes unnecessary suffering.",
        ],
      },
      {
        heading: "Compliance with wildlife regulations",
        paragraphs: [
          "Ejaz Hussain Falconry aims to comply with the wildlife, animal welfare and trade regulations that apply to its content and partnerships, including rules on protected species. This policy is a statement of principles; it is not a certification or a licence.",
        ],
      },
      {
        heading: "Partners",
        paragraphs: [
          "Sponsorship proposals that conflict with this policy will be declined. Concerns about any content can be reported to {email}.",
        ],
      },
    ],
  },
};
