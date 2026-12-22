import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Low Cost Business Setup in Dubai | Every Price Published",
  description:
    "Low cost business setup in Dubai and expert business consulting. Every price published, government fee shown separately.",
};

const SITE = "https://abcapital.ae";
const UP = `${SITE}/wp-content/uploads`;
const WA =
  "https://api.whatsapp.com/send/?phone=971585699300&text=Hey%21+I+came+across+your+website+and+wanted+to+know+more+about+your+services.&type=phone_number&app_absent=0";
const PRIMARY = "#005977";

const nav: { label: string; href: string; items?: [string, string][] }[] = [
  {
    label: "Company Formation",
    href: `${SITE}/dubai/`,
    items: [
      ["Mainland", `${SITE}/business-setup-in-dubai-mainland/`],
      ["Freezone", `${SITE}/business-setup-in-uae-freezone/`],
      ["Offshore", `${SITE}/offshore-company-formation-in-uae/`],
    ],
  },
  {
    label: "Accounting & Tax compliance",
    href: "#",
    items: [
      ["Accounting", `${SITE}/accounting-bookkeeping/`],
      ["Taxation & Compliance", `${SITE}/taxation-compliance/`],
      ["Corporate Regulations & AML/CFT", `${SITE}/corporate-regulations-aml-cft/`],
      ["Corporate Tax Deadline Calculator", `${SITE}/corporate-tax-deadline-calculator/`],
      ["E Invoicing Service Provider Uae", `${SITE}/e-invoicing-service-provider-uae/`],
    ],
  },
  {
    label: "Business Loan & Mortgage",
    href: "#",
    items: [
      ["Real Estate Advisory Services", `${SITE}/real-estate-advisory-services-uae/`],
      ["Business Loan", `${SITE}/business-loan-in-uae/`],
      ["Mortgage Advisors", `${SITE}/mpf/`],
    ],
  },
  { label: "Business Banking Solutions", href: `${SITE}/business-banking-solutions/` },
  {
    label: "PRO Services",
    href: "#",
    items: [
      ["Financial Projections", `${SITE}/financial-forecast-projections/`],
      ["Dubai Customs Formation", `${SITE}/dubai-customs-formation/`],
      ["Tax Residency Certificate", `${SITE}/tax-residency-certificate/`],
    ],
  },
  {
    label: "Smart Tools",
    href: "#",
    items: [
      ["Business License Finder", `${SITE}/which-uae-business-license-do-i-need/`],
      ["Mainland vs Free Zone Tool", `${SITE}/mainland-vs-free-zone-uae-quiz/`],
      ["Golden Visa Checker", `${SITE}/uae-golden-visa-eligibility-quiz/`],
      ["Bank Account Eligibility Checker", `${SITE}/uae-business-bank-account-opening-eligibility-checker/`],
      ["UAE Corporate Tax Calculator", `${SITE}/uae-corporate-tax-calculator/`],
      ["E-invoicing Readiness Calculator", `${SITE}/e-invoicing-service-provider-uae/`],
      ["Pricing Mastersheet", `${SITE}/business-setup-cost-in-dubai-mastersheet/`],
    ],
  },
  { label: "About us", href: `${SITE}/about-us/` },
];

const socials: [string, string][] = [
  ["Facebook", "https://www.facebook.com/ABCapitals/"],
  ["Instagram", "https://www.instagram.com/abcapital.ae/"],
  ["LinkedIn", "https://www.linkedin.com/company/ab-capital-ae/?viewAsMember=true"],
  ["YouTube", "https://www.youtube.com/@AbCapitalServices"],
  ["X", "https://x.com/abcapitaldubai"],
];

const heroPoints = [
  "Every price published, government fee shown separately",
  "596 services priced in AED, with a price match guarantee",
  "Licence issued in 3 days on average",
  "94% Bank Account approval, including high-risk nationalities",
];

const serviceTypes = [
  "Company Formation",
  "Business Bank Account Opening",
  "Tax Formation",
  "Book keeping & accounting",
  "VAT Compliance",
  "Corporate Tax Advisory",
  "Auditing",
  "Golden Visa",
  "PRO Services",
  "Business loan & Mortgage",
  "Others",
];

const clientLogos: [string, string][] = [
  ["AB-captial-logos-1-scaled.png", "IPAH Technology FZ-LLC"],
  ["AB-captial-logos-2-scaled.png", "KKA Holding LLC"],
  ["AB-captial-logos-3-scaled.png", "AB Capital"],
  ["AB-captial-logos-4-scaled.png", "Medkart Global"],
  ["AB-captial-logos-5-scaled.png", "ZoneZero"],
  ["AB-captial-logos-6-1-scaled.png", "Aegis Vertex"],
  ["AB-captial-logos-7-scaled.png", "Lookinsure"],
  ["AB-captial-logos-8-scaled.png", "ByChefs"],
  ["AB-captial-logos-9-scaled.png", "Ray"],
  ["GTL-scaled.png", "Global Trade Link (GTL)"],
  ["AB-captial-logos-11-scaled.png", "Prosperity Communication"],
];

const services: [string, string][] = [
  [
    "Business Establishment",
    "Unlock limitless business potential in Dubai with our expert Business Formation services. From establishing bank accounts to navigating regulatory frameworks, we streamline the process, ensuring a seamless entry into the dynamic Dubai market. Trust us to pave the way for your business success in this thriving economic hub.",
  ],
  [
    "Bank Account opening",
    "Unlock seamless business transactions with our expert Bank Account Opening services in Dubai. We navigate the financial landscape, ensuring swift and hassle-free establishments tailored to your unique needs. Trust us to streamline the process, providing you with the essential financial foundation for a thriving business in the dynamic Dubai market.",
  ],
  [
    "Accounting & Bookkeeping",
    "Simplify your business finances with our expert Bookkeeping & Accounting services. We handle everything from setting up bank accounts to ensuring compliance in Dubai. Trust us to streamline your financial processes, so you can focus on what matters – growing your business.",
  ],
  [
    "VAT Compliance",
    "Ensure seamless VAT compliance for your business in Dubai with our expert guidance. From setting up your VAT accounts to navigating complex regulations, we will minimize your risks and ensure your business meets all legal requirements.",
  ],
  [
    "Corporate Tax Advisory",
    "Navigate Dubai’s corporate tax landscape with confidence. Our seasoned business consultants provide expert advice on optimizing your tax strategy, ensuring compliance, and maximizing your financial efficiency.",
  ],
  [
    "PRO Services",
    "Business establishment in Dubai involves legal procedures, government documents, and paperwork. And we will handle all that for you with AB Capital’s Corporate PRO Services. Leave the legal stuff to us so you can focus on the core of your business.",
  ],
];

