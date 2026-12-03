import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import BlogLayout from '@/components/BlogLayout'
import SidebarFestiveSeasonScam from '@/components/blog/SidebarFestiveSeasonScam'
import { blogPostingSchema, breadcrumbListSchema, faqPageSchema, itemListSchema, jsonLd, personSchema } from '@/lib/seo/schema'

const title = 'Festive Season Scam India: How Scammers Exploit Diwali, Dussehra and Navratri'
const description = 'Fake Diwali sales, fake gifting portals, fake charity collections and counterfeit festive products. Scammers work hardest when Indians shop hardest. Here is every festive scam type before the season starts.'
const url = 'https://rakshaai.co/blog/festive-season-scam-india'
const image = '/blog/blog60/festive-season-scam-india-hero.jpg'
const publishedAt = '2026-09-02T00:00:00.000Z'

export const metadata: Metadata = {
    title: { absolute: 'Festive Season Scam India: How Scammers Exploit Diwali and Navratri | RakshaAI' },
    description: 'Fake Diwali sales, fake gifting portals, fake charity collections, counterfeit festive products. Scammers work hardest when Indians shop hardest. Here is every festive scam type before the season starts.',
    keywords: ['festive season scam India 2026', 'Diwali scam India 2026', 'fake festive sale India', 'Big Billion Day scam India', 'fake Diwali gifting portal India', 'festive charity scam India', 'how to shop safely during festive season India', 'counterfeit Diwali product India', 'Navratri ticket scam India', 'fake cashback offer India'],
    authors: [
        { name: 'Rabinarayan Pradhan', url: 'https://rakshaai.co/author/rabinarayan-pradhan' },
        { name: 'RakshaAI Threat Intelligence Team', url: 'https://rakshaai.co' },
    ],
    alternates: { canonical: url },
    robots: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
    openGraph: {
        title: 'Festive Season Scam India: 7 Frauds to Avoid Before Diwali and Navratri 2026',
        description: 'Fake sale sites, fake gifting portals, fake charities, counterfeit products. Scammers work hardest when Indians shop hardest. Share this before the festive season starts.',
        url,
        type: 'article',
        siteName: 'RakshaAI',
        locale: 'en_IN',
        publishedTime: publishedAt,
        modifiedTime: publishedAt,
        authors: ['RakshaAI Threat Intelligence Team', 'Rabinarayan Pradhan'],
        tags: ['Festive Season Scam India', 'Diwali Scam India', 'Fake Festive Sale', 'E-Commerce Fraud', 'September 2026'],
        images: [{ url: image, width: 1200, height: 630, alt: 'Festive season scam India 2026, fake Diwali sale website gifting fraud' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: '7 Festive Season Scams to Watch Before Navratri and Diwali 2026',
        description: 'Fake Diwali sales, fake gifting portals, fake charities. Know before you shop. Share this in every family WhatsApp group before Navratri starts.',
        images: [image],
    },
}

const faqs = [
    { question: 'How do I verify a Diwali sale website is real and not fake in India?', answer: 'Check that the URL is exactly the real platform, so flipkart.com, amazon.in or myntra.com, and not a variation such as flipkart-sale.com, amazon-indiasale.com or flipkart-diwali-offer.com. Festive fraud runs on lookalike domains, and researchers repeatedly find them clustered on cheap new extensions such as .shop, .top, .xyz and .cn. Open the site at rakshaai.co before you enter card details, because a domain registered three weeks ago with no reviews and no business identity is the single strongest signal you are on a fake. Then apply the arithmetic test. If the deal is impossible, for example a current generation iPhone at 90 percent off, it is not a deal at all. During one sale period India Today identified 11 Flipkart lookalike sites advertising iPhones for under Rs 1,000. Nobody sells a phone at that price, and no genuine platform asks you to pay a stranger by UPI to complete an order.' },
    { question: 'Are festive cashback offers from banks real?', answer: 'Bank and credit card cashback offers during the festive season are real, and that is exactly why the fake versions work. Scammers build portals that mimic a bank offer page, then either harvest your card number, CVV and OTP, or charge a small processing or activation fee to a fake account. The rule that removes the risk entirely is to never reach a cashback offer through a link. Log in to your bank app or your card issuer app yourself, and read the offer inside the official app or the official website you typed. A genuine cashback offer will always be visible there, because the bank has to publish the terms. If an offer exists only in an SMS, an email, a WhatsApp forward or a social media advertisement, treat it as a phishing page until you have found the same offer inside your own bank app.' },
    { question: 'How do I know if a Diwali charity collection is legitimate?', answer: 'Legitimate charities publish their registration details, including FCRA registration where they receive foreign contributions, and most established ones are listed on GiveIndia, which vets the organisations it lists. Never donate through a QR code or a UPI ID shared in a WhatsApp forward, pasted on a poster, or stuck on a board near a pandal or a temple. In 2023 the Badrinath Kedarnath Temple Committee filed a police complaint after boards soliciting donations through QR codes appeared at the temples, boards the committee had not put up. A QR code is just a container for a payment address, and anyone can print one and stick it anywhere. Donate by going to the charity official website yourself, or through GiveIndia.org, and keep the receipt for your records and for 80G purposes.' },
    { question: 'What are the most common scam product categories during Diwali in India?', answer: 'Four categories carry the most risk. Gold and jewellery is first, because hallmark fraud is an established industry. BIS enforcement teams have seized jewellery carrying spurious BIS markings along with the laser marking machines used to imprint them, and have found unlicensed hallmarking centres operating in multiple districts, while a Rajasthan case involved copper and brass sold as 22 carat gold. Buy only from a BIS registered jeweller and verify the six digit HUID in the BIS CARE app before you pay. Electronics is second, where the risk is a non genuine or non functional unit sold through a lookalike site or a social media seller. Decorations and diyas are third, where the harm is inferior goods at inflated prices rather than outright theft. Sweets and dry fruits from unverified sellers are fourth, where adulteration is a food safety issue rather than a cyber one. In every category, the defence is the same: a verified seller, a traceable payment and a written invoice.' },
    { question: 'What should I do if I was scammed during a festive sale in India?', answer: 'Move in the first hour, because that is when money can still be held. Call 1930, the national cybercrime helpline, and file at cybercrime.gov.in the same day, quoting the transaction reference. Raise a chargeback or a dispute with your bank or card issuer immediately if you paid by card, and report the transaction as unauthorised in writing so the bank has a dated record. If you bought through a real marketplace, open a complaint on the platform as well, because platform protection covers non delivery and counterfeit goods. For a consumer grievance about a product or a refund, file at consumerhelpline.gov.in or call the National Consumer Helpline on 1915. Finally, report the fake sale website at rakshaai.co so the next shopper who checks that domain sees a warning instead of a discount.' },
    { question: 'Why is the festive season the peak period for online fraud in India?', answer: 'Because everything a scammer needs is supplied by the season itself. Volume rises, so a fake shop sits inside a flood of genuine offers instead of standing out. Urgency is normal, because real sales genuinely do run for 48 hours, which means a countdown timer stops being suspicious. Unfamiliar sellers are normal, because people buy gifts from places they have never bought from before. Large payments to new merchants are normal. And distraction is at its highest, because people are travelling, cooking, hosting and shopping at the same time. McAfee festive season research for India found that 69 percent of festive shoppers were exposed to scams, that around one in three fell victim, and that 37 percent of those victims lost money. The season does not create new fraud techniques. It removes the context in which the old ones look strange.' },
    { question: 'Is it safe to buy from an Instagram or WhatsApp seller during the festive season?', answer: 'It can be, but only with the protections a marketplace would otherwise give you, because a social media seller gives you none of them by default. There is no escrow, no dispute window, no verified identity and often no return address. Three rules make it survivable. First, verify the business itself rather than the page, so check the GSTIN, a working landline or address, and the domain if they have one, before you pay. Second, pay in a way that can be reversed, so a credit card or cash on delivery, and never a UPI transfer to a personal ID, because a UPI push payment to an individual has no buyer protection and is extremely difficult to recover. Third, screenshot the product listing, the price, the chat and the payment confirmation, because if the seller deletes the account, those screenshots become your only evidence for the bank and for cybercrime.gov.in.' },
]

const scamTypes = [
    { name: 'Fake big sale websites cloning real platforms', description: 'Lookalike domains impersonating Flipkart, Amazon, Myntra and brand stores, advertising impossible discounts on phones, electronics and jewellery, and taking payment by UPI to a personal ID.' },
    { name: 'Fake Diwali gifting portals', description: 'Corporate and bulk gifting sites that collect advance payment for hampers, sweets and gift cards, deliver nothing, and disappear once the festival passes. Gift card requests impersonating a boss belong here too.' },
    { name: 'WhatsApp festive offer forwards', description: 'Fake coupons, lucky draws and deal codes circulated as forwards, leading to phishing pages that harvest card details, or to APK files that hand over remote access to the phone.' },
    { name: 'Charity and donation scams near festivals', description: 'Unverified QR codes and UPI IDs on boards, posters and forwards near pandals and temples, collecting donations that reach a private account rather than a registered charity.' },
    { name: 'Counterfeit festive products', description: 'Fake or under carat gold with spurious hallmarks, non genuine electronics, inferior decorations at inflated prices, and adulterated sweets and dry fruits from unverified sellers.' },
    { name: 'Fake booking sites for Dussehra and Navratri events', description: 'Garba and dandiya season passes, Durga Puja events and concerts sold as counterfeit passes or through pages that vanish, sometimes with holograms convincing enough to pass at the gate.' },
    { name: 'Festival cashback and reward point fraud', description: 'Fake bank cashback portals and reward point expiry warnings that capture card number, CVV and OTP, or charge a small activation fee to a fraudulent account.' },
]

const safeShoppingRules = [
    { name: 'Type sale URLs directly, never open them from SMS or WhatsApp', description: 'Reaching a sale by typing flipkart.com or amazon.in yourself removes the entire category of lookalike domain fraud in one step, because you can only land on the real platform.' },
    { name: 'Check any unfamiliar sale website at rakshaai.co before entering card details', description: 'Domain age, SSL, blacklist status and business identity take seconds to check and expose the fakes, which are almost always registered weeks before the season.' },
    { name: 'Treat 70 to 90 percent off on genuine brands as proof of a fake', description: 'Authorised sellers cannot sustain those margins on current generation electronics or hallmarked gold. An impossible price is not a deal, it is the bait.' },
    { name: 'Use a credit card or cash on delivery for new or unfamiliar sellers', description: 'Card payments carry chargeback rights and marketplace payments carry platform protection. A UPI push payment to a personal ID has neither and is very hard to recover.' },
    { name: 'Verify cashback and reward offers inside your bank app only', description: 'Log in yourself and read the offer in the official app or website. If the offer exists only in a message or an advertisement, it is a phishing page.' },
    { name: 'Never donate through a QR code or link shared in a group', description: 'Donate at the charity official website or through GiveIndia.org. Anyone can print a QR code and stick it on a board near a pandal.' },
    { name: 'Track every purchase and screenshot the confirmation immediately', description: 'Non delivery is the most common festive outcome. Screenshots of the listing, the price, the chat and the payment are what a bank dispute and a cybercrime complaint are built on.' },
]

const verifySteps = [
    { name: 'Read the domain character by character before anything else', description: 'flipkart-diwali-offer.com is not flipkart.com. Check the extension too, because festive fraud clusters on cheap new extensions such as .shop, .top, .xyz and .cn.' },
    { name: 'Check the domain age and safety record at rakshaai.co', description: 'A domain registered three weeks before Navratri, with no reviews and no business identity, is a seasonal shop built to close. Age is the hardest signal for a scammer to fake.' },
    { name: 'Apply the price arithmetic', description: 'Work out the rupee discount, not the percentage. A phone listed at Rs 8,999 against a market price of Rs 89,999 means a stranger is offering to hand you Rs 81,000. Nobody does that.' },
    { name: 'Look at what the checkout is actually asking for', description: 'A genuine platform checkout does not ask you to send UPI to a personal ID, does not ask for the OTP outside the payment screen, and does not add a GST or clearance fee after the price.' },
    { name: 'Test the reviews rather than counting them', description: 'Five reviews all rated five stars, posted in the same week, in the same tone, are marketing copy. Look for dated reviews, photographs and complaints, because real listings have complaints.' },
    { name: 'Find the business behind the site', description: 'A real seller publishes a GSTIN, a registered address, a working phone number and return and refund policies that name a company. A blank contact page means there is nobody to chase.' },
    { name: 'Verify the physical goods separately where it matters', description: 'For gold, buy from a BIS registered jeweller and check the six digit HUID in the BIS CARE app before paying. For electronics, confirm the seller is the brand or an authorised seller.' },
]

const schemas = [
    blogPostingSchema({
        headline: 'Festive Season Scam India: How Scammers Exploit Diwali, Dussehra and Navratri',
        description: '7 festive season scam types in India, covering fake sale sites, gifting portals, charity fraud and counterfeit products, with a safe shopping guide for Navratri, Dussehra and Diwali 2026.',
        url: '/blog/festive-season-scam-india',
        image,
        datePublished: publishedAt,
        dateModified: publishedAt,
        author: personSchema({ name: 'Rabinarayan Pradhan', jobTitle: 'Cybersecurity Writer', url: '/author/rabinarayan-pradhan', image: '/authors/rabinarayan-pradhan.jpeg', sameAs: ['https://www.linkedin.com/in/rabinarayan-pradhan-14ab9422b/'] }),
        section: 'Seasonal Scam Alerts',
        keywords: ['festive season scam India 2026', 'Diwali scam India 2026', 'fake festive sale India', 'Big Billion Day scam India', 'fake Diwali gifting portal India', 'festive charity scam India', 'counterfeit Diwali product India'],
        wordCount: 2600,
    }),
    itemListSchema({
        name: 'The 7 festive season scam types to watch for in India',
        description: 'Seven fraud formats that peak during Navratri, Dussehra and Diwali in India, from fake sale websites and gifting portals through charity QR fraud, counterfeit goods, fake event passes and cashback fraud.',
        url: '/blog/festive-season-scam-india#seven-scam-types',
        items: scamTypes,
    }),
    itemListSchema({
        name: 'How to shop safely during festive season in India',
        description: 'Seven rules for safe festive shopping in India, covering direct URLs, website checks, impossible discounts, reversible payments, cashback verification, charity donations and purchase tracking.',
        url: '/blog/festive-season-scam-india#safe-shopping-rules',
        items: safeShoppingRules,
    }),
    itemListSchema({
        name: 'How to verify a festive offer or sale website before buying',
        description: 'A seven step check for any unfamiliar festive sale website in India, from reading the domain and checking its age through price arithmetic, checkout behaviour, reviews and business identity.',
        url: '/blog/festive-season-scam-india#how-to-verify',
        items: verifySteps,
    }),
    faqPageSchema(faqs),
    breadcrumbListSchema([
        { name: 'Home', url: '/' },
        { name: 'Blog', url: '/blog' },
        { name: 'Festive Season Scam India', url: '/blog/festive-season-scam-india' },
    ]),
]

function Source({ href, children }: { href: string; children: ReactNode }) {
    return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

function CaseCard({ label, headline, meta }: { label: string; headline: string; meta: string[] }) {
    return (
        <div className="not-prose my-7 overflow-hidden rounded-2xl border-2 border-amber-200 dark:border-amber-900">
            <div className="flex flex-col gap-1 bg-gradient-to-r from-red-700 to-amber-700 px-5 py-4 text-white sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-200">{label}</p>
                <p className="text-base font-extrabold leading-tight sm:text-right">{headline}</p>
            </div>
            <dl className="grid grid-cols-1 gap-x-6 gap-y-2 bg-amber-50 px-5 py-4 sm:grid-cols-2 dark:bg-amber-950/30">
                {meta.map((row) => {
                    const [key, ...rest] = row.split(': ')
                    return (
                        <div key={row} className="flex gap-2 text-xs">
                            <dt className="min-w-[86px] font-bold uppercase tracking-wide text-red-700 dark:text-amber-400">{key}</dt>
                            <dd className="text-gray-800 dark:text-gray-200">{rest.join(': ')}</dd>
                        </div>
                    )
                })}
            </dl>
        </div>
    )
}

const scamColors = [
    'from-red-600 to-red-800',
    'from-orange-600 to-orange-800',
    'from-amber-500 to-amber-700',
    'from-orange-700 to-red-800',
    'from-emerald-600 to-emerald-800',
    'from-purple-600 to-purple-800',
    'from-blue-600 to-blue-800',
]

export default function FestiveSeasonScamIndiaPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />
            <BlogLayout title={title} description="Fake sale sites, fake gifting portals, fake charity QR codes and counterfeit gold peak between Navratri and Diwali. Here are the seven formats, the documented Indian cases, and the checks that take seconds." publishedAt={publishedAt} lastUpdated={publishedAt} readTime="12 min" author="Rabinarayan Pradhan" authorUrl="/author/rabinarayan-pradhan" primaryTool={{ label: 'Check a festive sale website before you pay', href: '/website-safety-checker' }} tags={['Festive Season Scam India', 'Diwali Scam India', 'Fake Festive Sale', 'E-Commerce Fraud']} slug="festive-season-scam-india" sidebar={<SidebarFestiveSeasonScam title={title} description={description} />}>
                <div className="not-prose mb-10 overflow-hidden rounded-2xl shadow-lg">
                    <Image src={image} alt="Festive season scam India 2026, fake Diwali sale website gifting fraud" width={1200} height={630} className="w-full object-cover" priority />
                </div>

                <p>The offer arrives at 10:35 in the morning, in a family WhatsApp group, four days before Dhanteras. Diwali Mega Sale, 90 percent off, today only. An iPhone at Rs 8,999 against a struck through Rs 99,900. Free shipping, cash on delivery, easy returns. The page looks like every other festive banner on the phone that week, because at that point in the calendar every banner looks like that.</p>
                <p>The only thing that separates it from a real sale is the address bar, which reads flashdeals-zone.shop.</p>
                <p><strong>Festive season scam India 2026</strong> is not a different kind of fraud from the rest of the year. It is the same fraud, working better, because the season removes every circumstance that would normally make it look strange. Between Sharad Navratri on 11 October, Dussehra on 19 October, Dhanteras on 6 November and Diwali on 8 November, Indians will buy from sellers they have never used, pay unfamiliar merchants, act on time limited offers and open dozens of forwarded links, all while cooking, travelling and hosting. Every one of those behaviours is unusual in March. In October it is just Tuesday.</p>
                <p>This guide covers the seven festive fraud formats, the documented Indian cases behind each one, the rules that make festive shopping safe, and a check you can run on any unfamiliar sale site in under a minute. Read it now, five weeks before Navratri, rather than after the transfer has gone out.</p>

                <div className="not-prose my-8 rounded-2xl border-2 border-amber-300 bg-amber-50 p-6 dark:border-amber-800 dark:bg-amber-950/40">
                    <p className="mb-3 text-xs font-bold uppercase tracking-widest text-red-700 dark:text-amber-400">The 60 second version</p>
                    <ol className="list-none space-y-2.5">
                        {[
                            'Festive fraud is ordinary fraud that stops looking strange, because urgency and unfamiliar sellers are normal in October',
                            'McAfee found 69 percent of Indian festive shoppers were exposed to scams and around one in three fell victim',
                            'Fake sale sites live on lookalike domains and cheap extensions such as .shop, .top and .xyz',
                            'A 90 percent discount on a current generation phone is the bait, not the deal',
                            'Never pay a festive seller by UPI to a personal ID, because there is no buyer protection on it',
                            'Never donate through a QR code on a board or in a forward, verify the charity yourself',
                            'Check any unfamiliar sale site at rakshaai.co before card entry, and call 1930 the same hour if money has moved',
                        ].map((step, i) => (
                            <li key={step} className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-red-600 text-[11px] font-bold text-white">{i + 1}</span>
                                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{step}</span>
                            </li>
                        ))}
                    </ol>
                </div>

                <h2 id="why-peak-season">Why the Festive Season Is Peak Scam Season in India</h2>
                <p>Fraud does not need new techniques in October. It needs cover, and the festive season supplies more of it than any other period in the Indian calendar.</p>
                <p>Start with the background numbers. CERT-In handled 29,44,248 cybersecurity incidents in 2025, up from 20,41,360 in 2024, a rise of roughly 44 percent in a single year. City level loss figures moved in the same direction. Delhi residents lost about Rs 2,100 crore to cyber fraud in 2025 against roughly Rs 1,100 crore in 2024, and cybersecurity firm SecurEyes put Karnataka losses for 2025 at over Rs 2,000 crore. That is the baseline the festive season lands on top of.</p>
                <p>Now add what the season itself changes. McAfee festive season research for India found that 69 percent of festive shoppers were exposed to scams, that around one in three fell victim, and that 37 percent of those victims lost money. Ninety one percent reported receiving suspicious shopping related messages, and the research put the daily exposure at roughly 12 scam attempts per person across text, email and social media. Seventy two percent said they feared AI driven scams more than the year before, and 69 percent said they had encountered deepfake celebrity endorsements during holiday sales.</p>
                <p>Those numbers describe a specific mechanism, and it is worth naming precisely, because it is what your family is actually up against.</p>
                <p>A fake shop in March stands out. A fake shop in October is one of a thousand banners. A countdown timer in March is suspicious. In October, real sales genuinely do run for 48 hours, so the timer stops being a signal. Buying from a seller you have never used is unusual in March. In October it is how gift shopping works. A large payment to a new merchant is a red flag in March, and completely routine during Dhanteras. And the person making the decision is distracted, hosting, cooking and shopping across four tabs.</p>
                <p>Scammers are not smarter in October. They are simply harder to see, and they know exactly when the window opens.</p>

                <h2 id="seven-scam-types">The 7 Festive Season Scam Types to Watch For</h2>
                <p>These are the seven formats that dominate the Indian festive season. They overlap and they often chain together, but each one has a distinct entry point and a distinct defence.</p>

                <div className="not-prose my-8 overflow-hidden rounded-2xl shadow-md">
                    <Image src="/blog/blog60/festive-season-scam-types-india.jpg" alt="7 festive season scam types India 2026, fake sale gifting WhatsApp charity counterfeit booking cashback" width={900} height={506} className="mx-auto h-auto w-full" />
                </div>

                <div className="not-prose my-8 overflow-hidden rounded-2xl border-2 border-slate-200 bg-slate-900 p-5 dark:border-slate-700 sm:p-7">
                    <p className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-amber-400">Seven festive fraud formats</p>
                    <p className="mb-6 text-sm text-slate-300">What each one looks like between Navratri and Diwali, and where the money actually goes</p>
                    <ol className="space-y-3">
                        {scamTypes.map((scam, i) => (
                            <li key={scam.name} className={`rounded-xl bg-gradient-to-r ${scamColors[i]} p-4 text-white`}>
                                <p className="mb-1 flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide">
                                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/25 text-[11px]">{i + 1}</span>
                                    {scam.name}
                                </p>
                                <p className="text-xs leading-relaxed text-white/90">{scam.description}</p>
                            </li>
                        ))}
                    </ol>
                </div>

                <h3 id="scam-1-fake-sale-sites">Scam 1: Fake Big Sale Websites Cloning Real Platforms</h3>
                <p>This is the largest category by volume and the one the hero image at the top of this article shows. A <strong>fake festive sale India</strong> operation registers a domain that reads almost like a real platform, builds a storefront on a template, buys social media advertising, and runs until the payments stop clearing.</p>
                <p>The domain is the tell. Real platforms are flipkart.com, amazon.in and myntra.com. Fake ones read flipkart-diwali-offer.com, amazon-indiasale.com or a generic name on a cheap extension such as flashdeals-zone.shop. Research into the 2025 holiday period identified more than 2,000 newly created domains targeting peak shopping, including over 1,000 fraudulent .shop sites impersonating established brands such as Apple, Samsung, Ray-Ban and Dell, many of them sharing hosting infrastructure and sitting behind a reverse proxy to frustrate takedowns.</p>
                <p>India specific work has found the same pattern with festive keywords attached. CloudSEK researchers documented 828 unique malicious domains pulled from the Facebook Ads Library, running phishing campaigns against e-commerce, recharge, jewellery, crypto and gambling audiences, with domains built by typosquatting real brands. Domains containing Diwali and Pooja keywords were hosted on a Hong Kong based network and redirected to Chinese betting pages, and one jewellery e-commerce site registered in early October pushed visitors to download an Android application carrying a trojan. CERT-In has separately warned about festival themed campaigns impersonating well known brands, circulated on WhatsApp, Telegram and Instagram, with links predominantly on .cn, .top and .xyz extensions.</p>
                <p>The economics are visible on the page if you do the arithmetic in rupees rather than percentages. During one sale period, India Today identified 11 Flipkart lookalike sites advertising iPhones for under Rs 1,000. Nobody is handing a stranger a phone and Rs 80,000 of goodwill. Our <Link href="/blog/online-shopping-scam-india">online shopping scam guide</Link> covers the non festive version of this format in more detail.</p>

                <h3 id="scam-2-gifting-portals">Scam 2: Fake Diwali Gifting Portals</h3>
                <p>The <strong>fake Diwali gifting portal India</strong> variant targets a different buyer, and often a corporate one. Hampers, sweets, dry fruits and branded gift sets are bought in bulk, in advance, from vendors the buyer has never used, on a deadline that cannot slip. That combination is close to ideal for an advance payment fraud: the goods are not expected immediately, so the absence of delivery is not noticed for weeks, and by the time it is, the festival has passed and the portal has gone.</p>
                <p>The consumer version runs through gift cards, and it chains neatly into an impersonation scam. In one documented Bengaluru case, a technology professional lost Rs 4.35 lakh after receiving a message that appeared to come from his own boss, asking him to buy Apple gift vouchers as Diwali gifts for the team. Gift cards are the perfect instrument for this because the value transfers the moment the code is shared, and there is nothing to reverse afterwards.</p>
                <p>Two rules cover both versions. Any bulk gifting vendor gets verified as a business before any advance is paid, meaning a GSTIN, a registered address and a working landline. And any request to buy gift cards, from anyone, is confirmed by voice on a number you already have, never by replying to the message that made the request.</p>

                <h3 id="scam-3-whatsapp-forwards">Scam 3: WhatsApp Festive Offer Forwards</h3>
                <p>The forward is the delivery mechanism for most of the other six formats. A coupon, a lucky draw, a brand anniversary giveaway or a deal code arrives from someone you trust, which is precisely why it works. Your cousin is not vouching for the link. She forwarded it because it looked good.</p>
                <p>Two outcomes follow. The first is a phishing page that harvests card details, or a processing fee for a prize that does not exist. Hyderabad police documented a case in October 2025 in which a 29 year old woman from Secunderabad lost Rs 1,40,000 after fraudsters posing as store executives persuaded her to pay for a special gift offer and then GST charges on an iPhone 13. The second outcome is worse: an APK file. In the same advisory, a 69 year old Azampura resident lost Rs 1,02,194 after a malicious APK arrived over WhatsApp and gave the attacker remote access to family bank accounts.</p>
                <p>Treat an APK arriving over WhatsApp during festive season as the single most dangerous thing on your phone. No genuine brand distributes its shopping app that way.</p>

                <h3 id="scam-4-charity-scams">Scam 4: Charity and Donation Scams Near Festivals</h3>
                <p><strong>Festive charity scam India</strong> works because giving during the festival is a social expectation, and because a QR code carries no identity. A printed code is just a container for a payment address. Anyone can generate one, print it, and stick it on a board.</p>
                <p>That is not hypothetical. In 2023 the Badrinath Kedarnath Temple Committee filed a police complaint after boards soliciting donations through QR codes appeared at the temples, boards the committee confirmed it had not installed. The same pattern appears near pandals during Navratri and Durga Puja, on posters, and in WhatsApp forwards appealing for festival relief or a medical emergency.</p>
                <p>The defence is boring and total. Do not scan to donate. Go to the charity official website yourself, or donate through GiveIndia.org, which vets the organisations it lists. Genuine charities publish registration details, including FCRA registration where relevant, and issue receipts you can use for 80G. A stranger with a QR code offers none of that.</p>

                <h3 id="scam-5-counterfeit-products">Scam 5: Counterfeit Festive Products, Gold, Electronics and Sweets</h3>
                <p>A <strong>counterfeit Diwali product India</strong> case usually involves a real delivery, which is what makes it harder to spot than non delivery fraud. You received something. It is simply not what you paid for.</p>
                <p>Gold is where the money is, and hallmark fraud is an established industry rather than an occasional crime. BIS enforcement has seized jewellery carrying spurious BIS markings along with the laser marking machines used to imprint counterfeit hallmarks, and separate raids in Haryana uncovered four unlicensed hallmarking centres operating across Hisar, Jind and Bhiwani. A Rajasthan case involved non precious metals including copper and brass sold to buyers as 22 carat gold, and lower carat gold sold as higher grade. BIS itself issues an advisory before Dhanteras every year for exactly this reason.</p>
                <p>The check takes under a minute. A genuine hallmark carries the BIS logo, the purity mark, a six digit HUID, the assaying centre mark and the jeweller mark, and the HUID can be verified in the BIS CARE app before you pay. Do that in the shop, not at home. For electronics, buy from the brand or an authorised seller rather than an unknown storefront advertising the festive price. For sweets and dry fruits, an unverified seller is a food safety risk more than a financial one, but the principle holds.</p>

                <h3 id="scam-6-event-booking">Scam 6: Fake Booking Sites for Dussehra and Navratri Events</h3>
                <p>Garba and dandiya nights, Durga Puja events, Ramleela shows and festival concerts all sell passes, often in a rush, often through informal channels. That creates room for counterfeit passes good enough to survive a glance at a crowded gate.</p>
                <p>The clearest documented case is the Mumbai garba pass scam. In October 2023, MHB Nagar police arrested four people, led by a web designer from Virar, who had produced and sold counterfeit season passes for Navratri events including a Rangratri Dandiya night and a Durgavedi Navaratri Utsav Samiti event. More than 1,000 people had bought fake passes at Rs 3,000 each, a fraud of over Rs 30 lakh, and police seized 1,000 counterfeit passes together with 1,000 hologram stickers, a laptop and printers, valued in total at about Rs 35.10 lakh. The alleged mastermind told police he had been inspired by the television series Farzi.</p>
                <p>Concert tickets follow the same pattern outside the festival calendar. A BTech dropout in Delhi sold 69 counterfeit tickets to a Diljit Dosanjh Dil-Luminati show, taking about Rs 4,76,870 from buyers. Buy passes only from the official organiser or the official ticketing platform for the event, and treat a resale on Instagram or in a WhatsApp group as a fake until proven otherwise.</p>

                <h3 id="scam-7-cashback-fraud">Scam 7: Festival Cashback and Reward Point Fraud</h3>
                <p>Cashback fraud is effective because the real offers are everywhere. Banks and card issuers run genuine festive cashback campaigns, so a fake one does not have to invent anything implausible. It only has to copy a bank page, add urgency, and wait.</p>
                <p>Two variants dominate. The first is a fake cashback or reward portal reached through an SMS, email or social media advertisement, which collects card number, CVV and OTP, or charges a small activation or processing fee to a fraudulent account. The second is a reward points expiry warning, which pushes you to act before points are lost. Both rely on you arriving through a link rather than through your own bank app.</p>
                <p>The rule that removes the whole category is simple. Never reach a cashback offer through a link. Open your bank or card issuer app yourself and read the offer there. If the offer is genuine, it will be published inside the app, because the bank has to disclose the terms. If it exists only in a message, it is a phishing page.</p>

                <h2 id="safe-shopping-rules">Festive Season Safe Shopping Rules</h2>
                <p>This is the section to screenshot and send to your family group before Navratri starts.</p>

                <div className="not-prose my-8 rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50 p-6 dark:border-amber-800 dark:from-amber-950/40 dark:to-orange-950/30">
                    <p className="mb-4 text-sm font-extrabold text-gray-900 dark:text-white">How to shop safely during festive season in India:</p>
                    <ol className="list-none space-y-3">
                        {safeShoppingRules.map((rule, i) => (
                            <li key={rule.name} className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-amber-600 text-[11px] font-bold text-white">{i + 1}</span>
                                <div>
                                    <p className="text-sm font-bold text-gray-900 dark:text-gray-100">{rule.name}</p>
                                    <p className="mt-0.5 text-xs leading-relaxed text-gray-600 dark:text-gray-300">{rule.description}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                    <p className="mt-5 border-t border-amber-200 pt-4 text-xs font-semibold text-gray-700 dark:border-amber-800 dark:text-gray-300">Share festive awareness: warn your family group about these scam types before shopping starts.</p>
                </div>

                <div className="not-prose my-8 overflow-hidden rounded-2xl shadow-md">
                    <Image src="/blog/blog60/safe-festive-shopping-rules-india.jpg" alt="Safe festive shopping rules India 2026, how to shop safely Diwali Navratri" width={800} height={640} className="mx-auto h-auto w-full max-w-2xl" />
                </div>

                <h2 id="how-to-verify">How to Verify a Festive Offer or Sale Before Buying</h2>
                <p>Seven checks, none of which takes more than a few seconds, and any one of which is usually enough on its own.</p>
                <ol>
                    {verifySteps.map((step) => (
                        <li key={step.name}><strong>{step.name}.</strong> {step.description}</li>
                    ))}
                </ol>
                <p>The comparison below is the same product on two pages. Everything a scammer can copy has been copied. What they cannot copy is the domain, the payment rail and the review history.</p>

                <div className="not-prose my-8 overflow-hidden rounded-2xl shadow-md">
                    <Image src="/blog/blog60/real-vs-fake-festive-sale-india.jpg" alt="Real vs fake festive sale website India, how to identify fake Diwali sale" width={900} height={600} className="mx-auto h-auto w-full" />
                </div>

                <CaseCard
                    label="Documented case, October 2023"
                    headline="Mumbai garba pass racket sold 1,000 fake Navratri season passes"
                    meta={[
                        'Police station: MHB Nagar, Mumbai',
                        'Arrested: four accused, led by a web designer from Virar',
                        'Victims: more than 1,000 buyers',
                        'Price per pass: Rs 3,000 for a counterfeit season pass',
                        'Fraud value: over Rs 30 lakh',
                        'Events targeted: a Rangratri Dandiya night and a Durgavedi Navaratri Utsav Samiti event',
                        'Seized: 1,000 fake passes, 1,000 hologram stickers, a laptop and printers, about Rs 35.10 lakh in total',
                        'Reported motive: the alleged mastermind told police he was inspired by the series Farzi',
                    ]}
                />

                <p>Two more things are worth building into the season rather than checking case by case. Use a single card with a modest limit for all festive shopping, so that a compromise is contained and easy to spot on one statement. And keep every confirmation, because <Link href="/blog/fake-online-sellers-india">fake online sellers</Link> delete listings and accounts the moment a complaint starts, and a screenshot taken at the time of purchase is what a bank dispute is built on. Our guide on <Link href="/blog/how-to-check-fake-website-india">how to check a fake website</Link> covers the technical signals in more depth, and the <Link href="/website-safety-checker">website safety checker</Link> runs those checks for you on any domain.</p>

                <div className="not-prose my-10 rounded-2xl bg-gradient-to-br from-red-800 via-orange-800 to-amber-900 p-6 text-white sm:p-8">
                    <h2 id="instagram-reel-script" className="text-2xl font-extrabold">30 Second Instagram Reel Script</h2>
                    <p className="mt-2 text-sm text-amber-100">Format: open on the festive offer, reveal the domain, run the seven formats fast, land on the two defences. Shoot vertical 9:16, burn in Hindi and English captions for sound off viewers.</p>
                    <div className="mt-6 space-y-4 text-sm leading-6">
                        <div><strong className="text-amber-300">0 to 4 seconds, hook:</strong> Close up of a phone in warm diya light, a Diwali Mega Sale banner, iPhone at Rs 8,999. Thumb hovers over Buy Now. Voice: &quot;Iss offer mein sirf ek cheez nakli hai. Aur wo product nahi hai.&quot;</div>
                        <div><strong className="text-amber-300">4 to 10 seconds, the reveal:</strong> Camera pushes into the address bar. flashdeals-zone.shop highlights in red. Split screen with flipkart.com next to it. Voice: &quot;Website ka naam padho. Flipkart nahi hai. Ek hafte purana domain hai, jo Diwali ke baad band ho jayega.&quot;</div>
                        <div><strong className="text-amber-300">10 to 18 seconds, the formats:</strong> Seven tiles flash in quick cuts, fake sale, gifting portal, WhatsApp offer, charity QR, nakli sona, event pass, cashback. Voice: &quot;Festive season mein saat tarah ke scam chalte hain. Nakli sale, nakli gifting portal, WhatsApp offer, pandal ke paas ka QR code, nakli hallmark wala sona, garba ke fake pass, aur fake cashback.&quot;</div>
                        <div><strong className="text-amber-300">18 to 25 seconds, the rule:</strong> Text card, 90% OFF struck through, replaced with the rupee figure Rs 90,901. Voice: &quot;Ek simple rule. Percentage mat dekho, rupaye dekho. Koi ajnabi aapko 90 hazaar rupaye muft nahi de raha. Aur kisi bhi seller ko personal UPI ID par paisa mat bhejo.&quot;</div>
                        <div><strong className="text-amber-300">25 to 30 seconds, CTA:</strong> RakshaAI check screen showing a low trust score on the fake domain, then the logo. Voice: &quot;Kuch bhi kharidne se pehle website ko rakshaai.co par check karo. Paisa chala gaya? Usi ghante 1930 par call karo. Pehle verify, phir celebrate.&quot;</div>
                    </div>
                    <p className="mt-5 text-xs text-amber-200"><strong>On-screen caption:</strong> Fake Diwali sales, fake gifting portals, fake charity QR codes and counterfeit gold peak between Navratri and Diwali. Read the domain, do the rupee arithmetic, never pay a stranger by UPI, and check any unfamiliar site at rakshaai.co before you enter card details. If money has moved, call 1930 the same hour and file at cybercrime.gov.in.</p>
                </div>

                <h2 id="frequently-asked-questions">Frequently Asked Questions</h2>
                {faqs.map((faq) => <div key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}

                <h2 id="sources-and-credits">Sources and Credits</h2>
                <ul>
                    <li><Source href="https://the420.in/cert-in-india-cyber-incidents-2025-digital-security-growth/">The420.in, CERT-In Reports Over 29 Lakh Cyber Incidents in 2025</Source> and <Source href="https://visionias.in/current-affairs/news-today/2026-01-27/security/cert-in-handled-around-30-lakh-cyber-incidents-in-2025">Vision IAS, CERT-In Handled Around 30 Lakh Cyber Incidents in 2025</Source>: the 29,44,248 incidents handled in 2025 against 20,41,360 in 2024, a rise of roughly 44 percent in one year.</li>
                    <li><Source href="https://www.deccanchronicle.com/news/69-of-festive-shoppers-exposed-to-scams-1909232">Deccan Chronicle, 69 Percent of Festive Shoppers Exposed to Scams</Source> and <Source href="https://www.techshotsapp.com/security/ai-powered-scams-surge-during-diwali-targeting-one-in-three-indians">Techshots, AI Powered Scams Surge During Diwali, Targeting One in Three Indians</Source>: McAfee festive season research for India, including 69 percent of festive shoppers exposed to scams, roughly one in three falling victim with 37 percent of victims losing money, 91 percent receiving suspicious shopping messages, 72 percent fearing AI driven scams more than the previous year, 69 percent encountering deepfake celebrity endorsements, and an average of about 12 scam attempts per person per day.</li>
                    <li><Source href="https://www.storyboard18.com/how-it-works/45-indian-consumers-fallen-victim-to-deepfake-shopping-scam-reveals-mcafees-survey-47868.htm">Storyboard18, 45 Percent of Indian Consumers Have Fallen Victim to Deepfake Shopping Scams</Source>: the finding that 45 percent of Indian consumers say they or someone they know has fallen for a deepfake shopping scam, and that of those who lost money, 46 percent lost over Rs 41,500.</li>
                    <li><Source href="https://ecommercenews.in/story/festive-season-cyber-fraud-surges-as-shoppers-seek-discounts">eCommerceNews, Festive Season Cyber Fraud Surges as Shoppers Seek Discounts</Source>: the SecurEyes figure of over Rs 2,000 crore in Karnataka cyber fraud losses in 2025, and the observation from Uma Pendyala of SecurEyes that the celebratory, urgent atmosphere around festive deals and deliveries makes people more likely to skip basic security checks.</li>
                    <li><Source href="https://www.indianwitness.com/amp/news/crime/delhi-loses-rs-2100-crore-to-cyber-scams-in-2025-invest">The Indian Witness, Delhi Loses Rs 2,100 Crore to Cyber Scams in 2025</Source>: the Delhi loss figure of about Rs 2,100 crore in 2025 against roughly Rs 1,100 crore in 2024.</li>
                    <li><Source href="https://bfore.ai/report/2025-retail-holiday-threat-report-scams-impersonation-attacks/">BforeAI, 2025 Retail Holiday Threat Report</Source> and <Source href="https://the420.in/holiday-scam-shops-fake-shop-domains-brand-impersonation-fraud/">The420.in, Researchers Warn of Expanding Fake Retail Sites Targeting Peak Shopping Season</Source>: the more than 2,000 newly discovered domains targeting the 2025 holiday shopping period, the more than 1,000 fraudulent .shop sites impersonating brands including Apple, Samsung, Ray-Ban and Dell, the shared hosting infrastructure across scam clusters, and the use of a reverse proxy service to complicate takedowns.</li>
                    <li><Source href="https://daijiworld.com/news/newsDisplay?newsID=1138574">Daijiworld, Scammers Using Diwali and Pooja Domains to Con Users This Festive Season</Source>: the CloudSEK finding of 828 unique malicious domains identified from the Facebook Ads Library, the typosquatting technique used to imitate real shopping brands, the hosting of Diwali and Pooja keyword domains on a Hong Kong based network with redirects to Chinese betting pages, the jewellery e-commerce domain pushing a trojan carrying Android application, and the comment from Rishika Desai of CloudSEK on the spike in fake domain hosting for online shopping scams.</li>
                    <li><Source href="https://www.deccanherald.com/amp/story/india%2Fcert-in-cautions-of-fake-festival-gift-messages-1155428.html">Deccan Herald, CERT-In Cautions of Fake Festival Gift Messages</Source>: the CERT-In advisory on festival themed phishing campaigns impersonating prominent brands, circulated on WhatsApp, Telegram and Instagram, and the concentration of the associated links on .cn, .top and .xyz domains.</li>
                    <li><Source href="https://www.goodreturns.in/news/beware-of-online-scams-during-flipkart-big-billion-days-amazon-great-indian-festival-other-festiv-1459845.html">Goodreturns, Beware of Online Scams During Flipkart Big Billion Days and Amazon Great Indian Festival</Source>: the India Today identification of 11 Flipkart lookalike sites advertising iPhones for under Rs 1,000 during a sale period, and the pattern of cloned storefronts on slightly altered domain names.</li>
                    <li><Source href="https://newsmeter.in/hyderabad/festive-season-online-scams-hyderabad-police-warn-against-fake-shopping-sites-lucky-draws-756624">NewsMeter, Hyderabad Police Warn Against Fake Shopping Sites and Lucky Draws</Source>: the October 2025 Hyderabad cyber crime advisory, the case of a 29 year old Secunderabad woman who lost Rs 1,40,000 to a special gift offer and GST charges on an iPhone 13, and the case of a 69 year old Azampura resident who lost Rs 1,02,194 after a malicious APK arrived over WhatsApp.</li>
                    <li><Source href="https://www.business-standard.com/finance/personal-finance/diwali-gift-card-scam-costs-bengaluru-techie-rs-4-35-lakh-how-to-stay-safe-124103000720_1.html">Business Standard, Diwali Gift Card Scam Costs Bengaluru Techie Rs 4.35 Lakh</Source> and <Source href="https://www.storyboard18.com/how-it-works/techie-loses-rs-4-35-lakh-in-apple-diwali-gift-card-scam-46279.htm">Storyboard18, Techie Loses Rs 4.35 Lakh in Apple Diwali Gift Card Scam</Source>: the Bengaluru technology professional who lost Rs 4.35 lakh after a message purporting to come from his boss asked him to buy Apple gift vouchers as Diwali gifts.</li>
                    <li><Source href="https://www.latestly.com/india/news/mumbai-garba-pass-scam-cops-bust-rs-30-lakh-fake-navratri-ticket-scam-inspired-by-tv-show-farzi-5491163.html">LatestLY, Mumbai Garba Pass Scam, Cops Bust Rs 30 Lakh Fake Navratri Ticket Scam</Source>: the October 2023 MHB Nagar police case, the four arrests led by a web designer from Virar, the more than 1,000 victims who paid Rs 3,000 each for counterfeit season passes to a Rangratri Dandiya night and a Durgavedi Navaratri Utsav Samiti event, the seizure of 1,000 fake passes, 1,000 hologram stickers, a laptop and printers valued at about Rs 35.10 lakh, and the accused claim of having been inspired by the series Farzi.</li>
                    <li><Source href="https://www.tribuneindia.com/news/delhi/btech-dropout-sells-fake-tickets-of-diljit-dosanjhs-concert-held">The Tribune, BTech Dropout Who Sold Fake Tickets to Diljit Dosanjh Concert Held</Source>: the sale of 69 counterfeit tickets to the Dil-Luminati tour in Delhi, taking about Rs 4,76,870 from buyers.</li>
                    <li><Source href="https://www.businesstoday.in/technology/news/story/fake-qr-codes-for-donation-appear-near-badrinath-kedarnath-temple-committee-files-complaint-379473-2023-04-30">Business Today, Fake QR Codes for Donation Appear Near Badrinath and Kedarnath</Source>: the police complaint filed by the temple committee after donation boards carrying QR codes appeared at the temples without its authorisation.</li>
                    <li><Source href="https://theprint.in/india/bis-raids-hallmarking-centre-in-andhras-kadapa-seizes-gold-jewellery-with-fake-markings/3019619/">ThePrint, BIS Raids Hallmarking Centre in Andhra Pradesh and Seizes Gold Jewellery With Fake Markings</Source>: the seizure of 72.71 grams of jewellery without mandatory HUID and carrying spurious BIS markings, along with the laser marking machine, computer and storage device used to imprint counterfeit hallmarks.</li>
                    <li><Source href="https://www.ficcicascade.in/gold-jewels-with-fake-hallmark-seized/">FICCI CASCADE, Gold Jewels With Fake Hallmark Seized</Source> and <Source href="https://www.taxtmi.com/article/detailed?id=14217">Consumer protection guidance on the Rajasthan fake hallmarking case</Source>: the BIS north regional office raids that uncovered four unlicensed hallmarking centres across Hisar, Jind and Bhiwani, and the Rajasthan case in which copper and brass were sold as 22 carat gold and lower carat gold was represented as 22 carat.</li>
                    <li><Source href="https://www.newsonair.gov.in/bis-urges-gold-silver-purchases-with-hallmark-assurance-ahead-of-dhanteras">All India Radio News, BIS Urges Hallmark Assured Gold and Silver Purchases Ahead of Dhanteras</Source>: the components of a genuine hallmark, being the BIS logo, purity mark, six digit HUID, assaying centre mark and jeweller mark, and the advice to verify the HUID through the BIS CARE app.</li>
                    <li><Source href="https://cybercrime.gov.in">National Cybercrime Reporting Portal</Source>: the official complaint route for online financial fraud, and India national cybercrime helpline, 1930.</li>
                    <li><Source href="https://consumerhelpline.gov.in">National Consumer Helpline</Source>: the consumer grievance route for non delivery, counterfeit goods and refund disputes, reachable on 1915.</li>
                </ul>
                <p className="text-sm text-gray-500 dark:text-gray-400">Festival dates for 2026 referenced in this article are Sharad Navratri from 11 to 19 October, Dussehra on 19 October, Dhanteras on 6 November and Diwali on 8 November. Dates follow the lunisolar calendar and vary by panchang and region, so confirm locally. Survey figures are reported with the research firm named alongside them, and case details are reported at the stage each case had reached at the time of publication. Naming an accused person is not a finding of guilt.</p>
            </BlogLayout>
        </>
    )
}
