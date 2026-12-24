/**
 * Home page content. Every figure, price, link and quote here comes from the live
 * site (the previous home page, content/site.ts) or the redesign research brief.
 * Do not add claims that are not in those sources.
 */

const up = "/wp-content/uploads";

export const cost = {
  example: "Example: IFZA business licence, 1 visa, 1 year",
  authority: 18400,
  ours: 1000,
  total: 19400,
  source: "Example: IFZA business licence, 1 visa, 1 year. Published price list, last updated October 2026.",
  points: [
    { label: "Free zone licence, no visa", value: "from AED 4,999" },
    { label: "Dubai mainland, one visa", value: "about AED 19,990" },
    { label: "Each additional visa", value: "AED 3,300 to 6,000" },
  ],
};

export const jurisdictions = [
  {
    key: "mainland",
    name: "Mainland",
    line: "Trade anywhere in the UAE and take on government work",
    fact: "2,500+ activities",
    href: "/business-setup-in-dubai-mainland/",
  },
  {
    key: "freezone",
    name: "Free zone",
    line: "Full ownership with a flexi desk instead of an office",
    fact: "1,500+ activities",
    href: "/business-setup-in-uae-freezone/",
  },
  {
    key: "offshore",
    name: "Offshore",
    line: "Hold investments and trade outside the UAE",
    fact: "No office required",
    href: "/offshore-company-formation-in-uae/",
  },
] as const;

/** Rows taken from the comparison table on the live home page. */
export const comparison: { label: string; values: [string, string, string] }[] = [
  {
    label: "Ownership",
    values: [
      "100% foreign ownership (in some business licences a UAE national is required as agent only)",
      "Expat can hold 100% of the shares. No UAE national is required.",
      "Expat can hold 100% of the shares.",
    ],
  },
  {
    label: "Office",
    values: [
      "Office space, actual or virtual, is required to start the company and operate a bank account.",
      "Flexi desk space, generally allotted by the free zone itself.",
      "No office space required in the UAE.",
    ],
  },
  {
    label: "Visas",
    values: [
      "Employment visas based on business need, without a space limit.",
      "Residence visas based on office size and the licence package.",
      "Residence visas are not granted.",
    ],
  },
  { label: "Timeline", values: ["7 to 14 days", "3 to 7 days", "5 to 10 days"] },
  { label: "Setup cost", values: ["High", "Medium", "Low"] },
  {
    label: "Bank account",
    values: [
      "Easy to open regardless of activity",
      "A bit more difficult to open",
      "Difficult to open",
    ],
  },
];

export const services = [
  {
    title: "Business establishment",
    text: "Mainland, free zone and offshore formation, from choosing the activity to the issued licence, with the regulatory steps handled for you.",
    href: "/dubai/",
    image: "/assets/images/services/establishment.jpg",
  },
  {
    title: "Bank account opening",
    text: "Corporate and personal accounts with UAE banks. We prepare the file, match you to the bank and follow it to approval.",
    href: "/business-banking-solutions/",
    image: "/assets/images/services/bank-account.jpg",
  },
  {
    title: "Accounting and bookkeeping",
    text: "Bookkeeping and accounts kept to UAE requirements, so your records are ready for VAT, corporate tax and the bank.",
    href: "/accounting-bookkeeping/",
    image: "/assets/images/services/accounting.jpg",
  },
  {
    title: "VAT compliance",
    text: "VAT registration, returns and guidance on the rules that apply to your business, so you meet every legal requirement.",
    href: "/taxation-compliance/",
    image: "/assets/images/services/vat.jpg",
  },
  {
    title: "Corporate tax advisory",
    text: "Registration, returns and advice from an FTA-approved tax agent, including Small Business Relief where it applies.",
    href: "/taxation-compliance/",
    image: "/assets/images/services/corporate-tax.jpg",
  },
  {
    title: "PRO services",
    text: "Government documents, approvals and paperwork handled by our PRO team, so you can focus on running the business.",
    href: "/contact/",
    image: "/assets/images/services/pro.jpg",
  },
];

export const packages = [
  {
    name: "Ajman Nu Venture",
    price: 4999,
    visas: "No visa",
    features: ["Business licence", "MOA and AOA", "100% foreign ownership", "Flexi desk", "Free tax and VAT session", "Dedicated manager"],
  },
  {
    name: "Rakez Freezone",
    price: 12010,
    visas: "1 visa",
    features: ["Business licence", "1 visa", "MOA and AOA drafting", "100% foreign ownership", "Flexi desk", "Free tax and VAT session"],
  },
  {
    name: "Dubai Freezone",
    price: 12900,
    visas: "No visa",
    features: ["Licence included", "MOA and AOA provided", "Full foreign ownership", "Flexible desk option", "Free tax and VAT session", "Personal account manager"],
  },
  {
    name: "Dubai Mainland",
    price: 19990,
    visas: "1 visa",
    features: ["Business licence", "1 visa included", "MOA and AOA", "100% foreign ownership", "Free tax and VAT session", "Dedicated manager"],
  },
];

/**
 * The packages side by side, one value per package in the order above. Read straight off each
 * package's feature list: true when it is listed, false when that package does not list it,
 * text where the listing words it differently.
 */
export const packageCompare: { label: string; values: (boolean | string)[] }[] = [
  { label: "Visas included", values: ["None", "1 visa", "None", "1 visa"] },
  { label: "Business licence", values: [true, true, true, true] },
  { label: "MOA and AOA", values: [true, "Drafting included", true, true] },
  { label: "100% foreign ownership", values: [true, true, true, true] },
  { label: "Flexi desk", values: [true, true, "Option", false] },
  { label: "Free tax and VAT session", values: [true, true, true, true] },
  { label: "Dedicated account manager", values: [true, false, true, true] },
];