const formation = [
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

const partners: [string, string][] = [
  ["Capture.jpg", "Dubai Department of Economy and Tourism"],
  ["Capture1.jpg", "UAE Ministry of Finance"],
  ["Capture2.jpg", "Partner"],
  ["Capture3.jpg", "UAE Federal Tax Authority (FTA)"],
  ["Capture4.jpg", "Dubai Municipality"],
  ["Capture5.jpg", "Dubai Knowledge"],
  ["Capture6.jpg", "Dubai Health Authority"],
  ["Capture7.jpg", "UAE Ministry of Interior"],
  ["Capture8.jpg", "Ministry of Human Resources & Emiratisation"],
  ["Capture9.jpg", "Ministry of Economy UAE"],
  ["Capture10.jpg", "Amer"],
  ["Capture11.jpg", "Trakhees"],
];

const packages = [
  { name: "Ajman Nu Venture", visa: "0 Visa", price: "4999", tier: "Basic", perks: ["Business Advisory", "Zero Visa Free", "100% Foreign Ownership", "Business License", "MOA & AOA", "Free Tax/VAT Session", "0% withhold tax", "100% profit repatriation", "Flexi desk", "Dedicated Manager"] },
  { name: "Dubai Freezone", visa: "0 Visa", price: "12900", tier: "Basic", perks: ["Setup Consultation", "No visa Cost", "Full Foreign Ownership", "License Included", "MOA & AOA Provided", "Free Tax/VAT Session", "0% withhold tax", "Full Profit Transfer", "Flexible Desk Option", "Personal Account Manager"] },
  { name: "Rakez Freezone", visa: "1 Visa", price: "12010", tier: "Limited", perks: ["Expert Consultation", "1 Visa", "100% Foreign Ownership", "Business License", "MOA & AOA Drafting", "Free Tax/VAT Session", "0% withhold tax", "100% profit repatriation", "Flexi desk", "Dedicated Manager"] },
  { name: "Dubai Mainland", visa: "1 Visa", price: "19990", tier: "Limited", perks: ["Business Consultation", "1 Visa included", "100% Foreign Ownership", "Business License", "MOA & AOA", "Free Tax/VAT Session", "0% withhold tax", "100% profit repatriation", "Flexi desk", "Dedicated Manager"] },
];

const cases: [string, string, string][] = [
  ["Corporate Bank Account Opening in Dubai for Iranian Petrochemical Trader", `${UP}/2026/05/Corporate-Bank-Account-Opening-in-Dubai-for-Iranian-Petrochemical-Trader.png`, `${SITE}/corporate-bank-account-opening-in-dubaifor-iranian-petrochemical-trader/`],
  ["Corporate Bank Account Opening in Dubai for Cuban Entrepreneur", `${UP}/2026/05/Corporate-Bank-Account-Opening-in-Dubai-for-Cuban-Entrepreneur.png`, `${SITE}/corporate-bank-account-opening-in-dubai-for-cuban-entrepreneur/`],
  ["Corporate Tax Optimization Through Small Business Relief", `${UP}/2026/05/Corporate-Tax-Optimization-Through-Small-Business-Relief.png`, `${SITE}/corporate-tax-optimization-through-small-business-relief/`],
];

const banks: [string, string][] = [
  ["wio.jpg", "Wio"], ["UBL.jpg", "UBL"], ["sharjah.jpg", "Sharjah Islamic Bank"], ["ruya.jpg", "Ruya"],
  ["rank.jpg", "RAKBANK"], ["mashreq.jpg", "Mashreq"], ["FAB.jpg", "FAB"], ["emirates-nbd.jpg", "Emirates NBD"],
  ["emirate-islamic.jpg", "Emirates Islamic"], ["DIB.jpg", "DIB"], ["commerial-bank.jpg", "CBD"], ["banq.jpg", "Banque Misr"],
  ["Ajma-bank.jpg", "Ajman Bank"], ["AI-marah.jpg", "Al Maryah Community Bank"], ["adi.jpg", "ADIB"], ["ABC.jpg", "ABC"],
];

const pricingBoxes: [string, string, string][] = [
  ["info-box-icon-11.png", "Transparent Pricing", "You’ll always know exactly what you’re paying for, with clear itemized quotes upfront. No surprises, just honest rates you can trust."],
  ["info-box-icon-21.png", "No Hidden Charges", "We believe in integrity—there are absolutely no hidden fees. What you see is truly what you get."],
  ["info-box-icon-31.png", "Price Match Guarantee", "Found a better price elsewhere? We’ll match it to ensure you get the best value without compromising on quality."],
];

const compare: [string, string, string, string][] = [
  ["Definition", "Onshore company that is registered under the government authority of concerned Emirate.", "Company formed within a special jurisdiction that comes under a particular Emirate.", "Company registered in UAE and operating outside of UAE. company formed to act as holding company to do investments."],
  ["Ownership", "100% foreign ownership ( in some business license UAE national is required as agent only)", "Expat can hold complete 100% shares of the company. No UAE national is required.", "Expat can hold complete 100% shares of the company."],
  ["Office Space", "Office space either actual or virtual is required to start the company to operate bank account.", "Flexi desk space required which generally alloted by free zone itself.", "No office space required in UAE."],
  ["Business Scope", "Can do the business inside and outside of UAE. can deal with government projects and authorities. wide scope for mainland companies.", "Can do the business within the free zone and outside of UAE. service activity can be performed B2B.", "Free to do business outside of the Emirates."],
  ["Audit", "Auditing is not mandatory on mainland companies", "Audit is mandatory in few free zones only.", "Audit is not mandatory."],
  ["Visa", "Mainland Companies can get employment visa based on requirement of business without the limitation of the space.", "Residence visa given based on the office size and package of the license.", "Residence visa is not granted in offshore companies ."],
  ["Capital Requirement", "No Minimum capital requirement except few business activities.", "Minimum capital requirement based on the concerned free zone’s rules and regulations.", "No minimum capital requirement."],
  ["Privacy/Secrecy", "Details available to general public upon request.", "Details available to general public upon request.", "Names and owners’ identities are not made public."],
  ["Govt. Authorities for Company Setup", "Require permission from authorities like DED, Ministry of Labor (MOHRE), Dubai Municipality, Ministry of Interior (MOI) etc.", "Companies have their own rules and don’t require approvals from authorities outside the free zone.", "Ras Al Khaimah (RAK) and Jebel Ali Free Zone (JAFZA), Ajman Free Zone ( AFZA) offer offshore formation"],
  ["Setup Cost", "High", "Medium", "Low"],
  ["Bank Account", "It is easy to open a bank account regardless of the activities", "It is a bit difficult to open a bank account", "It is difficult to open a bank account"],
];

const blogs = [
  { title: "Dubai Shared Accommodation Law 2027: New Licensing Rules for Property Owners and Operators", href: `${SITE}/dubai-shared-accommodation-law/`, img: `${UP}/2026/12/Dubai-Shared-Accommodation-Law-2027-New-Licensing-Rules-for-Property-Owners-and-Operators-featuring-a-shared-apartment-property-keys-and-licensing-requirements.png` },
  { title: "DIFC and ADGM Companies in 2027: Important Compliance Deadlines and New Requirements", href: `${SITE}/difc-and-adgm-compliance/`, img: `${UP}/2026/12/DIFC-and-ADGM-Companies-in-2027-Important-Compliance-Deadlines-and-New-Requirements-.png` },
];

const topFaqs: [string, string, string][] = [
  ["How much does it cost to set up a business in Dubai?", "A zero visa free zone licence starts at AED 4,999, and a Dubai mainland licence with one visa runs to around AED 19,990. Most first time founders pay between AED 12,000 and AED 20,000 once the licence, establishment card and one residence visa are included.", `${SITE}/business-setup-in-dubai-cost-breakdown-2025/|Full cost breakdown →`],
  ["What documents are required to start a business in Dubai?", "For most applications you need a passport copy for each shareholder, a passport size photograph, your UAE entry stamp or visa page if you are already in the country, and two or three proposed trade names. Regulated activities and corporate shareholders need attested documents as well.", `${SITE}/all-requirements-for-new-business-setup-in-dubai-2025/|Document checklist →`],
  ["How long does company formation take in Dubai?", "A free zone licence is typically issued in three to seven working days, a Dubai mainland licence in seven to fourteen, and an offshore structure in five to ten. Residence visas add one to three weeks after that for the medical, biometrics and Emirates ID.", `${SITE}/how-to-start-a-company-in-dubai-in-2026/|Step by step guide →`],
  ["Which UAE free zone is cheapest for a small business?", "For a zero visa company, RAKEZ, Ajman and UAQ are consistently the lowest cost. Once you need one or two visas, IFZA, SHAMS and Meydan become competitive because their packages bundle the visa allocation. The cheapest zone on paper is rarely the cheapest after renewals.", `${SITE}/list-of-free-zones-in-dubai-2026-complete-guide-with-benefits-costs-and-how-to-choose-the-right-one/|Compare the free zones →`],
  ["Can I set up a Dubai company without being there?", "Yes. Most free zone licences can be issued remotely using notarised and attested documents, and we file everything on your behalf. You will normally need to visit the UAE once for your residence visa medical, biometrics and Emirates ID, and usually to open the bank account.", `${SITE}/remote-company-formation-in-dubai-business-in-uae-remotely/|Remote setup guide →`],
  ["Do I need a local sponsor to open a company in Dubai?", "For most activities, no. Since the 2021 amendments to the Commercial Companies Law, foreign investors can hold 100 percent of a Dubai mainland company across the majority of activities. A small number of strategic activities still require Emirati participation, and free zones never needed a sponsor.", `${SITE}/local-sponsor-in-the-uae/|Local sponsor rules →`],
];

const faqGroups: { group: string; items: [string, string][] }[] = [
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

const generalFaqs: [string, string][] = [
  ["How can I ensure my accounts are compliant with UAE regulations?", "1. Hire a professional: Accountants & compliance specialists stay updated on regulations and guide you through procedures.\n2. Maintain detailed records: Keep meticulous financial records for at least 5 years.\n3. Follow official guides: Utilize resources from FTA, CBUAE, and other relevant authorities.\n4. Stay informed: Regularly check for updates and changes in regulations.\n5. Seek regular audits: Internal audits help identify potential non-compliance areas"],
  ["Will my business be subject to the new UAE corporate tax?", "Depends on profit:\n0% Tax: Profits under AED 375,000.\n9% Tax: Profits above AED 375,000."],
  ["What's the difference between setting up in a mainland, free zone, or offshore jurisdiction?", "Mainland: Access to whole UAE market, 100% ownership,\nFree Zone: Tax-free, 100% ownership, specific industry focus, limited local market access.\nOffshore: No physical presence in UAE, high confidentiality, no local market access.\nChoose based on market access, ownership needs, and business type."],
  ["Why choose AB Capital for Low cost business setup in Dubai?", "Looking for a low cost business setup in Dubai? AB Capital makes company formation easy, affordable, and hassle-free. We provide expert financial solutions and customized strategies to help entrepreneurs and businesses succeed.\nLed by Mr. Bharat Bajaj, a pioneering FTA-approved Tax Agent, we ensure excellence and reliability in every step of your business journey.\nMake your dream business a success with our low cost business setup in Dubai! Your trusted partner for success!"],
  ["Do you offer any free consultations or workshops?", "Yes, we offer free consultations to help you understand how we can support your financial goals. Additionally, we conduct workshops on key financial topics to empower our clients with valuable insights and strategies."],
  ["Which banks offer the best corporate accounts in the UAE?", "AB Capital works with top banks in the UAE to identify the best corporate account options tailored to your business needs. With our expertise, we can guide you to the most suitable banks and streamline the process. In fact, AB Capital can help you open a corporate bank account in as little as 3 business days!\nReach out to us for personalized assistance at info@abcapital.ae"],
];

const stats: [string, string][] = [
  ["Successful Accounts Opened", "+"],
  ["Companies Formed", "+"],
  ["Workforce in Action", "+"],
  ["Account Opening Approval", "%"],
  ["Nationalities Served", "+"],
  ["Day Average License Setup", "+"],
];

const reviews: [string, string][] = [
  ["Gyan Chauhan", "I am satisfied with their service. They are very prompt."],
  ["Nayyer Abrar", "My expience with AB Capital excellent and satisfactory. I refer it service strogly."],
  ["Muhammad Arshad", "Good quality service"],
  ["Mohammed Ibrahim", "very nice"],
  ["zzz -", "Had a great experience with AB Capital Services FZC. Garima, Noor, and the whole team were extremely helpful throughout the process. They helped with everything from setting up the company and opening the company and personal bank accounts to arranging the visa. The whole process was smooth, quick, and hassle-free. They were always available and genuinely helpful whenever I had questions. Highly recommend the team at AB Capital Services! ⭐⭐⭐⭐⭐"],
  ["khonji 1976", "I am really satisfied, thank you."],
  ["riyas mtl", "I was highly impressed by how straightforward and efficient the entire experience was. Teena was friendly, and the clear instructions made submitting my documentation seamless."],
  ["drprabhakar thota", "I would like to express my sincere appreciation to AB Capital for their exceptional assistance in opening my business account with ADIB Bank. Their team was highly professional, knowledgeable, and supportive throughout the entire process. They guided me step-by-step, ensured all documentation was completed correctly, and made the account opening process smooth and hassle-free. Thanks to their expertise and dedication, my business account was opened efficiently and without any complications. I truly value their prompt communication and commitment to customer satisfaction. I highly recommend AB Capital to any entrepreneur or business owner seeking reliable banking and business support services in the UAE. Thank you, AB Capital, for your outstanding service! ⭐⭐⭐⭐⭐ Highly Recommended — Dr. T. Prabhakar, Toppers World Exam Preparation Centre LLC"],
];

const footerCompany: [string, string][] = [
  ["Home", `${SITE}/`],
  ["About", `${SITE}/about-us/`],
  ["Contact", `${SITE}/contact/`],
  ["Blogs", `${SITE}/blog-page/`],
  ["Privacy policy", `${SITE}/privacy-policy-2/`],
  ["Sitemap", `${SITE}/sitemap_index.xml`],
  ["Refund Policy", `${SITE}/refund-policy/`],
];

const H2 = "text-3xl md:text-4xl font-bold text-center";
const BTN =
  "inline-block rounded-md px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90";

function Btn({ href, children, outline = false }: { href: string; children: React.ReactNode; outline?: boolean }) {
  return (
    <a
      href={href}
      className={outline ? `${BTN} border-2` : BTN}
      style={outline ? { borderColor: PRIMARY, color: PRIMARY } : { background: PRIMARY }}
    >
      {children}
    </a>
  );
}

function LeadForm() {
  const field = "w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-800";
  return (
    <form className="grid gap-3 rounded-xl bg-white p-6 shadow-lg" action="#">
      <input className={field} type="email" placeholder="Email" />
      <input className={field} type="text" placeholder="Full Name" />
      <input className={field} type="tel" placeholder="Phone Number" />
      <select className={field} defaultValue="">
        <option value="" disabled>- Select -</option>
        {serviceTypes.map((s) => <option key={s}>{s}</option>)}
      </select>
      <select className={field} defaultValue="">
        <option value="" disabled>How did you hear about us</option>
        <option>Online ads</option>
        <option>Offline</option>
      </select>
      <button type="submit" className={`${BTN} cursor-pointer`} style={{ background: PRIMARY }}>
        Submit
      </button>
    </form>
  );
}

function Appointment({ text }: { text: string }) {
  return (
    <section className="py-14 text-center text-white" style={{ background: PRIMARY }}>
      <div className="mx-auto max-w-3xl px-5">
        <h4 className="text-3xl font-bold">Book a Free Appointment</h4>
        <p className="mt-4">{text}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a className="rounded-md bg-white px-6 py-3 font-semibold" style={{ color: PRIMARY }} href="tel:+971585619500">call us</a>
          <a className="rounded-md bg-white px-6 py-3 font-semibold" style={{ color: PRIMARY }} href="https://wa.me/+971585619500">whatsapp us</a>
        </div>
      </div>
    </section>
  );
}

export default function OriginalHome() {
  return (
    <div className="bg-white text-slate-800" style={{ fontFamily: "var(--font-body)" }}>
      <a href="#content" className="sr-only focus:not-sr-only">Skip to content</a>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
        <div className="hidden items-center justify-between gap-4 px-5 py-2 text-sm text-white md:flex" style={{ background: PRIMARY }}>
          <div className="flex gap-5">
            <a href="tel:+971585619500">+971 58 561 9500</a>
            <a href="mailto:info@abcapital.ae">info@abcapital.ae</a>
          </div>
          <div className="flex gap-4">
            {socials.map(([n, h]) => <a key={n} href={h} target="_blank" rel="noreferrer">{n}</a>)}
          </div>
        </div>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
          <a href={`${SITE}/`}>
            <img
              src={`${UP}/al_opt_content/IMAGE/abcapital.ae/wp-content/uploads/2023/07/FTA-Certified-Tax-Agency-min-820.png.bv.webp`}
              alt="AB Capital, FTA Approved Tax Agency, TAN 30008239"
              className="h-14 w-auto"
            />
          </a>
          <nav className="hidden items-center gap-5 text-sm font-medium lg:flex">
            {nav.map((n) => (
              <div key={n.label} className="group relative">
                <a href={n.href} className="py-2 hover:underline">{n.label}{n.items ? " ▾" : ""}</a>
                {n.items && (
                  <div className="invisible absolute left-0 top-full z-10 min-w-64 rounded-md border border-slate-200 bg-white py-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100">
                    {n.items.map(([l, h]) => (
                      <a key={l} href={h} className="block px-4 py-2 hover:bg-slate-100">{l}</a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="flex gap-2">
            <Btn href={`${SITE}/book-a-call/`}>Book a Call</Btn>
            <span className="hidden xl:inline-block"><Btn href={`${SITE}/cost-calculator/`} outline>Business Setup Cost Calculator</Btn></span>
          </div>
        </div>
        <div className="border-t border-slate-100 bg-slate-50 px-5 py-2 text-center text-xs font-semibold tracking-wide text-slate-500">
          SEARCH FROM 1000+ BUSINESS SOLUTIONS
        </div>
      </header>

      <main id="content">
        {/* Hero */}
        <section className="px-5 py-16" style={{ background: "#eef6f8" }}>
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
            <div>
              <h1 className="text-4xl font-bold leading-tight md:text-5xl" style={{ color: PRIMARY }}>
                Low Cost Business Setup in Dubai &amp; Expert Business Consulting
              </h1>
              <ul className="mt-6 space-y-2">
                {heroPoints.map((p) => (
                  <li key={p} className="flex gap-2"><span style={{ color: PRIMARY }}>✔</span>{p}</li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Btn href={WA}>WhatsApp - Instant Reply</Btn>
                <Btn href={`${SITE}/business-setup-cost-in-dubai-mastersheet/`} outline>Pricing Mastersheet</Btn>
              </div>
            </div>
            <LeadForm />
          </div>
        </section>

        {/* Clients */}
        <section className="px-5 py-14">
          <h2 className={H2}>TRUSTED BY HUNDREDS OF BUSINESSES</h2>
          <div className="mx-auto mt-8 grid max-w-6xl grid-cols-2 items-center gap-6 md:grid-cols-4 lg:grid-cols-6">
            {clientLogos.map(([f, alt]) => (
              <img key={f} src={`${UP}/2026/09/${f}`} alt={`${alt} logo`} loading="lazy" className="mx-auto max-h-20 w-auto object-contain" />
            ))}
          </div>
        </section>

        {/* Cost */}
        <section className="px-5 py-14" style={{ background: "#f6f9fa" }}>
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold md:text-4xl" style={{ color: PRIMARY }}>What Low Cost Business Setup in Dubai Actually Costs?</h2>
              <p>A zero visa free zone licence starts at AED 4,999, and a Dubai mainland licence with one visa runs to around AED 19,990. Most first-time founders land between AED 12,000 and AED 20,000 once the licence, establishment card and one residence visa are included. Each additional visa typically adds AED 3,300 to AED 6,000, and regulated activities such as food, finance or healthcare need a further approval before the licence is issued.</p>
              <p>Every quote we issue separates the government or authority fee from the AB Capital processing fee. The authority fee is set by RAKEZ, IFZA, SHAMS, Meydan or the relevant mainland department, and nobody can discount it. Our fee is the only part worth comparing between providers, and it is the part our price match guarantee applies to.</p>
              <p>The costs that catch people out are the ones left off a quote: the establishment card, medical and Emirates ID, the licence renewal twelve months later, and corporate tax registration within ninety days of incorporation. We list all of them upfront, which is why our full price list of 596 services is published rather than sent on request.</p>
              <p><a className="font-semibold underline" style={{ color: PRIMARY }} href={`${SITE}/business-setup-cost-in-dubai-mastersheet/`}>Every figure above is published in full on our Pricing Master List.</a></p>
            </div>
            <img
              src={`${UP}/elementor/thumbs/dubai-scaled-r1gg6o425hlegrm9y7v9orxy3jvj38lfl086dntzk0.jpg`}
              alt="Overhead shot of Dubai at night showcasing glowing highways interwoven like a network, surrounded by towering skyscrapers"
              loading="lazy"
              className="w-full rounded-xl object-cover shadow-lg"
            />
          </div>
        </section>

        {/* Calculator promo */}
        <section className="px-5 py-14 text-center">
          <h2 className={H2}>Calculate your business establishment cost</h2>
          <p className="mx-auto mt-4 max-w-2xl">Calculating your business establishment cost involves tallying initial investments, estimating expenses, and budgeting for a successful launch.</p>
          <div className="mt-6"><Btn href={`${SITE}/business-setup-cost-in-uae/`}>Calculate Now</Btn></div>
        </section>

        {/* Services */}
        <section className="px-5 py-14" style={{ background: "#f6f9fa" }}>
          <div className="mx-auto max-w-6xl">
            <h2 className={H2}>Personalized Solutions to All Your Business Needs</h2>
            <p className="mx-auto mt-4 max-w-3xl text-center">At AB Capital, we specialize in end-to-end business solutions designed to support entrepreneurs and companies across the UAE. From low cost business setup in Dubai &amp; UAE with licensing to compliance, banking assistance, and brand protection, our expert team ensures a smooth and hassle-free journey at every stage of your business lifecycle.</p>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {services.map(([t, d]) => (
                <article key={t} className="rounded-xl bg-white p-6 shadow">
                  <h3 className="text-xl font-bold" style={{ color: PRIMARY }}>{t}</h3>
                  <p className="mt-3 text-sm leading-relaxed">{d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Appointment text="We are just a call or text away. Reach out to us on Whatsapp and our expert business setup consultants will get back to you tocounsel you at every step of your company formation journey." />

        {/* Formation */}
        <section className="px-5 py-14">
          <div className="mx-auto max-w-6xl">
            <h2 className={H2}>Take The First Step Towards Low Cost Company Formation in Dubai</h2>
            <p className="mx-auto mt-4 max-w-3xl text-center">
              Looking for one of the best Business Setup Consultants in Dubai and the UAE, who understand your needs? At{" "}
              <a className="underline" href={`${SITE}/dubai/`}>AB Capital Business Setup Services</a>, Dubai we stand out among one of the top company formation agencies in Dubai, offering low cost business setup in Dubai &amp; UAE. Our expert team ensures a seamless, affordable, and hassle-free company formation process, helping you establish your business with ease.
            </p>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {formation.map((f) => (
                <article key={f.title} className="flex flex-col rounded-xl border border-slate-200 p-6 shadow-sm">
                  <h3 className="text-2xl font-bold" style={{ color: PRIMARY }}>{f.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed">{f.text}</p>
                  <ul className="mt-4 flex-1 space-y-1 text-sm">
                    {f.perks.map((p) => <li key={p}>✔ {p}</li>)}
                  </ul>
                  <div className="mt-5"><Btn href={WA}>Avail Now</Btn></div>
                </article>
              ))}
            </div>
            <p className="mx-auto mt-8 max-w-4xl text-center text-xs text-slate-500">Disclaimer : AB Capital Services FZC is an independent corporate consultancy. We provide advisory and document preparation services. We are not an official government entity, and clients can choose to apply directly through official government portals for standard statutory fees.</p>
          </div>
        </section>

        {/* E-invoicing */}
        <section className="px-5 py-14 text-center" style={{ background: "#eef6f8" }}>
          <h2 className={H2}>Approved ASP E-Invoicing Through Our Partner Ardentax</h2>
          <p className="mx-auto mt-4 max-w-3xl">AB Capital delivers e-invoicing through our accreditation partner, Ardentax IT Solutions - FZCO, which is listed on the Ministry of Finance register of Accredited Service Providers.</p>
          <div className="mt-6"><Btn href={`${SITE}/e-invoicing-service-provider-uae/`}>Know more about e-Invoicing</Btn></div>
        </section>

        {/* Partners */}
        <section className="px-5 py-14">
          <h4 className="text-center text-2xl font-bold">Partners</h4>
          <div className="mx-auto mt-8 grid max-w-6xl grid-cols-2 items-center gap-6 md:grid-cols-4 lg:grid-cols-6">
            {partners.map(([f, alt]) => (
              <img key={f} src={`${UP}/al_opt_content/IMAGE/abcapital.ae/wp-content/uploads/2025/12/${f}`} alt={`${alt} logo`} loading="lazy" className="mx-auto max-h-16 w-auto object-contain" />
            ))}
          </div>
        </section>

        {/* Quiz */}
        <section className="px-5 py-14 text-center text-white" style={{ background: PRIMARY }}>
          <h2 className={H2}>Which UAE Business License Do I Need?</h2>
          <p className="mx-auto mt-4 max-w-3xl">Not sure which UAE business license suits your business? Take our free 60 second quiz and instantly find out if you need a Commercial, Professional, Trading, Industrial License or Freelance Permit.</p>
          <a className="mt-6 inline-block rounded-md bg-white px-6 py-3 font-semibold" style={{ color: PRIMARY }} href={`${SITE}/which-uae-business-license-do-i-need/`}>Take the Free Quiz →</a>
        </section>

        {/* Packages */}
        <section className="px-5 py-14">
          <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-4">
            {packages.map((p) => (
              <article key={p.name} className="flex flex-col rounded-xl border border-slate-200 p-6 shadow-sm">
                <span className="self-start rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold">{p.tier}</span>
                <h4 className="mt-3 text-xl font-bold" style={{ color: PRIMARY }}>{p.name}</h4>
                <p className="text-sm text-slate-500">{p.visa}</p>
                <p className="mt-3 text-3xl font-extrabold"><span className="text-base font-semibold">AED </span>{p.price}*</p>
                <ul className="my-4 flex-1 space-y-1 text-sm">
                  {p.perks.map((x) => <li key={x}>✔ {x}</li>)}
                </ul>
                <Btn href={WA}>Get Started</Btn>
                <p className="mt-2 text-xs text-slate-500">*T&amp;C Apply</p>
              </article>
            ))}
          </div>
        </section>

        {/* Case studies */}
        <section className="px-5 py-14" style={{ background: "#f6f9fa" }}>
          <div className="mx-auto max-w-6xl">
            <h4 className="text-center text-3xl font-bold">Case Studies</h4>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {cases.map(([t, img, href]) => (
                <article key={t} className="overflow-hidden rounded-xl bg-white shadow">
                  <img src={img} alt={t} loading="lazy" className="aspect-square w-full object-cover" />
                  <div className="p-5">
                    <h4 className="font-bold">{t}</h4>
                    <a className="mt-3 inline-block font-semibold underline" style={{ color: PRIMARY }} href={href}>Read Case Study</a>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-8 text-center"><Btn href={`${SITE}/case-studies/`}>View all Case Studies</Btn></div>
          </div>
        </section>

        {/* Banks */}
        <section className="px-5 py-14">
          <h2 className={H2}>Associated UAE Banks</h2>
          <div className="mx-auto mt-8 grid max-w-6xl grid-cols-2 items-center gap-6 md:grid-cols-4 lg:grid-cols-8">
            {banks.map(([f, alt]) => (
              <img key={f} src={`${UP}/al_opt_content/IMAGE/abcapital.ae/wp-content/uploads/2026/06/${f}`} alt={alt} loading="lazy" className="mx-auto max-h-14 w-auto object-contain" />
            ))}
          </div>
        </section>

        {/* Transparent pricing */}
        <section className="px-5 py-14" style={{ background: "#eef6f8" }}>
          <h4 className="text-center text-3xl font-bold">Fair &amp; Transparent Pricing</h4>
          <div className="mx-auto mt-8 grid max-w-5xl gap-6 md:grid-cols-3">
            {pricingBoxes.map(([icon, t, d]) => (
              <div key={t} className="rounded-xl bg-white p-6 text-center shadow">
                <img src={`${UP}/al_opt_content/IMAGE/abcapital.ae/wp-content/uploads/2025/07/${icon}`} alt="" className="mx-auto h-12 w-auto" />
                <h3 className="mt-3 text-xl font-bold">{t}</h3>
                <p className="mt-2 text-sm">{d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Comparison */}
        <section className="px-5 py-14">
          <div className="mx-auto max-w-6xl">
            <h2 className={H2}>Which Options To Select For Company Registration In Dubai</h2>
            <p className="mt-3 text-center">Choose the best company formation package according to your business model, business activity and jurisdiction in UAE.</p>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead>
                  <tr className="text-white" style={{ background: PRIMARY }}>
                    <th className="p-3" />
                    <th className="p-3">Mainland</th>
                    <th className="p-3">Freezone</th>
                    <th className="p-3">Offshore</th>
                  </tr>
                </thead>
                <tbody>
                  {compare.map(([k, a, b, c]) => (
                    <tr key={k} className="border-b border-slate-200 align-top odd:bg-slate-50">
                      <th className="p-3 font-semibold">{k}</th>
                      <td className="p-3">{a}</td>
                      <td className="p-3">{b}</td>
                      <td className="p-3">{c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Instagram */}
        <section className="px-5 py-14 text-center" style={{ background: "#f6f9fa" }}>
          <h2 className={H2}>Watch our latest story</h2>
          <h3 className="mt-4 text-xl font-bold">abcapital.ae</h3>
          <p>Accounting | Auditing | Taxation | Business Formation | Banking Solutions</p>
          <p>Contact us - +971523655193 · info@abcapital.ae</p>
          <div className="mt-6"><Btn href="https://www.instagram.com/abcapital.ae/">Follow on Instagram</Btn></div>
        </section>

        {/* About / stats */}
        <section className="px-5 py-14">
          <div className="mx-auto max-w-5xl">
            <h4 className="text-center text-5xl font-extrabold" style={{ color: PRIMARY }}>10+</h4>
            <h4 className="text-center text-2xl font-bold">Years of Experience</h4>
            <div className="mt-6 space-y-4">
              <p>AB Capital Services FZC is a one-stop solution offering low cost business setup in Dubai, value-added solutions to address all your business needs under one roof. Our commitment to the highest professional ethics and service quality sets us apart as we assign personal consultant for each of our client so we have the fastest TAT and give you the best results.</p>
              <p>With a rapidly expanding team of qualified and dedicated professionals, we bring an innovative and commercial approach to tackle the challenges of today’s dynamic business environment. Our comprehensive services include VAT-Compliant Accounting, Audit Services, Financial Management Advisory, Corporate Finance, Feasibility Studies, Business Plans, Banking Solutions, Business Consultancy, Fast Company Formation, PRO Services, Liquidation Services, Tax Residency Certificates, and Offshore Company Formation assistance.</p>
              <p>We provide a fresh perspective, creative insights, and industry benchmarking to help you view your business in new ways through Business Analysis. Acting as a sounding board for critical financial decisions, we offer dependable strategic leadership based on our extensive experience and knowledge.</p>
              <p className="text-xs text-slate-500">*Figures current as at December 2026 and updated quarterly.</p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
              {stats.map(([l, s]) => (
                <div key={l} className="rounded-xl p-4 text-center text-white" style={{ background: PRIMARY }}>
                  <div className="text-3xl font-extrabold">0{s}</div>
                  <div className="text-sm">{l}</div>
                </div>
              ))}
            </div>
            <p className="mt-2 text-center text-xs text-slate-400">The live site animates these counters from 0; exact target values are set by script and were not captured.</p>
          </div>
        </section>

        {/* Blogs */}
        <section className="px-5 py-14" style={{ background: "#f6f9fa" }}>
          <div className="mx-auto max-w-6xl">
            <h4 className="text-center text-3xl font-bold">Trending Blogs</h4>
            <p className="mt-3 text-center">Read through our extensive guides on business setup in Dubai and navigate through the complexities of starting a business in Dubai.</p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {blogs.map((b) => (
                <a key={b.href} href={b.href} className="overflow-hidden rounded-xl bg-white shadow transition hover:-translate-y-1">
                  <img src={b.img} alt={b.title} loading="lazy" className="aspect-video w-full object-cover" />
                  <h3 className="p-5 text-lg font-bold">{b.title}</h3>
                </a>
              ))}
            </div>
            <div className="mt-8 text-center"><Btn href={`${SITE}/blog-page/`}>Read All Blogs</Btn></div>
          </div>
        </section>

        {/* Quiz promo + checklist */}
        <section className="px-5 py-14">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
            <div className="rounded-xl p-8 text-white" style={{ background: PRIMARY }}>
              <p className="text-sm font-semibold uppercase">Free Business Setup Quiz</p>
              <h2 className="mt-2 text-3xl font-bold">Mainland or Free Zone?</h2>
              <h3 className="mt-3 text-base font-normal">Confused between UAE Mainland and Free Zone company setup? Answer 5 quick questions and discover which business structure saves you more money and suits your goals.</h3>
              <p className="mt-4 flex flex-wrap gap-2 text-sm">
                {["🏙️ Mainland", "🏢 Free Zone", "💰 Cost Comparison", "📍 Dubai & UAE", "🌍 100% Ownership"].map((t) => (
                  <span key={t} className="rounded-full bg-white/15 px-3 py-1">{t}</span>
                ))}
              </p>
              <a className="mt-6 inline-block rounded-md bg-white px-6 py-3 font-semibold" style={{ color: PRIMARY }} href={`${SITE}/mainland-vs-free-zone-uae-quiz/`}>🎯 Find My Best Option</a>
              <p className="mt-3 text-xs">Free · Instant result · No sign-up needed</p>
            </div>
            <div className="rounded-xl border border-slate-200 p-8">
              <h4 className="text-2xl font-bold">Complete Dubai Business Setup Checklist 2027</h4>
              <p className="mt-3">Download our comprehensive 2027 Dubai Company Setup Checklist in PDF covering Mainland, Free Zone, and Offshore formation. This step-by-step guide includes document requirements, timelines, tax registration, visa processing, and expert tips to fast-track your business setup in Dubai.</p>
              <div className="mt-5"><Btn href={`${UP}/2026/05/AB_Capital_Company_Setup_Checklist_2026-2.pdf`}>dubai company setup checklist free PDF download</Btn></div>
            </div>
          </div>
        </section>

        {/* Ready CTA */}
        <section className="px-5 py-14" style={{ background: "#eef6f8" }}>
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold md:text-4xl" style={{ color: PRIMARY }}>Ready to Take Your Business to New Heights?</h2>
              <p className="mt-4">Get a free consultation right away if you’re seeking for the top team of professionals to setup your business in Dubai that too affordable &amp; fast. Expert assistance for mainland and free zone businesses, fast licensing, low-cost business setup services in Dubai &amp; UAE.</p>
            </div>
            <LeadForm />
          </div>
        </section>

        {/* Q&A cards */}
        <section className="px-5 py-14">
          <div className="mx-auto max-w-6xl">
            <h2 className={H2}>Business Setup in Dubai: Your Questions Answered</h2>
            <p className="mt-3 text-center">The six things people ask us most often, answered with real numbers rather than estimates.</p>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {topFaqs.map(([q, a, link]) => {
                const [href, label] = link.split("|");
                return (
                  <article key={q} className="rounded-xl border border-slate-200 p-6">
                    <h3 className="text-lg font-bold">{q}</h3>
                    <p className="mt-2 text-sm">{a}</p>
                    <a className="mt-3 inline-block text-sm font-semibold underline" style={{ color: PRIMARY }} href={href}>{label}</a>
                  </article>
                );
              })}
            </div>
            <p className="mt-8 text-center">Every price we quote is published in full, with the authority fee and our fee shown separately.</p>
            <div className="mt-4 text-center"><Btn href={`${SITE}/business-setup-cost-in-dubai-mastersheet/`}>See the full price list →</Btn></div>
          </div>
        </section>

        {/* FAQ accordion */}
        <section className="px-5 py-14" style={{ background: "#f6f9fa" }}>
          <div className="mx-auto max-w-4xl">
            <h4 className="text-center text-3xl font-bold">Frequently Asked Questions</h4>
            {faqGroups.map((g) => (
              <div key={g.group} className="mt-8">
                <h5 className="mb-3 text-lg font-bold" style={{ color: PRIMARY }}>{g.group}</h5>
                {g.items.map(([q, a]) => (
                  <details key={q} className="mb-2 rounded-lg bg-white p-4 shadow-sm">
                    <summary className="cursor-pointer font-semibold">{q}</summary>
                    <p className="mt-2 text-sm">{a}</p>
                  </details>
                ))}
              </div>
            ))}
            <div className="mt-8">
              {generalFaqs.map(([q, a]) => (
                <details key={q} className="mb-2 rounded-lg bg-white p-4 shadow-sm">
                  <summary className="cursor-pointer font-semibold">{q}</summary>
                  <div className="mt-2 space-y-1 text-sm">
                    {a.split("\n").map((l) => <p key={l}>{l}</p>)}
                    {q.startsWith("Do you offer") && (
                      <a className="font-semibold underline" style={{ color: PRIMARY }} href={`${SITE}/book-a-call/`}>Click to learn more or book your free session!</a>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Appointment text="We are just a call or text away. Reach out to us and our senior business setup consultants will get back to you tocounsel you at every step of your company formation journey." />

        {/* Reviews */}
        <section className="px-5 py-14">
          <div className="mx-auto max-w-6xl">
            <h2 className={H2}>Our Customer Reviews</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {reviews.map(([n, t]) => (
                <article key={n} className="rounded-xl border border-slate-200 p-5">
                  <p className="text-xs text-slate-500">Posted on Google</p>
                  <h3 className="font-bold">{n}</h3>
                  <p className="mt-2 text-sm">{t}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Corporate tax */}
        <section className="px-5 py-14 text-center text-white" style={{ background: PRIMARY }}>
          <h4 className="text-3xl font-bold">Register for Corporate Tax</h4>
          <p className="mx-auto mt-3 max-w-2xl">After company registration, it is mandatory to register for corporate tax within 90 days of company incorporation to avoid penalties.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a className="rounded-md bg-white px-6 py-3 font-semibold" style={{ color: PRIMARY }} href={`${UP}/2025/06/CT-Tax-guide-2025.pdf`}>SEE TAX GUIDE</a>
            <a className="rounded-md border-2 border-white px-6 py-3 font-semibold" href={WA}>Quickly Enquire on Whatsapp</a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 px-5 py-12 text-sm text-slate-300">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4">
          <div>
            <img src={`${UP}/al_opt_content/IMAGE/abcapital.ae/wp-content/uploads/2023/07/FTA-Certified-Tax-Agency-min-820.png.bv.webp`} alt="AB Capital" className="h-14 w-auto rounded bg-white p-1" />
            <p className="mt-3">One stop solution for all your business needs with Low Cost Business Setup in Dubai, UAE &amp; Price Match Guarantee</p>
            <div className="mt-3 flex flex-wrap gap-3">
              {socials.map(([n, h]) => <a key={n} href={h} target="_blank" rel="noreferrer" className="underline">{n}</a>)}
            </div>
          </div>
          <div>
            <h4 className="mb-3 font-bold text-white">Company</h4>
            <ul className="space-y-1">{footerCompany.map(([l, h]) => <li key={l}><a href={h}>{l}</a></li>)}</ul>
          </div>
          <div>
            <h4 className="mb-3 font-bold text-white">Contact</h4>
            <ul className="space-y-1">
              <li><a href="tel:+971585699300">+971 585699300</a></li>
              <li><a href="tel:+971585619500">+971 585619500</a></li>
              <li><a href="tel:042836127">(04) 283 6127</a></li>
              <li><a href="mailto:info@abcapital.ae">info@abcapital.ae</a></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-bold text-white">Address</h4>
            <a href="https://www.google.com/maps?daddr=Al+Tawhidi+Building+1+Office+NO+404+-+near+ADCB+Bank+-+Bur+Dubai+-+Dubai+-+United+Arab+Emirates">Office No 404, Al Tawhidi Building, Bank Street, Bur Dubai, UAE</a>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl border-t border-slate-700 pt-6 text-xs">
          <p>© 2026. All Rights Reserved, <a className="underline" href={SITE}>AB Capital Services FZC Dubai, UAE</a></p>
          <p className="mt-2">“AB Capital Services FZC is an independent corporate consultancy providing Low Cost Business Setup in Dubai and other servies. We provide advisory and document preparation services. We are not an official government entity, and clients can choose to apply directly through official government portals for standard statutory fees.” <a className="underline" href={SITE}>AB CAPITAL SERVICES FZC</a> License Number 1543 from SRTIP, SHARJAH. Carrying TRN Number -104126416700003. Also visit <a className="underline" href="https://abcapital.uk">AB Capital UK</a> &amp; <a className="underline" href="https://abcapitalglobal.com">AB Capital Global</a> Providing <a className="underline" href="https://abcapitalglobal.com/low-cost-business-setup-in-dubai/">Low-Cost Business Setup in Dubai</a></p>
        </div>
      </footer>
    </div>
  );
}
