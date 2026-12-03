import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import BlogLayout from '@/components/BlogLayout'
import SidebarMutualFundScam from '@/components/blog/SidebarMutualFundScam'
import { blogPostingSchema, breadcrumbListSchema, faqPageSchema, jsonLd, personSchema } from '@/lib/seo/schema'

const title = 'Mutual Fund Scam India: Fake SIP Offers and Investment App Fraud in 2026'
const description = 'Fake SIP plans, cloned AMC apps and fake SEBI advisor groups target India\'s 28 crore mutual fund folios. Learn to verify any MF offer or advisor before you pay a rupee.'
const url = 'https://rakshaai.co/blog/mutual-fund-scam-india'
const image = '/blog/blog50/mutual-fund-scam-india-hero.jpg'
const publishedAt = '2026-08-17T00:00:00.000Z'

export const metadata: Metadata = {
    title: { absolute: 'Mutual Fund Scam India 2026: Fake SIP Offers and Investment App Fraud | RakshaAI' },
    description,
    keywords: ['mutual fund scam India 2026', 'fake SIP scam India', 'fake mutual fund app India', 'AMFI registered advisor India', 'fake AMC website India', 'how to verify mutual fund India', 'SEBI registered MF distributor India'],
    authors: [
        { name: 'Rabinarayan Pradhan', url: 'https://rakshaai.co/author/rabinarayan-pradhan' },
        { name: 'RakshaAI Threat Intelligence Team', url: 'https://rakshaai.co' },
    ],
    alternates: { canonical: url },
    robots: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
    openGraph: {
        title: 'Mutual Fund Scam India: Fake SIP Plans and Cloned AMC Apps Are Targeting New Investors',
        description: 'India crossed 28 crore mutual fund folios in 2026, and scammers followed. Fake SIP guaranteed returns, cloned AMC apps, fake SEBI advisor groups. Verify any MF offer before you invest a rupee.',
        url,
        type: 'article',
        siteName: 'RakshaAI',
        locale: 'en_IN',
        publishedTime: publishedAt,
        modifiedTime: publishedAt,
        authors: ['RakshaAI Threat Intelligence Team', 'Rabinarayan Pradhan'],
        tags: ['Mutual Fund Scam India', 'Fake SIP Plans', 'Investment Fraud', 'August 2026'],
        images: [{ url: image, width: 1200, height: 675, alt: 'Mutual fund scam India 2026, fake SIP guaranteed returns investment app fraud' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Fake SIP With "Guaranteed 15% Returns"? That Is Illegal in India',
        description: 'No mutual fund can legally guarantee returns. Cloned AMC apps, fake SEBI advisor groups and 6 MF scam types explained. Verify any advisor in 2 minutes at sebi.gov.in.',
        images: [image],
    },
}

const faqs = [
    { question: 'Can a mutual fund guarantee returns in India?', answer: 'No. Under SEBI regulations, no mutual fund, distributor or investment adviser can guarantee returns. Every mutual fund investment is subject to market risk, and this warning appears on every official scheme document. Any SIP plan or advisor claiming guaranteed 12 to 20 percent returns or assured income is operating illegally and is almost certainly a scam.' },
    { question: 'How do I check if a mutual fund advisor is SEBI registered in India?', answer: 'Go to sebi.gov.in, open Intermediaries, select Investment Adviser and search by name or registration number, which follows the format INA000XXXXXX. Cross-check the same person at amfiindia.com under Registered MF Distributors. A legitimate advisor gives their registration number immediately and it matches on both sites.' },
    { question: 'What are safe platforms to invest in mutual funds in India?', answer: 'SEBI-regulated options include direct AMC websites, the industry utility mfcentral.com, and third-party platforms such as Groww, Zerodha Coin, Paytm Money and ET Money. Install any of these only from the official Play Store or App Store, never through a WhatsApp or Telegram link.' },
    { question: 'How do I know if a mutual fund investment app is fake?', answer: 'Warning signs include installation from a link rather than the Play Store, returns that are unusually high or described as guaranteed, no verifiable AMC or SEBI registration, requests to pay a personal UPI ID instead of the AMC\'s official gateway, and a dashboard that shows a growing balance while every withdrawal attempt fails or asks for another fee.' },
    { question: 'What should I do if I invested in a fake mutual fund scheme in India?', answer: 'Stop paying immediately and call 1930, India\'s national cybercrime helpline, with your transaction details. File a complaint at cybercrime.gov.in under financial fraud, and file separately at SEBI\'s SCORES portal at scores.sebi.gov.in, since SEBI can act against unregistered entities misusing its name. Report the app or website at rakshaai.co to warn other investors.' },
]

const schemas = [
    blogPostingSchema({
        headline: title,
        description,
        url: '/blog/mutual-fund-scam-india',
        image,
        datePublished: publishedAt,
        dateModified: publishedAt,
        author: personSchema({ name: 'Rabinarayan Pradhan', jobTitle: 'Cybersecurity Writer', url: '/author/rabinarayan-pradhan', image: '/authors/rabinarayan-pradhan.jpeg', sameAs: ['https://www.linkedin.com/in/rabinarayan-pradhan-14ab9422b/'] }),
        section: 'Investment Fraud',
        keywords: ['mutual fund scam India 2026', 'fake SIP scam India', 'fake mutual fund app India', 'AMFI registered advisor India', 'SEBI registered MF distributor India'],
        wordCount: 2400,
    }),
    faqPageSchema(faqs),
    breadcrumbListSchema([
        { name: 'Home', url: '/' },
        { name: 'Blog', url: '/blog' },
        { name: 'Mutual Fund Scam India', url: '/blog/mutual-fund-scam-india' },
    ]),
]

function Source({ href, children }: { href: string; children: ReactNode }) {
    return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

export default function MutualFundScamIndiaPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />
            <BlogLayout title={title} description={description} publishedAt={publishedAt} lastUpdated={publishedAt} readTime="13 min" author="Rabinarayan Pradhan" authorUrl="/author/rabinarayan-pradhan" primaryTool={{ label: 'Check a suspicious MF app or website', href: '/website-safety-checker' }} tags={['Mutual Fund Scam India', 'Fake SIP Plans', 'Investment Fraud', 'August 2026']} slug="mutual-fund-scam-india" sidebar={<SidebarMutualFundScam title={title} description={description} />}>
                <div className="not-prose mb-10 overflow-hidden rounded-2xl shadow-lg">
                    <Image src={image} alt="Mutual fund scam India 2026, fake SIP guaranteed returns investment app fraud" width={1200} height={675} className="w-full object-cover" priority />
                </div>

                <p>The dashboard shows a SIP portfolio worth ₹2,45,000 and returns of 18.4 percent, marked <strong>guaranteed</strong>. The withdraw button is greyed out. A note says three more SIPs are needed to unlock it. This is the shape of a <strong>mutual fund scam India 2026</strong> case, and it is spreading precisely because genuine mutual fund investing in India has never been bigger. Total mutual fund folios touched 28.09 crore by 31 July 2026 with industry assets under management at ₹85.76 lakh crore, and SEBI&apos;s chairman has put the number of unique investors at over 14 crore.</p>
                <p>Growth on this scale has pulled in scammers who now run <strong>fake SIP scam India</strong> operations, clone real AMC apps, and impersonate SEBI itself. SEBI has separately warned about fraudulent redemption requests and fake trading and mutual fund apps, and has cautioned investors about scamsters impersonating mutual fund CEOs and CIOs. None of this requires panic. It requires knowing exactly what a genuine mutual fund offer looks like and the two minute check that exposes a fake one.</p>
                <p>This guide covers the six active scam formats, real Indian cases with sources, the exact verification steps SEBI and AMFI provide for free, and the platforms that are actually safe to invest through.</p>

                <div className="not-prose my-8 rounded-2xl border-2 border-indigo-200 bg-indigo-50 p-6 dark:border-indigo-800 dark:bg-indigo-950/40">
                    <p className="mb-3 text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">How to verify a mutual fund investment offer in India</p>
                    <ol className="list-none space-y-2.5">
                        {[
                            'Check SEBI registration at sebi.gov.in, Intermediaries, then Investment Adviser',
                            'Verify AMFI registration at amfiindia.com, Registered MF Distributors',
                            'Any offer with guaranteed returns from a mutual fund is illegal, no exceptions',
                            'Check the app on the official Google Play Store and confirm the developer name matches the AMC',
                            'Never transfer a SIP amount to a personal UPI ID, only to the AMC\'s official payment gateway',
                            'Use SEBI Check at siportal.sebi.gov.in to verify the UPI ID or bank account of a registered intermediary',
                            'Call the AMC\'s official customer care, found on its own website, to confirm any advisor',
                            'Check any suspicious MF app or website at rakshaai.co before investing',
                        ].map((step, i) => (
                            <li key={step} className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[11px] font-bold text-white">{i + 1}</span>
                                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{step}</span>
                            </li>
                        ))}
                    </ol>
                </div>

                <h2 id="why-fraud-surge">Why India&apos;s Growing Mutual Fund Investor Base Created a Fraud Surge</h2>
                <p>Mutual fund folios have grown roughly six-fold in a decade, from around 70 lakh in 2016 to 28.09 crore by the end of July 2026, alongside 9.64 crore active SIP accounts as of May 2026. Speaking at an Association of Mutual Funds in India event, SEBI Chairman Tuhin Kanta Pandey flagged fraudulent redemptions by impersonators as an emerging operational risk, alongside fraudulent trading and mutual fund apps, and urged AMCs to safeguard KYC details, use only official channels, and share fraud patterns across the industry.</p>
                <p>Separately, SEBI&apos;s chairman has said the regulator is deploying AI and data analytics to track unregistered advisory activity and misleading content in real time, and put India&apos;s unique investor base at more than 14 crore, up from a much smaller pool a decade ago. That combination, a huge new investor base plus unregulated broadcast channels like WhatsApp and Telegram, is exactly the environment a <strong>mutual fund fraud India 2026</strong> operation needs: an audience large enough that even a low success rate is profitable.</p>

                <h2 id="six-scam-types">The 6 Mutual Fund Scam Types Targeting Indian Investors</h2>
                <p>Every format below has the same underlying trick: borrow the credibility of a real AMC, SEBI or AMFI, and then move the money outside their official channels.</p>

                <div className="not-prose my-8 overflow-hidden rounded-2xl shadow-md">
                    <Image src="/blog/blog50/six-mutual-fund-scam-types-india.jpg" alt="Six mutual fund scam types India 2026, fake SIP AMC app SEBI advisor PMS dashboard" width={900} height={1125} className="mx-auto h-auto max-h-[1000px] w-auto" />
                </div>

                <h3 id="scam-1">Scam 1: Fake SIP Plan With Guaranteed Returns</h3>
                <p>The offer promises a fixed 12 to 20 percent annual return on a SIP, sometimes with the word <strong>guaranteed</strong> printed directly on a slick dashboard screen. This is the fastest tell available: SEBI regulations prohibit any mutual fund, distributor or adviser from promising a fixed return, because every scheme is subject to market risk by law. If a plan cannot lose money on paper, it is not a real mutual fund product.</p>

                <h3 id="scam-2">Scam 2: Cloned AMC App, Identical to the Real One</h3>
                <p>Fraudulent apps copy a real AMC&apos;s name, logo and interface almost exactly, then route payments to a different UPI handle or personal account instead of the AMC&apos;s registered collection account. SEBI has been rolling out a Verified App Label so investors can confirm an app belongs to a registered intermediary before trusting it, after finding and getting more than 66 fake trading apps removed from app stores and escalating over 130,000 pieces of misleading investment content for takedown.</p>

                <h3 id="scam-3">Scam 3: Fake SEBI or AMFI WhatsApp Group</h3>
                <p>A WhatsApp or Telegram group presents itself as a SEBI or AMFI-affiliated tip channel, sometimes using a forged SEBI letterhead, logo or seal, or impersonating named executives. SEBI has specifically cautioned investors about scamsters impersonating mutual fund CEOs and CIOs, including real industry leaders whose names have been misused in these operations, and separately warned about fraudsters forging SEBI officials&apos; identities to demand compliance or penalty payments. Genuine SEBI communication only ever comes from an official <strong>@sebi.gov.in</strong> address.</p>

                <h3 id="scam-4">Scam 4: Fake Portfolio Management Scheme</h3>
                <p>Investors with larger sums are offered a private, actively managed portfolio for a cut of the profits, positioned as an upgrade from an ordinary mutual fund. Genuine Portfolio Management Services (PMS) are SEBI-regulated but operate under a different, higher-minimum framework than mutual funds and should never be confused with one. A fake PMS asks for a lump sum transfer to a personal or unregistered account rather than a SEBI-registered PMS provider&apos;s official channel.</p>

                <h3 id="scam-5">Scam 5: SIP Cancellation Fraud via Fake Customer Care</h3>
                <p>A caller claims a SIP is about to fail, be flagged, or auto-cancel unless the investor &quot;verifies&quot; their folio over the phone, sharing an OTP or screen-sharing app to complete the fix. This mirrors the exact fraudulent redemption pattern SEBI&apos;s chairman warned AMCs about: impersonators posing as an investor, or as the AMC, to move money out of a genuine folio using stolen KYC details.</p>

                <h3 id="scam-6">Scam 6: Fake Returns Dashboard, a Pig Butchering Variant</h3>
                <p>The investor sees their balance and returns climb steadily inside an app, exactly like the ₹2,45,000 SIP portfolio pictured at the top of this guide, but every withdrawal attempt fails or triggers a new demand, for a tax, a processing fee or additional SIPs to unlock the account. This is the same mechanic documented in fake trading app cases across India, where fabricated profit screens are used to keep victims depositing more money before the app disappears.</p>

                <h2 id="real-cases">Real Cases That Show These Are Not Hypothetical</h2>
                <p>Fake investment app fraud in India has produced individually documented losses in the lakhs and crores, and SEBI has confirmed the mutual fund specific version of the pattern in its own statements.</p>
                <ul>
                    <li><strong>Fraudulent MF redemptions confirmed by SEBI:</strong> at an AMFI event in August 2025, SEBI Chairman Tuhin Kanta Pandey highlighted cases of fraudulent redemptions where impersonators posed as investors to redeem mutual fund units, and asked AMCs to safeguard KYC data, restrict transactions to official channels and share the modus operandi across the industry.</li>
                    <li><strong>Bengaluru, ₹88.36 lakh lost to a fake trading app posing as a SEBI-registered firm:</strong> a Banaswadi resident invested between June and September 2025 after downloading an app that displayed fabricated gains for a company presented as SEBI-registered, and was able to withdraw only ₹50,000 before the fraud was confirmed and reported to the East Cybercrime police.</li>
                    <li><strong>Shajapur, Madhya Pradesh, ₹68 lakh lost in February 2026:</strong> an investor was lured by promises of unusually high stock market returns through a fake trading link that showed fabricated profits, then was made to pay further amounts described as TDS and taxes before police managed to freeze ₹25 lakh across the beneficiary accounts.</li>
                    <li><strong>Uttar Pradesh, ₹800 crore racket busted in April 2026:</strong> police action described a network combining fake trading apps with shell companies to move fraud proceeds, illustrating how the same infrastructure scales from individual victims to organised, industrial-sized operations.</li>
                </ul>
                <p>The common thread across every case above is the same: money moved outside an AMC or SEBI-registered intermediary&apos;s official channel, and a fabricated screen kept the victim confident until withdrawal became impossible.</p>

                <h2 id="how-to-verify">How to Verify Any Mutual Fund Offer or Advisor in India</h2>

                <div className="not-prose my-8 overflow-hidden rounded-2xl shadow-md">
                    <Image src="/blog/blog50/verify-mf-advisor-sebi-amfi-steps-india.jpg" alt="How to verify a mutual fund advisor in India using SEBI and AMFI, 5 step guide" width={800} height={1251} className="mx-auto h-auto max-h-[1050px] w-auto" />
                </div>

                <p>This is the single check that ends most mutual fund scams before a rupee moves, and every tool involved is free and official.</p>
                <ol>
                    <li><strong>Get the advisor&apos;s SEBI Registration Number.</strong> Investment advisers use the format <strong>INA000XXXXXX</strong>. A genuine adviser gives this number without hesitation.</li>
                    <li><strong>Search sebi.gov.in.</strong> Go to Intermediaries, then Investment Adviser, and confirm the name, address and status all match what the advisor claims.</li>
                    <li><strong>Cross-check amfiindia.com.</strong> Under Registered MF Distributors, search the same name to confirm AMFI registration for anyone selling mutual fund schemes on commission.</li>
                    <li><strong>Verify the payment destination with SEBI Check.</strong> The tool at siportal.sebi.gov.in lets investors confirm a UPI ID or bank account and IFSC code against SEBI&apos;s own database of registered intermediaries before sending money.</li>
                    <li><strong>Call the AMC directly.</strong> Use the customer care number listed on the AMC&apos;s own official website, never a number provided by the advisor, to confirm the person or scheme is genuine.</li>
                </ol>
                <p>No matching entry on either site, or a payment request to a personal account instead of the AMC&apos;s registered collection channel, is enough on its own to stop and walk away.</p>

                <h2 id="red-flags">Red Flags in Any Investment Offer</h2>
                <ul>
                    <li><strong>Guaranteed or fixed returns.</strong> Illegal for any mutual fund, distributor or adviser to promise, regardless of how the number is dressed up.</li>
                    <li><strong>Installation outside the Play Store or App Store.</strong> A genuine AMC app never needs to be side-loaded from a WhatsApp or Telegram link.</li>
                    <li><strong>Pressure to act within hours.</strong> A limited-time SIP bonus or closing window is designed to prevent verification, not to reward speed.</li>
                    <li><strong>Payment to a personal UPI ID or bank account.</strong> Every legitimate AMC transaction settles through its own registered collection account, never an individual&apos;s handle.</li>
                    <li><strong>A dashboard balance that never becomes withdrawable cash.</strong> Real mutual fund redemptions settle to a bank account within one to a few working days, with no extra fee required to release them.</li>
                    <li><strong>Contact only through WhatsApp or Telegram.</strong> A registered adviser or distributor can always be reached and verified through official, non-anonymous channels.</li>
                </ul>

                <h2 id="safe-platforms">Safe MF Investment Platforms in India</h2>
                <p>Every option below is SEBI-regulated. The safety comes from the source, direct AMC channels or an established, regulated platform, not from any particular app&apos;s design.</p>

                <div className="not-prose my-8 overflow-hidden rounded-2xl shadow-md">
                    <Image src="/blog/blog50/safe-mf-investment-platforms-india-2026.jpg" alt="Safe mutual fund investment platforms India 2026, Groww Zerodha Coin direct AMC" width={800} height={1251} className="mx-auto h-auto max-h-[1050px] w-auto" />
                </div>

                <ul>
                    <li><strong>Direct AMC channels:</strong> mfcentral.com, the industry-run investor service utility, and the official website of the specific AMC.</li>
                    <li><strong>Third-party platforms:</strong> Groww, Zerodha Coin, Paytm Money and ET Money, all SEBI-regulated and available on official app stores.</li>
                </ul>
                <p>Never invest through a WhatsApp recommendation or an app installed from an unverified link, regardless of how professional the interface looks. Check any unfamiliar MF app or website at <Link href="/website-safety-checker">rakshaai.co</Link> before installing it.</p>

                <div className="not-prose my-10 rounded-2xl bg-gradient-to-br from-slate-950 to-indigo-950 p-7 text-white">
                    <h2 id="instagram-reel-script" className="text-2xl font-extrabold">30 Second Instagram Reel Script</h2>
                    <p className="mt-2 text-sm text-indigo-100">Format: phone dashboard close-up, quick cuts between the fake app and the real SEBI or AMFI search, on-screen counter animation.</p>
                    <div className="mt-6 space-y-4 text-sm leading-6">
                        <div><strong className="text-amber-300">0 to 4 seconds, hook:</strong> Close-up of the ₹2,45,000 SIP portfolio screen with returns marked &quot;Guaranteed&quot; and a greyed-out Withdraw button. Voice: &quot;This dashboard is fake. And the word &apos;guaranteed&apos; is the proof.&quot;</div>
                        <div><strong className="text-amber-300">4 to 11 seconds:</strong> Cut to the laptop showing the fund search returning &quot;Not Found.&quot; Voice: &quot;No mutual fund can legally guarantee returns. If this one does, it does not exist.&quot;</div>
                        <div><strong className="text-amber-300">11 to 19 seconds:</strong> Show the six scam type cards fast: fake SIP, cloned app, fake SEBI group, fake PMS, cancellation fraud, fake dashboard. Voice: &quot;Six formats. Same trick every time: get you outside the AMC&apos;s official channel.&quot;</div>
                        <div><strong className="text-amber-300">19 to 26 seconds:</strong> Show the 5-step SEBI and AMFI verify card, finger tapping through sebi.gov.in and amfiindia.com. Voice: &quot;Two minutes. SEBI registration number, sebi.gov.in, amfiindia.com. No match, no investment.&quot;</div>
                        <div><strong className="text-amber-300">26 to 30 seconds, CTA:</strong> Show the safe platforms card and RakshaAI. Voice: &quot;Stick to your AMC or a regulated app. Check anything unfamiliar at RakshaAI first. Share this before someone you know pays.&quot;</div>
                    </div>
                    <p className="mt-5 text-xs text-indigo-200"><strong>On-screen caption:</strong> Verify. Then invest. Never the other way around.</p>
                </div>

                <h2 id="frequently-asked-questions">Frequently Asked Questions</h2>
                {faqs.map((faq) => <div key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}

                <h2 id="sources-and-credits">Sources and Credits</h2>
                <ul>
                    <li><Source href="https://www.sebi.gov.in/media-and-notifications/press-releases/may-2025/caution-to-investors-on-stock-market-scams-through-social-media-platforms_94064.html">SEBI press release PR No. 27/2025, 21 May 2025</Source>: official caution to investors on stock market and investment scams run through social media.</li>
                    <li><Source href="https://www.newsonair.gov.in/sebi-chairman-tuhin-kanta-pandey-launches-verified-app-label-initiative-to-strengthen-investor-protection">All India Radio News, 25 March 2026</Source>: SEBI Chairman Tuhin Kanta Pandey launches the Verified App Label Initiative, over 600 apps badged, more than 130,000 misleading content instances escalated, 66 fake trading apps removed.</li>
                    <li><Source href="https://siportal.sebi.gov.in/intermediary/sebi-check">SEBI Check, siportal.sebi.gov.in</Source>: official tool to verify a registered intermediary&apos;s UPI ID and bank account before paying.</li>
                    <li><Source href="https://cafemutual.com/news/industry/38305-sebi-cautions-investors-of-scamsters-who-are-now-impersonating-mf-ceos-cios-to-con-people">Cafemutual</Source>: SEBI caution on scamsters impersonating mutual fund CEOs and CIOs.</li>
                    <li><Source href="https://www.business-standard.com/finance/personal-finance/fake-mf-redemptions-fraudulent-trade-apps-sebi-s-big-warning-to-investors-125082500244_1.html">Business Standard, 25 August 2025</Source>: SEBI Chairman&apos;s warning on fraudulent mutual fund redemptions and fraudulent trading apps at an AMFI event.</li>
                    <li><Source href="https://www.outlookbusiness.com/markets/sebi-boosts-tech-driven-enforcement-to-curb-investors-scam-safeguard-retail-investors">Outlook Business</Source>: SEBI&apos;s tech and AI-driven enforcement against fake trading apps and WhatsApp groups, and India&apos;s unique investor base of over 14 crore.</li>
                    <li><Source href="https://startuptalky.com/india-mutual-fund-aum-sip-inflows-may-2026-amfi-data/">StartupTalky, reporting AMFI data, 11 June 2026</Source>: 9.64 crore active SIP accounts and industry AUM as of May 2026.</li>
                    <li><Source href="https://www.businessremedies.com/mutual-fund-inflow-july-2026-amfi-aum-85-lakh-crore/">Business Remedies, reporting AMFI data, 11 August 2026</Source>: 28.09 crore mutual fund folios and ₹85.76 lakh crore AUM as of 31 July 2026.</li>
                    <li><Source href="https://the420.in/shajapur-fake-trading-app-cyber-fraud-investor-scam/">The420.in</Source>: Shajapur, Madhya Pradesh fake trading app case, February 2026.</li>
                    <li><Source href="https://www.business-standard.com/finance/personal-finance/fake-trading-apps-shell-firms-800-cr-investment-scam-busted-by-up-cops-126041000111_1.html">Business Standard, April 2026</Source>: Uttar Pradesh Police action on an investment scam ring combining fake trading apps and shell firms.</li>
                    <li><Source href="https://cybercrime.gov.in">National Cybercrime Reporting Portal</Source>: official complaint portal and cybercrime helpline 1930.</li>
                </ul>

                <div className="not-prose mt-10 rounded-2xl bg-indigo-600 p-7 text-white">
                    <h2 className="text-2xl font-extrabold">Verify before you invest a rupee</h2>
                    <p className="mt-2 text-sm leading-6 text-indigo-100">Check a suspicious mutual fund app, website, phone number or UPI ID on RakshaAI before you install, sign in or pay.</p>
                    <Link href="/website-safety-checker" className="mt-5 inline-flex rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-700 hover:bg-indigo-50">Check for free</Link>
                </div>
            </BlogLayout>
        </>
    )
}