export const steps: { title: string; text?: string }[] = [
  { title: "Choose your business activity" },
  { title: "Take initial approvals" },
  { title: "Apply for external approvals, if required" },
  { title: "Reserve the trade name", text: "Submit the name on the DED portal. It must be unique and follow the trade name policy." },
  { title: "Sign the MOA" },
  { title: "Select office space" },
  { title: "Mainland licence issued" },
  { title: "Apply for visas" },
];

export const proof = {
  lead: { value: 1439, suffix: "+", label: "companies formed" },
  /**
   * n/suffix count up; text is the line under the label; icon picks the tile's drawing.
   * The ten years of experience are told once, in the statement section above, not here.
   */
  more: [
    { value: "2,156+", n: 2156, pre: "", suffix: "+", label: "accounts opened", text: "Corporate and personal accounts with UAE banks.", icon: "bank" },
    { value: "94%", n: 94, pre: "", suffix: "%", label: "account opening approval", text: "We prepare the file and match you to the right bank.", icon: "approval" },
    { value: "50+", n: 50, pre: "", suffix: "+", label: "nationalities served", text: "Founders from India, Europe, Africa, Asia and beyond.", icon: "globe" },
    { value: "300+", n: 300, pre: "", suffix: "+", label: "corporate tax registrations in 2025", text: "Handled as an FTA approved tax agency, TAN 30008239.", icon: "tax" },
    { value: "15+", n: 15, pre: "", suffix: "+", label: "people in the team", text: "Formation, banking, accounting and tax under one roof.", icon: "team" },
  ] as { value: string; n: number; pre: string; suffix: string; label: string; text: string; icon: "bank" | "approval" | "globe" | "tax" | "team" }[],
  note: "Figures current as at December 2026 and updated quarterly.",
};

export const cases = [
  {
    title: "Corporate bank account for an Iranian petrochemical trader",
    tag: "Banking",
    href: "/corporate-bank-account-opening-in-dubaifor-iranian-petrochemical-trader/",
    image: `${up}/2026/05/Corporate-Bank-Account-Opening-in-Dubai-for-Iranian-Petrochemical-Trader.png`,
  },
  {
    title: "Corporate bank account for a Cuban entrepreneur",
    tag: "Banking",
    href: "/corporate-bank-account-opening-in-dubai-for-cuban-entrepreneur/",
    image: `${up}/2026/05/Corporate-Bank-Account-Opening-in-Dubai-for-Cuban-Entrepreneur.png`,
  },
  {
    title: "Corporate tax with Small Business Relief",
    tag: "Tax",
    href: "/corporate-tax-optimization-through-small-business-relief/",
    image: `${up}/2026/05/Corporate-Tax-Optimization-Through-Small-Business-Relief.png`,
  },
];

/** One Google review, split into short phrases so each line fits the column. */
export const review = [
  "They helped with everything",
  "from setting up the company",
  "and opening the company and",
  "personal bank accounts to",
  "arranging the visa. The whole",
  "process was smooth, quick,",
  "and hassle-free.",
];

/** Smart tools. Images: the tool's own picture on abcapital.ae where it is a photo, otherwise a related photo from the site. */
export const tools = {
  big: { title: "Business setup cost calculator", text: "Pick the jurisdiction, activity and visas. See the authority fee and our fee on separate lines.", href: "/cost-calculator/", image: `${up}/2025/12/dubai-business-setup-cost-calculator.png` },
  tax: { title: "UAE corporate tax calculator", text: "Work out what you owe at 0% and 9%.", href: "/uae-corporate-tax-calculator/", image: "/assets/images/bg-img-9.png" },
  small: [
    { title: "Mainland or free zone?", kind: "Quiz", text: "Answer a few questions and see which setup suits you.", cta: "Take the quiz", href: "/mainland-vs-free-zone-uae-quiz/", icon: "split", image: "/assets/images/bg-img.jpg" },
    { title: "Business licence finder", kind: "Finder", text: "Find the licence type your business activity needs.", cta: "Find my licence", href: "/which-uae-business-license-do-i-need/", icon: "licence", image: "/assets/images/services/corporate-tax.jpg" },
    { title: "Bank account eligibility", kind: "Checker", text: "Check if your company can open a UAE business account.", cta: "Check now", href: "/uae-business-bank-account-opening-eligibility-checker/", icon: "bank", image: "/assets/images/img-5.jpg" },
    { title: "Golden visa checker", kind: "Quiz", text: "See if you qualify for a UAE Golden Visa.", cta: "Check now", href: "/uae-golden-visa-eligibility-quiz/", icon: "visa", image: `${up}/2025/07/Dubai-1024x1024.jpg` },
    { title: "Corporate tax deadline", kind: "Calculator", text: "Work out your filing deadline from your financial year.", cta: "Find my date", href: "/corporate-tax-deadline-calculator/", icon: "deadline", image: "/assets/images/card-bg-img.jpg" },
    { title: "E-invoicing readiness", kind: "Guide", text: "See what UAE e-invoicing will need from your business.", cta: "Read the guide", href: "/e-invoicing-service-provider-uae/", icon: "invoice", image: `${up}/2026/10/Golden-Hour-Workday-Over-Dubai.webp` },
  ],
};

