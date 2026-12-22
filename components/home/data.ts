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
    image: `${up}/2026/10/Golden-Hour-Workday-Over-Dubai.webp`,
  },
  {
    title: "Bank account opening",
    text: "Corporate and personal accounts with UAE banks. We prepare the file, match you to the bank and follow it to approval.",
    href: "/business-banking-solutions/",
    image: `${up}/2024/01/dubai-1024x1024.jpg`,
  },
  {
    title: "Accounting and bookkeeping",
    text: "Bookkeeping and accounts kept to UAE requirements, so your records are ready for VAT, corporate tax and the bank.",
    href: "/accounting-bookkeeping/",
    image: "/assets/images/bg-img.jpg",
  },
  {
    title: "VAT compliance",
    text: "VAT registration, returns and guidance on the rules that apply to your business, so you meet every legal requirement.",
    href: "/taxation-compliance/",
    image: "/assets/images/card-bg-img.jpg",
  },
  {
    title: "Corporate tax advisory",
    text: "Registration, returns and advice from an FTA-approved tax agent, including Small Business Relief where it applies.",
    href: "/taxation-compliance/",
    image: "/assets/images/img-5.jpg",
  },
  {
    title: "PRO services",
    text: "Government documents, approvals and paperwork handled by our PRO team, so you can focus on running the business.",
    href: "/contact/",
    image: `${up}/2024/01/offshore-scaled.jpg`,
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
  more: [
    { value: "2,156+", label: "accounts opened" },
    { value: "94%", label: "account opening approval" },
    { value: "50+", label: "nationalities served" },
    { value: "15+", label: "people in the team" },
    { value: "10+", label: "years of experience" },
  ],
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

export const tools = {
  big: { title: "Business setup cost calculator", text: "Pick the jurisdiction, activity and visas. See the authority fee and our fee on separate lines.", href: "/cost-calculator/" },
  tax: { title: "UAE corporate tax calculator", text: "Work out what you owe at 0% and 9%.", href: "/uae-corporate-tax-calculator/" },
  small: [
    { title: "Mainland or free zone?", href: "/mainland-vs-free-zone-uae-quiz/" },
    { title: "Business licence finder", href: "/which-uae-business-license-do-i-need/" },
    { title: "Bank account eligibility", href: "/uae-business-bank-account-opening-eligibility-checker/" },
    { title: "Golden visa checker", href: "/uae-golden-visa-eligibility-quiz/" },
    { title: "Corporate tax deadline", href: "/corporate-tax-deadline-calculator/" },
    { title: "E-invoicing readiness", href: "/e-invoicing-service-provider-uae/" },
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
  checklist: { title: "Dubai business setup checklist, PDF", href: `${up}/2026/05/AB_Capital_Company_Setup_Checklist_2026-2.pdf` },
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

export const nav = [
  {
    label: "Company setup",
    href: "/dubai/",
    children: [
      { label: "Dubai mainland", href: "/business-setup-in-dubai-mainland/", note: "2,500+ activities" },
      { label: "UAE free zones", href: "/business-setup-in-uae-freezone/", note: "1,500+ activities" },
      { label: "Offshore", href: "/offshore-company-formation-in-uae/", note: "No office required" },
      { label: "Pricing master list", href: "/business-setup-cost-in-dubai-mastersheet/", note: "Every fee published" },
    ],
  },
  {
    label: "Tax and accounting",
    children: [
      { label: "Accounting", href: "/accounting-bookkeeping/" },
      { label: "Taxation and compliance", href: "/taxation-compliance/" },
      { label: "Corporate regulations and AML/CFT", href: "/corporate-regulations-aml-cft/" },
      { label: "E-invoicing, through our partner Ardentax", href: "/e-invoicing-service-provider-uae/" },
    ],
  },
  { label: "Banking", href: "/business-banking-solutions/" },
  {
    label: "Smart tools",
    children: [
      { label: "Business setup cost calculator", href: "/cost-calculator/" },
      { label: "UAE corporate tax calculator", href: "/uae-corporate-tax-calculator/" },
      { label: "Mainland or free zone?", href: "/mainland-vs-free-zone-uae-quiz/" },
      { label: "Business licence finder", href: "/which-uae-business-license-do-i-need/" },
      { label: "Golden visa checker", href: "/uae-golden-visa-eligibility-quiz/" },
      { label: "Bank account eligibility", href: "/uae-business-bank-account-opening-eligibility-checker/" },
    ],
  },
  { label: "About", href: "/about-us/" },
] as const;

export const aed = (n: number) => `AED ${n.toLocaleString("en-US")}`;