export const guides = {
  lead: {
    title: "Flexi desk or physical office: what each UAE free zone requires",
    text: "A flexi desk is cheaper and a private office gives more space, but the real difference goes beyond the annual rent.",
    href: "/flexi-desk-vs-physical-office-in-uae-free-zone/",
    image: `${up}/2026/11/Flexi-Desk-vs-Physical-Office-in-UAE-What-Each-UAE-Free-Zone-Actually-Requires-.png`,
  },
  list: [
    { tag: "Tax", title: "Emiratisation deadline, 31 December 2026", href: "/uae-emiratisation-deadline-2026/" },
    { tag: "Company law", title: "DIFC and ADGM companies in 2027", href: "/blog-page/" },
    { tag: "Property", title: "Dubai Shared Accommodation Law 2027", href: "/blog-page/" },
    { tag: "Visas", title: "Golden Visa for teachers in Dubai", href: "/blog-page/" },
    { tag: "Starting up", title: "31 low cost business ideas in Dubai", href: "/blog-page/" },
  ],
  checklist: { title: "UAE business setup checklist, PDF", href: `${up}/2026/05/AB_Capital_Company_Setup_Checklist_2026-2.pdf` },
};

export const faqs: { q: string; a: string[] }[] = [
  {
    q: "What is the difference between mainland, free zone and offshore?",
    a: [
      "Mainland gives access to the whole UAE market with 100% ownership.",
      "A free zone gives 100% ownership with a focus on specific industries and limited access to the local market.",
      "Offshore needs no physical presence in the UAE and keeps ownership confidential, with no local market access.",
      "Choose based on market access, ownership needs and the type of business.",
    ],
  },
  {
    q: "Will my business be subject to UAE corporate tax?",
    a: ["It depends on profit. Profits up to AED 375,000 are taxed at 0%. Profits above AED 375,000 are taxed at 9%."],
  },
  {
    q: "Which banks offer the best corporate accounts in the UAE?",
    a: [
      "We work with banks across the UAE and match you to the ones that suit your business and activity. A corporate account can be opened in as little as 3 business days.",
    ],
  },
  {
    q: "How do I keep my accounts compliant with UAE regulations?",
    a: [
      "Work with an accountant who follows the regulations, keep detailed financial records for at least 5 years, use the guidance published by the FTA and the Central Bank, check for changes regularly, and run internal audits to find gaps early.",
    ],
  },
  {
    q: "Do you offer a free consultation?",
    a: ["Yes. A free consultation explains what your setup needs and what it will cost. We also run workshops on key financial topics."],
  },
  {
    q: "Who leads AB Capital?",
    a: ["AB Capital is led by Bharat Bajaj, an FTA-approved tax agent, with one team handling licensing, banking, tax and compliance."],
  },
];

/** Main menu, as on the abcapital.ae header (same groups, items and links). */
export const nav = [
  {
    label: "Company Formation",
    href: "/dubai/",
    children: [
      { label: "Mainland", href: "/business-setup-in-dubai-mainland/", note: "2,500+ activities" },
      { label: "Freezone", href: "/business-setup-in-uae-freezone/", note: "1,500+ activities" },
      { label: "Offshore", href: "/offshore-company-formation-in-uae/", note: "No office required" },
    ],
  },
  {
    label: "Accounting & Tax",
    children: [
      { label: "Accounting", href: "/accounting-bookkeeping/" },
      { label: "Taxation & Compliance", href: "/taxation-compliance/" },
      { label: "Corporate Regulations & AML/CFT", href: "/corporate-regulations-aml-cft/" },
      { label: "Corporate Tax Deadline Calculator", href: "/corporate-tax-deadline-calculator/" },
      { label: "E-Invoicing Service Provider UAE", href: "/e-invoicing-service-provider-uae/" },
    ],
  },
  {
    label: "Loan & Mortgage",
    children: [
      { label: "Real Estate Advisory Services", href: "/real-estate-advisory-services-uae/" },
      { label: "Business Loan", href: "/business-loan-in-uae/" },
      { label: "Mortgage Advisors", href: "/mpf/" },
    ],
  },
  { label: "Banking", href: "/business-banking-solutions/" },
  {
    label: "PRO Services",
    children: [
      { label: "Financial Projections", href: "/financial-forecast-projections/" },
      { label: "Dubai Customs Formation", href: "/dubai-customs-formation/" },
      { label: "Tax Residency Certificate", href: "/tax-residency-certificate/" },
    ],
  },
  {
    label: "Smart Tools",
    children: [
      { label: "Business License Finder", href: "/which-uae-business-license-do-i-need/" },
      { label: "Mainland vs Free Zone Tool", href: "/mainland-vs-free-zone-uae-quiz/" },
      { label: "Golden Visa Checker", href: "/uae-golden-visa-eligibility-quiz/" },
      { label: "Bank Account Eligibility Checker", href: "/uae-business-bank-account-opening-eligibility-checker/" },
      { label: "UAE Corporate Tax Calculator", href: "/uae-corporate-tax-calculator/" },
      { label: "E-invoicing Readiness Calculator", href: "/e-invoicing-service-provider-uae/" },
      { label: "Pricing Mastersheet", href: "/business-setup-cost-in-dubai-mastersheet/" },
    ],
  },
  { label: "About Us", href: "/about-us/" },
] as const;

/** Header actions and top bar, as on abcapital.ae. */
export const headerLinks = {
  book: { label: "Book a Call", href: "/book-a-call/" },
  calculator: { label: "Business Setup Cost Calculator", href: "/cost-calculator/" },
  logo: "/assets/images/abcapital-logo.png",
};

export const aed = (n: number) => `AED ${n.toLocaleString("en-US")}`;

/* ---- Taken from the live home page (/original), compressed ---- */
const opt = `${up}/al_opt_content/IMAGE/abcapital.ae/wp-content/uploads`;

export const clientLogos: { src: string; alt: string }[] = [
  ["AB-captial-logos-1-scaled.png", "IPAH Technology FZ-LLC"],
  ["AB-captial-logos-2-scaled.png", "KKA Holding LLC"],
  ["AB-captial-logos-4-scaled.png", "Medkart Global"],
  ["AB-captial-logos-5-scaled.png", "ZoneZero"],
  ["AB-captial-logos-6-1-scaled.png", "Aegis Vertex"],
  ["AB-captial-logos-7-scaled.png", "Lookinsure"],
  ["AB-captial-logos-8-scaled.png", "ByChefs"],
  ["AB-captial-logos-9-scaled.png", "Ray"],
  ["GTL-scaled.png", "Global Trade Link (GTL)"],
  ["AB-captial-logos-11-scaled.png", "Prosperity Communication"],
].map(([f, alt]) => ({ src: `${up}/2026/09/${f}`, alt: `${alt} logo` }));

export const partnerLogos: { src: string; alt: string }[] = [
  ["Capture.jpg", "Dubai Department of Economy and Tourism"],
  ["Capture1.jpg", "UAE Ministry of Finance"],
  ["Capture3.jpg", "UAE Federal Tax Authority (FTA)"],
  ["Capture4.jpg", "Dubai Municipality"],
  ["Capture5.jpg", "Dubai Knowledge"],
  ["Capture6.jpg", "Dubai Health Authority"],
  ["Capture7.jpg", "UAE Ministry of Interior"],
  ["Capture8.jpg", "Ministry of Human Resources & Emiratisation"],
  ["Capture9.jpg", "Ministry of Economy UAE"],
  ["Capture10.jpg", "Amer"],
  ["Capture11.jpg", "Trakhees"],
].map(([f, alt]) => ({ src: `${opt}/2025/12/${f}`, alt: `${alt} logo` }));

export const bankLogos: { src: string; alt: string }[] = [
  ["wio.jpg", "Wio"], ["emirates-nbd.jpg", "Emirates NBD"], ["FAB.jpg", "FAB"], ["mashreq.jpg", "Mashreq"],
  ["rank.jpg", "RAKBANK"], ["adi.jpg", "ADIB"], ["DIB.jpg", "DIB"], ["emirate-islamic.jpg", "Emirates Islamic"],
  ["commerial-bank.jpg", "CBD"], ["sharjah.jpg", "Sharjah Islamic Bank"], ["Ajma-bank.jpg", "Ajman Bank"], ["ruya.jpg", "Ruya"],
  ["UBL.jpg", "UBL"], ["AI-marah.jpg", "Al Maryah Community Bank"], ["banq.jpg", "Banque Misr"], ["ABC.jpg", "ABC"],
].map(([f, alt]) => ({ src: `${opt}/2026/06/${f}`, alt })).concat([
  // Cropped from the live site's bank strip (uploads/2025/06/Banks-v1.png)
  { src: "/assets/images/banks/adcb.jpg", alt: "ADCB" },
]);

export const promises = [
  { title: "Transparent pricing", text: "Clear, itemised quotes upfront. You always know exactly what you are paying for." },
  { title: "No hidden charges", text: "Establishment card, medical, Emirates ID and renewals are listed before you commit." },
  { title: "Price match guarantee", text: "Found our fee lower elsewhere? We match it, without cutting the service." },
];

export const statement =
  "A personal consultant for every client, one team under one roof, and the fastest turnaround we can give. Licensing, banking, VAT-compliant accounting, audit, PRO and tax residency, handled end to end across the UAE.";

/**
 * The statement, in pieces: text runs, with a photo set into the line between them
 * (images from abcapital.ae). `hi` marks the words set in the teal gradient.
 */
export const statementParts: ({ t: string; hi?: boolean } | { img: string; alt: string })[] = [
  { t: "For ten years," },
  { img: `${up}/2025/07/Dubai-1024x1024.jpg`, alt: "Dubai at night" },
  { t: "a personal consultant", hi: true },
  { t: "for every client and one team under one roof" },
  { img: "/assets/images/statement/dubai.jpg", alt: "The Dubai skyline at sunset" },
  { t: "for licensing, banking, accounting, tax and PRO," },
  { t: "handled end to end", hi: true },
  { t: "across the UAE." },
];

/** Founder, from abcapital.ae/about-us/. */
export const founder = {
  name: "Bharat Bajaj",
  role: "Founder, AB Capital Services",
  image: `${up}/2025/04/1.png`,
  bio: "Bharat has 20 years of finance, accounting and taxation experience, with deep expertise in commercial operations, supply chain and business policy. He has led projects at Welspun India, Stanley Black and Decker, Deutsche Bank and Kraft Heinz, and brings an understanding of both the Indian and Middle East markets.",
  mission: "To empower entrepreneurs and businesses by delivering affordable, comprehensive and reliable business solutions in Dubai and beyond.",
  vision: "To be the most trusted partner for business success in the UAE, recognised for service quality, ethical standards and sustainable growth for our clients.",
};

/* ---- More content from the live site (/original) ---- */
export const formation = [
  {
    title: "Dubai Mainland",
    text: "In the past decade, Dubai, with its excellent tax policies, has drawn in entrepreneurs and investors. You can establish your business in any part of Mainland Dubai and select from more than 2,500 business activities. Licence from AED 13,800 including virtual office. Average timeline 7 to 14 days.",
    perks: [
      "100% Business Ownership",
      "Investor Visa Options",
      "All inclusive licenses",
      "Free VAT Consultation",
      "Ability to Take on Government Projects",
      "Average Timeline: 7-14 days",
    ],
  },
  {
    title: "UAE Free Zones",
    text: "UAE Free Zones are a perfect location for startups since they don't mandate office space for establishment. You can form your business anywhere in the UAE, with over 1,500 specialized business activities to choose from in the free zones. Licence from AED 4,999 with zero visas, or AED 12,010 with one visa. Average 3 to 7 days.",
    perks: [
      "100% Business Ownership",
      "Visa Assistance",
      "Starting a Bank Account",
      "VAT Consultation",
      "Dedicated Account Manager",
      "Average Timeline: 3-7 days",
    ],
  },
  {
    title: "Offshore",
    text: "Start your business away from the mainland and explore the features of offshore company formation to establish your business or move your your business to any part of Dubai, UAE. No office required in the UAE, no residence visa granted. Average timeline 5 to 10 days.",
    perks: [
      "100% Business Ownership",
      "Flexible Banking Assistance",
      "Statutory Agent Services",
      "Remote Licensing",
      "Offshore Bank Account",
      "Average Timeline: 5-10 days",
    ],
  },
];

export const faqGroups: { group: string; items: [string, string][] }[] = [
  {
    group: "Business Setup",
    items: [
      ["How do I start a business in Dubai", "Five steps: choose your business activity, pick mainland or free zone, reserve a trade name, submit your application with passport copies and get initial approval, then pay the licence fee and collect your trade licence. A free zone licence is usually issued in three to seven working days, mainland in seven to fourteen."],
      ["What business activity should I choose for my trade licence?", "Pick the activity that matches what you will actually invoice for, because the licence must cover it. The DED and each free zone publish approved activity lists running to thousands of options. You can usually add two or three related activities under one licence at no extra cost. Regulated activities such as finance, health and education need approval from the relevant authority first."],
      ["What is the easiest small business to start in Dubai?", "Consultancy, e-commerce, digital marketing, trading and freelance services are quickest to licence because they need no external regulatory approval and no physical premises. A zero visa free zone licence for any of these starts at AED 4,999. Food, health, education and financial services take longer because a second authority must approve the activity."],
      ["Do I need a physical office to get a Dubai trade licence?", "Not usually. Most free zones include a flexi desk or shared workspace in the licence package, which satisfies the registration requirement. You only need a physical office if you want more than the visa quota the flexi desk allows, or if your activity requires premises, such as a clinic, restaurant or warehouse."],
      ["How do I renew a Dubai trade licence?", "Renew before the expiry date on the licence. You need a valid lease or flexi desk agreement, the previous licence and payment of the authority renewal fee. Mainland renewals also need an attested Ejari. Late renewal attracts monthly fines, and your establishment card and visas cannot be renewed until the licence is current."],
      ["What is an establishment card and do I need one?", "An establishment card, also called an immigration card, registers your company with the UAE immigration authority. You need one before you can apply for any residence visa, including your own. It is issued after the trade licence, takes two to five working days, and renews annually alongside the licence."],
    ],
  },
  {
    group: "Free Zone & Mainland",
    items: [
      ["What is the difference between mainland, free zone and offshore in the UAE?", "A mainland licence lets you trade anywhere in the UAE and bid for government contracts. A free zone licence is cheaper and faster but restricts you to trading inside your zone and internationally, unless you appoint a mainland distributor. An offshore company cannot trade in the UAE or sponsor visas at all, and is used for holding assets."],
      ["How many free zones are there in the UAE?", "More than 45 across the seven emirates, with over 20 in Dubai alone. The practical shortlist is far shorter. For most new businesses the decision comes down to RAKEZ, IFZA, SHAMS, Meydan, DMCC and the Dubai Airport and Silicon Oasis zones, which differ mainly on cost, visa quota and which activities they licence."],
      ["Can a free zone company do business in mainland Dubai?", "Not directly. A free zone company can invoice clients outside the UAE freely, but to sell to mainland UAE customers it must appoint a mainland distributor, open a mainland branch, or work through a commercial agent. Services are more flexible than goods in practice, but the licence restriction still applies."],
      ["Which free zone is best for a startup?", "There is no single best zone. RAKEZ, Ajman and UAQ are cheapest for a zero visa licence. IFZA, SHAMS and Meydan are better value once you need one or two visas, because the package bundles the visa allocation. DMCC and DIFC cost more but carry the strongest reputation with banks and international clients."],
      ["Is a cheap Dubai business licence worth it?", "A low headline price is almost always a zero visa licence. If you need a residence visa, an Emirates ID or a corporate bank account, the real figure is the licence plus the visa plus the establishment card. Compare total first year cost and renewal cost, not the advertised licence fee, and check the visa quota the package allows."],
      ["Are there any hidden costs in Dubai business setup?", "The common ones are the establishment card, the e-channel immigration deposit, medical and Emirates ID fees per visa, document attestation for corporate shareholders, and the flexi desk renewal. A quote listing only the licence fee is not a full quote. Ask for the first year total and the renewal total before paying anything."],
      ["Do free zone companies pay corporate tax in the UAE?", "A free zone company pays 0 percent only as a Qualifying Free Zone Person, which requires adequate substance in the zone, income that counts as qualifying, and non qualifying revenue below 5 percent of total revenue or AED 5 million, whichever is lower. Breaching those conditions costs you the 0 percent rate for that year and the following four."],
    ],
  },
  {
    group: "Visas & Emirates ID",
    items: [
      ["How many visas can I get with my trade licence?", "It depends on the package and the premises. A flexi desk typically allows one to six visas depending on the zone. A physical office allows roughly one visa per nine square metres. Mainland quotas are set by the Ministry of Labour based on office space and activity. Decide how many you need before choosing a zone, because changing later costs more."],
      ["How do I get an investor or partner visa in the UAE?", "Your company applies once the trade licence and establishment card are issued. You must be listed as a shareholder, then complete the entry permit, status change or exit and re-entry, medical test, Emirates ID biometrics and visa stamping. It is valid for two or three years depending on the zone."],
      ["How long does a UAE residence visa take?", "Two to four weeks from the establishment card being issued. The entry permit takes three to five working days, status change one to two, the medical and biometrics a further few days, and stamping three to five. Applying from inside the UAE on a visit visa is usually faster than applying from abroad."],
      ["How do I get a freelance visa in Dubai?", "Apply for a freelance permit from a zone that issues them, such as SHAMS, IFZA, RAKEZ, Dubai Media City or TwoFour54, then use that permit to apply for a residence visa. You need a passport, photograph, CV, and in some zones a portfolio or qualification certificate. It is cheaper than a full trade licence but limits you to named activities under your own name."],
      ["Can I sponsor my family on an investor visa?", "Yes, once your own residence visa and Emirates ID are issued. You need a tenancy contract or Ejari, a salary or income declaration meeting the minimum threshold, and attested marriage and birth certificates. Spouse and children are the standard dependants, and parents are possible with additional conditions."],
      ["What is the UAE Golden Visa and do I qualify as a business owner?", "The Golden Visa is a 10 year renewable residence visa. Business owners usually qualify through a property investment of AED 2 million or more, or as an entrepreneur or investor meeting the published criteria. It needs no employer or sponsor and allows longer stays outside the UAE without the visa lapsing."],
      ["Where do I find my UAE visa number?", "It is the number printed on your residence visa page or entry permit, usually above or beside the U.I.D. It is not the same as your Emirates ID number. On an e-visa it appears at the top of the PDF, and on an older passport sticker it runs along the top of the visa."],
    ],
  },
  {
    group: "Business Bank Account",
    items: [
      ["How do I open a business bank account in the UAE?", "Once your trade licence, establishment card and shareholder visas are issued, you submit the licence, MOA, passport and Emirates ID copies for each shareholder, proof of address, and a business plan or invoices showing where your money will come from. Account opening takes two to six weeks depending on the bank and the activity."],
      ["Can I open a UAE bank account as a non resident?", "Yes for a personal savings account at several banks, with a passport, proof of address and a minimum balance. A corporate current account is harder without a resident shareholder, because most banks require at least one signatory holding a UAE residence visa and Emirates ID. Digital banks such as Wio and Mashreq NeoBiz are the usual route."],
      ["Why do UAE banks reject business account applications?", "The usual reasons are an activity the bank treats as high risk, no clear UAE substance, shareholders from restricted jurisdictions, a business plan that does not match the licence activity, or no evidence of actual trade. Choosing the right bank for your activity matters more than the paperwork."],
      ["Which bank is best for a new company in Dubai?", "It depends on your activity and shareholder nationality rather than the bank’s brand. Wio and Mashreq NeoBiz are fastest for small free zone companies. Emirates NBD, RAKBANK and ADCB suit trading companies with real volume. DIFC and DMCC companies get easier access to international banks. We match the application to the bank most likely to approve it."],
      ["What is the minimum balance for a UAE business account?", "It ranges from zero to AED 500,000 depending on the bank and account tier. Digital banks sit at the low end, often with no minimum or a few thousand dirhams. Traditional banks usually ask for AED 25,000 to AED 100,000 for an SME account. Falling below the threshold triggers a monthly fee rather than closure."],
      ["Can I open a PayPal business account in the UAE?", "Yes. PayPal supports UAE accounts and you can receive payments, but withdrawals go to a UAE bank account in your own or your company’s name, so the bank account comes first. You will need your trade licence, Emirates ID and the bank IBAN. PayPal is a payment method, not a replacement for a corporate account."],
      ["How long does it take to open a corporate bank account?", "Two to six weeks from submitting a complete file. Digital banks can issue an account in three to ten working days for simple free zone companies. Traditional banks take longer because of compliance review. The biggest delay is almost always a missing document or an activity that triggers extra checks, not the bank’s processing speed."],
    ],
  },
];

/** Latest videos on the AB Capital YouTube channel. */
export const videos = [
  { id: "fIENkSKQAO8", title: "Dubai 2026 updates: Golden Visa, company setup and e-invoicing explained" },
  { id: "mQnmoT1qQBg", title: "Can non-residents open a UAE bank account? Complete guide 2026" },
  { id: "m5My20AhSXk", title: "Why Dubai is best for business and family" },
  { id: "_y5D1GQB4BY", title: "Golden Visa with off-plan property in Dubai: eligibility explained" },
  { id: "ZrbkG5gXElw", title: "Mainland or free zone? Decode the best setup for your business" },
];

export const extras = [
  {
    tag: "E-invoicing",
    title: "Approved ASP e-invoicing through our partner Ardentax",
    text: "Delivered through Ardentax IT Solutions FZCO, listed on the Ministry of Finance register of Accredited Service Providers.",
    href: "/e-invoicing-service-provider-uae/",
    cta: "Know more about e-invoicing",
    // From abcapital.ae/e-invoicing-service-provider-uae/
    image: "/assets/images/extras/e-invoicing-provider.jpg",
    alt: "A consultant sending digital invoices from a laptop, the Dubai skyline behind",
    pos: "object-[62%_50%]",
  },
  {
    tag: "Free quiz",
    title: "Which UAE business licence do I need?",
    text: "Answer a 60 second quiz and find out if you need a commercial, professional, trading or industrial licence, or a freelance permit.",
    href: "/which-uae-business-license-do-i-need/",
    cta: "Take the free quiz",
    // From abcapital.ae (e-invoicing page): picking one option from a set, ticked off
    image: "/assets/images/extras/licence-quiz.jpg",
    alt: "A business owner choosing between licence options on a screen, with ticks beside each",
    pos: "object-[58%_45%]",
  },
];

/** Latest articles from the resource library on abcapital.ae (titles, dates and featured images from the live blog). */
export const blogPosts = [
  {
    tag: "Property",
    date: "21 Dec 2026",
    title: "Dubai Shared Accommodation Law 2027: new licensing rules for property owners and operators",
    text: "Who can legally run shared housing, the permits it needs, which areas allow it and the 8 September 2027 deadline.",
    href: "/dubai-shared-accommodation-law/",
    image: `${up}/2026/12/Dubai-Shared-Accommodation-Law-2027-New-Licensing-Rules-for-Property-Owners-and-Operators-featuring-a-shared-apartment-property-keys-and-licensing-requirements.png`,
  },
  {
    tag: "Company law",
    date: "18 Dec 2026",
    title: "DIFC and ADGM companies in 2027: compliance deadlines and new requirements",
    text: "Setting up is only the first step: licences, corporate records, accounts and tax registrations all have to be kept up.",
    href: "/difc-and-adgm-compliance/",
    image: `${up}/2026/12/DIFC-and-ADGM-Companies-in-2027-Important-Compliance-Deadlines-and-New-Requirements-.png`,
  },
  {
    tag: "Tax",
    date: "17 Dec 2026",
    title: "UAE crypto tax reporting 2027: the new CARF rules",
    text: "The UAE implements the OECD Crypto-Asset Reporting Framework from 1 January 2027. What exchanges, brokers and custodians must do.",
    href: "/uae-crypto-tax-reporting/",
    image: `${up}/2026/12/UAE-Crypto-Tax-Reporting-2027-New-CARF-Rules-Every-Crypto-Business-Must-Understand.png`,
  },
  {
    tag: "VAT",
    date: "14 Dec 2026",
    title: "UAE VAT 2027: the AED 100,000 cash payment limit and input tax recovery",
    text: "From 1 January 2027, Ministerial Decision No. 256 of 2026 sets cash thresholds that affect input VAT recovery.",
    href: "/uae-vat-cash-payment-limit/",
    image: `${up}/2026/12/UAE-VAT-2027-New-AED-100000-Cash-Payment-Limit-Could-Affect-Input-Tax-Recovery-.png`,
  },
  {
    tag: "Free zones",
    date: "10 Dec 2026",
    title: "UAE Free Zone Law 2026: can non-financial free zones adopt DIFC and ADGM laws?",
    text: "A new framework lets eligible free zones adopt a financial free zone's legislation in full, with Cabinet approval.",
    href: "/uae-free-zone-law-2026/",
    image: `${up}/2026/12/UAE-Free-Zone-Law-2026-Can-Non-Financial-Free-Zones-Adopt-DIFC-and-ADGM-Laws-1-1.png`,
  },
  {
    tag: "Banking",
    date: "7 Dec 2026",
    title: "UAE business bank account rejections in 2027: 9 reasons banks say no",
    text: "Why a bank cannot verify your activity, ownership or source of funds, and how to prepare the file so it says yes.",
    href: "/uae-business-bank-account-rejection/",
    image: `${up}/2026/12/uae-bank-account-rejection-hero.png`,
  },
  {
    tag: "E-invoicing",
    date: "5 Dec 2026",
    title: "UAE e-invoicing deadlines 2027: dates, penalties and what to do",
    text: "Businesses with AED 50 million or more in revenue must implement e-invoicing by 1 January 2027; the rest follow in phases.",
    href: "/uae-e-invoicing-deadlines/",
    image: `${up}/2026/12/UAE-E-Invoicing-2027-Key-Deadlines-Penalties-and-What-Every-Business-Must-Do-Now.png`,
  },
  {
    tag: "Starting up",
    date: "2 Dec 2026",
    title: "12 small business ideas in the UAE for 2027",
    text: "AI automation, niche e-commerce, tourism experiences, corporate support, logistics, cybersecurity and more.",
    href: "/small-business-ideas-in-uae-2027/",
    image: `${up}/2026/12/12-Small-Business-Ideas-in-UAE-2027-That-Could-Make-You-Money-Do-not-Miss-These-Opportunities-.png`,
  },
];

/** The latest posts on instagram.com/abcapital.ae, as shown in the "Watch our latest story" feed on abcapital.ae. */
const ig = `${up}/sb-instagram-feed-images`;
export const instagram = {
  handle: "abcapital.ae",
  name: "AB Capital Services",
  /** From the public profile page (instagram.com/abcapital.ae), as at 24 December 2026 */
  stats: { posts: "1,056", followers: "853", following: "291" },
  bio: "Accounting | Auditing | Taxation | Business Formation | Banking Solutions",
  avatar: `${ig}/abcapital.ae.webp`,
  posts: [
    {
      type: "reel",
      date: "22 Jul 2026",
      href: "https://www.instagram.com/reel/DbFlFwmx40A/",
      image: `${ig}/752838683_18072629672702061_1730959754741509292_nfull.webp`,
      caption: "From boardrooms to hallway football matches. Great teamwork isn't just built in meetings.",
    },
    {
      type: "post",
      date: "20 Jul 2026",
      href: "https://www.instagram.com/p/DbBEXPwKjss/",
      image: `${ig}/744994230_18072393224702061_6687456750451051557_nfull.webp`,
      caption: "Urgent visa update: a Good Conduct Certificate is now required for employment visas for newly added nationalities.",
    },
    {
      type: "post",
      date: "20 Jul 2026",
      href: "https://www.instagram.com/p/DbAQuCsRKkN/",
      image: `${ig}/745569843_18072344876702061_7730440235947614567_nfull.webp`,
      caption: "From idea to licence: business setup, trade licence assistance, tax and compliance support.",
    },
    {
      type: "reel",
      date: "18 Jul 2026",
      href: "https://www.instagram.com/reel/Da7nVJXvtvR/",
      image: `${ig}/749066880_18072042476702061_4792856405110275803_nfull.webp`,
      caption: "UAE corporate tax deadline 2026: even a zero-profit company may have to file. Don't risk an AED 10,000 penalty.",
    },
  ],
};

/**
 * Setup cost estimator. Package prices are the packages above; the ranges are the fee ranges
 * published in the FAQ on abcapital.ae/cost-calculator/ and the cost points above.
 */
export const estimator = {
  routes: [
    { key: "freezone", label: "Free zone" },
    { key: "mainland", label: "Mainland" },
  ],
  packages: {
    freezone: [
      { name: "Ajman Nu Venture", price: 4999, visas: 0 },
      { name: "Rakez Freezone", price: 12010, visas: 1 },
      { name: "Dubai Freezone", price: 12900, visas: 0 },
    ],
    mainland: [{ name: "Dubai Mainland", price: 19990, visas: 1 }],
  },
  /** Each visa beyond the package: "AED 3,300 to 6,000" */
  visa: [3300, 6000],
  /** Mainland: Ejari-registered office lease per year */
  office: [15000, 40000],
  addons: [
    { key: "bank", label: "Corporate bank account", range: [1500, 3000] },
    { key: "vat", label: "VAT registration", range: [500, 1500] },
    { key: "ct", label: "Corporate tax registration", range: [500, 1500] },
  ],
  note: "An estimate from published package prices and typical fee ranges. Every quote is confirmed in writing before you pay.",
} as const;

/** Google reviews, copied from the live home page (Trustindex widget): original names, text, stars and profile photos. */
export const googleReviews: { name: string; avatar: string | null; stars: number; date: string; time: string; text: string }[] = [
  {
    "name": "Gyan Chauhan",
    "time": "2026-09-29",
    "avatar": "/assets/images/reviews/gyan-chauhan.jpg",
    "stars": 5,
    "date": "September 2026",
    "text": "I am satisfied with their service. They are very prompt."
  },
  {
    "name": "Nayyer Abrar",
    "time": "2026-09-28",
    "avatar": "/assets/images/reviews/nayyer-abrar.jpg",
    "stars": 5,
    "date": "September 2026",
    "text": "My expience with AB Capital excellent and satisfactory. I refer it service strogly."
  },
  {
    "name": "Muhammad Arshad",
    "time": "2026-09-26",
    "avatar": "/assets/images/reviews/muhammad-arshad.jpg",
    "stars": 5,
    "date": "September 2026",
    "text": "Good quality service"
  },
  {
    "name": "Mohammed Ibrahim",
    "time": "2026-09-09",
    "avatar": "/assets/images/reviews/mohammed-ibrahim.jpg",
    "stars": 5,
    "date": "September 2026",
    "text": "very nice"
  },
  {
    "name": "zzz -",
    "time": "2026-08-25",
    "avatar": "/assets/images/reviews/zzz.jpg",
    "stars": 5,
    "date": "August 2026",
    "text": "Had a great experience with AB Capital Services FZC. Garima, Noor, and the whole team were extremely helpful throughout the process. They helped with everything from setting up the company and opening the company and personal bank accounts to arranging the visa.\n\nThe whole process was smooth, quick, and hassle-free. They were always available and genuinely helpful whenever I had questions. Highly recommend the team at AB Capital Services! ⭐⭐⭐⭐⭐"
  },
  {
    "name": "khonji 1976",
    "time": "2026-08-17",
    "avatar": "/assets/images/reviews/khonji-1976.jpg",
    "stars": 5,
    "date": "August 2026",
    "text": "I am really satisfied, thank you."
  },
  {
    "name": "riyas mtl",
    "time": "2026-06-23",
    "avatar": "/assets/images/reviews/riyas-mtl.jpg",
    "stars": 5,
    "date": "June 2026",
    "text": "I was highly impressed by how straightforward and efficient the entire experience was. Teena was friendly, and the clear instructions made submitting my documentation seamless."
  },
  {
    "name": "drprabhakar thota",
    "time": "2026-06-02",
    "avatar": "/assets/images/reviews/drprabhakar-thota.jpg",
    "stars": 5,
    "date": "June 2026",
    "text": "I would like to express my sincere appreciation to AB Capital for their exceptional assistance in opening my business account with ADIB Bank.\n\nTheir team was highly professional, knowledgeable, and supportive throughout the entire process. They guided me step-by-step, ensured all documentation was completed correctly, and made the account opening process smooth and hassle-free.\n\nThanks to their expertise and dedication, my business account was opened efficiently and without any complications. I truly value their prompt communication and commitment to customer satisfaction.\n\nI highly recommend AB Capital to any entrepreneur or business owner seeking reliable banking and business support services in the UAE.\n\nThank you, AB Capital, for your outstanding service!\n\n⭐⭐⭐⭐⭐ Highly Recommended\nDr. T. Prabhakar\nToppers World Exam Preparation Centre LLC"
  }
];
