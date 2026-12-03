import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import BlogLayout from '@/components/BlogLayout'
import SidebarPanCardFraud from '@/components/blog/SidebarPanCardFraud'
import { blogPostingSchema, breadcrumbListSchema, faqPageSchema, itemListSchema, jsonLd, personSchema } from '@/lib/seo/schema'

const title = 'PAN Card Fraud India: How Scammers Are Misusing Your PAN in 2026'
const description = 'India\'s PAN was the most targeted identity document on earth in 2024. Scammers use it for fake loans, fake ITR refunds, fake company registrations and SIM fraud. Here is how to check if yours is misused.'
const url = 'https://rakshaai.co/blog/pan-card-fraud-india'
const image = '/blog/blog58/pan-card-fraud-india-hero.jpg'
const publishedAt = '2026-08-31T00:00:00.000Z'

export const metadata: Metadata = {
    title: { absolute: 'PAN Card Fraud India 2026: How Scammers Are Misusing Your PAN | RakshaAI' },
    description: 'India\'s PAN was the number one globally targeted identity document in 2024. Scammers use your PAN for fake loans, fake ITR filings, fake company registrations and SIM fraud. Here is how to check if yours is misused.',
    keywords: ['PAN card fraud India 2026', 'PAN misuse India', 'fake loan using PAN India', 'how to check PAN misuse India', 'PAN identity theft India 2026', 'ITR filed without my knowledge India', 'CIBIL alert PAN fraud India', 'lock PAN card India'],
    authors: [
        { name: 'Rabinarayan Pradhan', url: 'https://rakshaai.co/author/rabinarayan-pradhan' },
        { name: 'RakshaAI Threat Intelligence Team', url: 'https://rakshaai.co' },
    ],
    alternates: { canonical: url },
    robots: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
    openGraph: {
        title: 'PAN Card Fraud India: Your PAN Was the Most Targeted Identity Document in the World',
        description: 'Fake loans, fake ITR filings, fake company registrations using your PAN. A shopkeeper got a Rs 141 crore tax notice. How to check if yours has been misused, 7 free checks that take 10 minutes.',
        url,
        type: 'article',
        siteName: 'RakshaAI',
        locale: 'en_IN',
        publishedTime: publishedAt,
        modifiedTime: publishedAt,
        authors: ['RakshaAI Threat Intelligence Team', 'Rabinarayan Pradhan'],
        tags: ['PAN Card Fraud India', 'PAN Misuse India', 'Identity Theft India', 'Fake Loan India', 'August 2026'],
        images: [{ url: image, width: 1200, height: 630, alt: 'PAN card fraud India 2026, identity theft fake loan ITR misuse' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Your PAN Card Is India\'s Most Stolen Document. Check If Yours Is Misused, Free, 10 Minutes.',
        description: 'Fake loans, fake ITRs, fake companies in your name. 7 free checks to detect PAN misuse right now. Share with every Indian who has a PAN card, which is everyone.',
        images: [image],
    },
}

const faqs = [
    { question: 'How do I know if someone has taken a loan using my PAN in India?', answer: 'Check your credit report at cibil.com, and check it at the other three bureaus as well, Experian, Equifax and CRIF High Mark, because a lender reports to whichever bureau it subscribes to and a fraudulent loan can sit in one report and not another. Every loan application and every account linked to your PAN appears there. What you are looking for is a hard inquiry you did not make, which means someone applied for credit using your PAN, and any live account you did not open. You are entitled to one free full credit report from each bureau every calendar year, so four free reports a year is the floor. If an unauthorised loan appears, do three things in order: file at cybercrime.gov.in and save the acknowledgement number, raise a written dispute with the bureau and with the lender that reported the account, and keep the FIR or acknowledgement copy attached to the dispute. Under the RBI framework in force since April 2024, the lender and the bureau owe you Rs 100 for every day beyond 30 days that your dispute stays unresolved.' },
    { question: 'Can someone file an ITR using my PAN without my knowledge in India?', answer: 'Yes. It is harder than it used to be because e-verification is now tied to Aadhaar OTP, net banking or a demat account, but it happens, and the Income Tax Department has documented organised rackets doing it at scale. On 14 July 2025 the department ran a verification operation at more than 150 premises across Maharashtra, Tamil Nadu, Delhi, Gujarat, Punjab and Madhya Pradesh, targeting ITR preparers and intermediaries filing returns with fictitious deductions and, in some cases, false TDS returns designed to trigger inflated refunds. In the four months around that action, roughly 40,000 taxpayers voluntarily withdrew wrong claims worth about Rs 1,045 crore. Check your own position at incometax.gov.in under e-File, then Income Tax Returns, then View Filed Returns. If a return you did not file appears, or a refund was issued to a bank account that is not yours, report it through the e-filing portal grievance route and to the Income Tax helpline on 1800 103 0025, and file at cybercrime.gov.in in parallel.' },
    { question: 'What is the safest way to share my PAN in India?', answer: 'Assume every copy you hand over will outlive the transaction, and mark it so it cannot be reused. Write across the face of the photocopy, in ink that crosses part of the printed detail, the specific purpose and the date, for example For HDFC KYC only, 25 Aug 2026, then sign under it. That single line is what stopped most reuse in the documented Indian cases, because a copy already committed to one purpose is worthless to a shell company promoter. Never send your PAN on a WhatsApp group, to an unknown website, or by email to an address you cannot verify. Always ask for a written acknowledgement when you submit a physical copy, and ask who inside the organisation retains it. Where the counterparty only needs to confirm the number is real rather than see the card, offer the PAN verification route instead of a scan. And treat any request for a PAN copy plus an OTP together as fraud, always, without exception, because that combination is exactly how the Balotra cobbler ended up owing Rs 6.79 crore on a company he had never heard of.' },
    { question: 'Can I lock my PAN card to prevent misuse in India?', answer: 'No. Unlike Aadhaar, which can be biometrically locked and unlocked at will through myAadhaar, PAN has no lock feature and the Income Tax Department has not announced one, including under PAN 2.0. What you can do instead is build the layers that make misuse visible fast and hard to sustain. Keep PAN and Aadhaar linked, which is mandatory and which adds an authentication step to new account opening. Set credit alerts at your bureau so any new inquiry on your PAN reaches you by SMS or email the same day. Check Form 26AS and the Annual Information Statement at incometax.gov.in every quarter, because both show income and TDS credited against your PAN by third parties and will surface a fake employer or a fake firm long before a notice does. And if you already suspect misuse, file a written PAN misuse declaration with the police and with the Income Tax Department, which creates a dated legal record that protects you if a demand arrives years later, which in these cases it usually does.' },
    { question: 'India\'s PAN was the number one targeted identity document globally, what does that actually mean?', answer: 'It comes from the Entrust 2025 Identity Fraud Report, which analysed document verification attempts worldwide and found that the Indian tax ID, the PAN, was the single most targeted document of 2024, appearing in 27 percent of all document fraud attempts, ahead of the Pakistan National Identity Card at 18 percent and the Bangladesh National Identity Card at 15 percent. Two things drive that number. The first is availability, since blank PAN templates circulate freely online, which makes a convincing digital forgery cheap to produce. The second is value, because PAN is India\'s universal financial identifier, attached to banking, credit, investments, tax and property, so one working PAN unlocks an entire synthetic financial identity rather than a single account. The same report found digital forgeries overtook physical counterfeits for the first time in 2024, at 57 percent of all document fraud, a 244 percent rise on 2023 and a 1,600 percent rise since 2021.' },
    { question: 'A company has been registered in my name without my consent. What do I do?', answer: 'This is the most expensive form of PAN misuse in India and the slowest to surface, because the first signal is usually a tax or GST notice arriving years after the registration. Start by confirming it at mca.gov.in through MCA Services, then DIN Services, then Verify DIN PAN Details of Director, and through View Signatory Details, which shows the companies a person is attached to. If a company you do not recognise appears, file a written complaint with the Registrar of Companies for that jurisdiction, file at cybercrime.gov.in, and lodge an FIR at your local police station or cyber cell citing IT Act Sections 66C and 66D with BNS Section 318(4). Reply to the tax or GST notice within the stated deadline even though the demand is not yours, because silence converts a notice into a confirmed demand and then into account attachment, which is exactly what happened to the Balotra artisan whose bank accounts, fixed deposits and overdraft were frozen. Keep every document in one file, since these cases run for years and the paper trail is what eventually closes them.' },
]

const misuseTypes = [
    { name: 'Fake loan applications in your name', description: 'Personal and business loans taken against your PAN through digital KYC at banks and NBFCs, which appear on your credit report as accounts and hard inquiries you never made.' },
    { name: 'Fake ITR filing to claim fraudulent refunds', description: 'A return filed on your PAN with fictitious deductions or false TDS entries, engineered so the refund lands in an account controlled by the racket rather than by you.' },
    { name: 'Fake company or LLP registration', description: 'Shell firms incorporated on your PAN and used for bogus invoicing and input tax credit fraud, surfacing years later as a tax or GST demand running into crores.' },
    { name: 'SIM card registration using your PAN', description: 'Mobile connections issued against your identity documents and used for scam calls, mule account operation and OTP interception, with the trail leading back to you.' },
    { name: 'Dark web sale in fraud packages', description: 'Your PAN bundled with your Aadhaar, mobile number and address into a ready to use identity package sold on forums and Telegram channels to whoever needs a synthetic identity.' },
    { name: 'KYC bypass for financial accounts', description: 'Bank, wallet, demat and investment accounts opened on your PAN and used as mule accounts to receive and layer money stolen from other fraud victims.' },
]

const checkSteps = [
    { name: 'Check your CIBIL credit report at cibil.com', description: 'Look for loan inquiries or live accounts you did not open. Check Experian, Equifax and CRIF High Mark too, since a fraudulent loan can appear at only one bureau.' },
    { name: 'Check your ITR filing history at incometax.gov.in', description: 'Go to e-File, then Income Tax Returns, then View Filed Returns. Any return you did not file, or a refund routed to an unknown account, is misuse.' },
    { name: 'Check for companies registered in your name at mca.gov.in', description: 'Use MCA Services, then DIN Services, then Verify DIN PAN Details of Director, and View Signatory Details, to see every entity attached to your identity.' },
    { name: 'Check SIM cards registered on your documents at sancharsaathi.gov.in', description: 'Open the TAFCOP module, log in with your mobile number and an OTP, and flag every connection you do not recognise for disconnection.' },
    { name: 'Check your Form 26AS and Annual Information Statement', description: 'Both sit at incometax.gov.in and show every TDS credit and reported transaction linked to your PAN, which exposes a fake employer or a fake firm early.' },
    { name: 'Set up credit alerts at your bureau', description: 'Turn on alerts at cibil.com so any new credit inquiry against your PAN reaches you by SMS or email on the day it happens rather than months later.' },
    { name: 'Treat unexplained OTPs and account notifications as evidence', description: 'An OTP you did not request, or a welcome message from a lender you never approached, usually means someone is opening an account on your PAN right now.' },
]

const protectRules = [
    { name: 'Self attest every copy with purpose and date', description: 'Write For HDFC KYC only, 25 Aug 2026 across the face of the photocopy so it crosses the printed detail, then sign under it. A committed copy cannot be reused elsewhere.' },
    { name: 'Never share your PAN on WhatsApp groups, unknown websites or email', description: 'Anything sent through a group or an unverified form is out of your control permanently and is the most common route into dark web identity packages.' },
    { name: 'Always take a written acknowledgement when you submit a PAN copy', description: 'Ask who retains the copy and get it on paper. In a dispute years later, that acknowledgement is what shifts the burden away from you.' },
    { name: 'Set credit alerts for any new inquiry linked to your PAN', description: 'A same day alert turns a fraudulent loan from a problem you discover in two years into one you dispute in two days.' },
    { name: 'Keep PAN and Aadhaar linking active', description: 'Linking is mandatory and adds an authentication layer to new account opening, which raises the cost of using your PAN on a synthetic identity.' },
]

const responseSteps = [
    { name: 'Collect the evidence before you complain', description: 'Download the credit report showing the fraudulent account, the ITR history page, the MCA record, the notice itself, and every SMS or email you received.' },
    { name: 'File at cybercrime.gov.in and save the acknowledgement number', description: 'Choose Report Other Cybercrime, then Online Financial Fraud or Identity Theft as it applies. The acknowledgement number is what every later dispute hangs on.' },
    { name: 'Call 1930 the same hour if money has moved', description: 'If an account opened on your PAN has transacted, or a refund was diverted, the helpline can request a lien while the money is still sitting in the receiving account.' },
    { name: 'Raise a written dispute with the bureau and the reporting lender', description: 'Dispute at the bureau and with the lender that reported the account, attaching the cybercrime acknowledgement. The RBI framework sets a 30 day clock with Rs 100 a day after it.' },
    { name: 'Report ITR and e-filing misuse to the Income Tax Department', description: 'Use the e-filing portal grievance route and the helpline on 1800 103 0025, and lodge a PAN grievance through the TIN customer care complaint form.' },
    { name: 'Answer every tax or GST notice within the deadline', description: 'Even when the demand is not yours. Silence converts a notice into a confirmed demand and then into frozen accounts, which is how the Balotra case escalated.' },
    { name: 'File an FIR citing the correct sections', description: 'IT Act Sections 66C and 66D with BNS Section 318(4), plus the forgery sections where documents were fabricated. Keep the FIR copy with every dispute you file.' },
]

const schemas = [
    blogPostingSchema({
        headline: 'PAN Card Fraud India 2026: How Scammers Are Misusing Your PAN',
        description: 'India\'s PAN is the world\'s most targeted identity document. 6 ways PAN is misused, fake loans, ITR fraud, company registration. 7 free checks to detect misuse.',
        url: '/blog/pan-card-fraud-india',
        image,
        datePublished: publishedAt,
        dateModified: publishedAt,
        author: personSchema({ name: 'Rabinarayan Pradhan', jobTitle: 'Cybersecurity Writer', url: '/author/rabinarayan-pradhan', image: '/authors/rabinarayan-pradhan.jpeg', sameAs: ['https://www.linkedin.com/in/rabinarayan-pradhan-14ab9422b/'] }),
        section: 'Identity Fraud',
        keywords: ['PAN card fraud India 2026', 'PAN misuse India', 'fake loan using PAN India', 'how to check PAN misuse India', 'PAN identity theft India 2026', 'ITR filed without my knowledge India', 'CIBIL alert PAN fraud India', 'lock PAN card India'],
        wordCount: 3400,
    }),
    itemListSchema({
        name: 'The 6 ways scammers misuse stolen PAN details in India',
        description: 'Fake loan applications, fake ITR filing for fraudulent refunds, fake company and LLP registration, SIM card registration, dark web sale in fraud packages, and KYC bypass for financial accounts.',
        url: '/blog/pan-card-fraud-india#six-misuse-types',
        items: misuseTypes,
    }),
    itemListSchema({
        name: 'How to check if your PAN has been misused in India',
        description: 'Seven free checks across CIBIL, the income tax e-filing portal, MCA, Sanchar Saathi TAFCOP and Form 26AS that together take under ten minutes.',
        url: '/blog/pan-card-fraud-india#how-to-check',
        items: checkSteps,
    }),
    itemListSchema({
        name: 'How to protect your PAN from being misused in India',
        description: 'Five rules covering self attestation with purpose and date, safe sharing, written acknowledgements, credit alerts and PAN Aadhaar linking.',
        url: '/blog/pan-card-fraud-india#how-to-protect',
        items: protectRules,
    }),
    itemListSchema({
        name: 'What to do if your PAN has already been misused in India',
        description: 'The response sequence for Indian PAN misuse, from evidence collection through cybercrime.gov.in, the 1930 helpline, the credit bureau dispute, the Income Tax Department and the FIR.',
        url: '/blog/pan-card-fraud-india#already-misused',
        items: responseSteps,
    }),
    faqPageSchema(faqs),
    breadcrumbListSchema([
        { name: 'Home', url: '/' },
        { name: 'Blog', url: '/blog' },
        { name: 'PAN Card Fraud India', url: '/blog/pan-card-fraud-india' },
    ]),
]

function Source({ href, children }: { href: string; children: ReactNode }) {
    return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

function CaseCard({ label, headline, meta }: { label: string; headline: string; meta: string[] }) {
    return (
        <div className="not-prose my-7 overflow-hidden rounded-2xl border-2 border-amber-200 dark:border-amber-900">
            <div className="flex flex-col gap-1 bg-gradient-to-r from-amber-700 to-slate-900 px-5 py-4 text-white sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-200">{label}</p>
                <p className="text-base font-extrabold leading-tight sm:text-right">{headline}</p>
            </div>
            <dl className="grid grid-cols-1 gap-x-6 gap-y-2 bg-amber-50 px-5 py-4 sm:grid-cols-2 dark:bg-amber-950/30">
                {meta.map((row) => {
                    const [key, ...rest] = row.split(': ')
                    return (
                        <div key={row} className="flex gap-2 text-xs">
                            <dt className="min-w-[86px] font-bold uppercase tracking-wide text-amber-700 dark:text-amber-400">{key}</dt>
                            <dd className="text-gray-800 dark:text-gray-200">{rest.join(': ')}</dd>
                        </div>
                    )
                })}
            </dl>
        </div>
    )
}

export default function PanCardFraudIndiaPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />
            <BlogLayout title={title} description="Scammers use your PAN for fake loans, fake ITR refunds, fake company registrations and SIM fraud. Here is how to check if yours is misused, and what to do if it already has been." publishedAt={publishedAt} lastUpdated={publishedAt} readTime="12 min" author="Rabinarayan Pradhan" authorUrl="/author/rabinarayan-pradhan" primaryTool={{ label: 'Check a suspicious website before you upload your PAN to it', href: '/website-safety-checker' }} tags={['PAN Card Fraud India', 'PAN Misuse India', 'Identity Theft India', 'Fake Loan India']} slug="pan-card-fraud-india" sidebar={<SidebarPanCardFraud title={title} description={description} />}>
                <div className="not-prose mb-10 overflow-hidden rounded-2xl shadow-lg">
                    <Image src={image} alt="PAN card fraud India 2026, identity theft fake loan ITR misuse" width={1200} height={630} className="w-full object-cover" priority />
                </div>

                <p>A grocery shop owner in Khurja, Bulandshahr, received a notice from the Income Tax Department for sales of Rs 1,41,38,47,126. He runs the shop out of his own house. A shoemaker in Balotra, Rajasthan, received a GST recovery notice for Rs 6.79 crore against an export firm registered in Tamil Nadu, a state he has never visited. A twenty five year old student in Gwalior got a notice for Rs 46 crore of transactions routed through a company operating in Mumbai and Delhi. None of the three had ever registered a company. All three had, at some point, handed over a photocopy of a PAN card.</p>
                <p>That is <strong>PAN identity theft India 2026</strong> in its finished form, and the numbers behind it are not small. According to the Entrust 2025 Identity Fraud Report, the Indian tax ID was the most targeted identity document in the world in 2024, appearing in 27 percent of all document fraud attempts globally, ahead of the Pakistan National Identity Card at 18 percent and the Bangladesh National Identity Card at 15 percent. India is not on that list because Indians are careless. India is on that list because PAN is uniquely valuable, and uniquely easy to forge.</p>
                <p>This guide covers why PAN sits at the centre of Indian financial fraud, the six ways stolen PAN details are actually used, the real cases on police and tax department record, the seven free checks that tell you in ten minutes whether your PAN has been misused, and the exact sequence to follow if it already has been. It sits alongside our <Link href="/blog/aadhaar-data-breach-india">Aadhaar data breach guide</Link>, because in almost every documented case the two documents were stolen and used together.</p>

                <div className="not-prose my-8 rounded-2xl border-2 border-amber-200 bg-amber-50 p-6 dark:border-amber-800 dark:bg-amber-950/40">
                    <p className="mb-3 text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">If you think your PAN has already been misused</p>
                    <ol className="list-none space-y-2.5">
                        {[
                            'Pull your credit report at cibil.com and look for accounts and inquiries you never made',
                            'Open incometax.gov.in and check View Filed Returns, Form 26AS and your Annual Information Statement',
                            'Check mca.gov.in for any company or LLP attached to your PAN',
                            'File at cybercrime.gov.in and save the acknowledgement number before you dispute anything',
                            'Call 1930 the same hour if money has already moved through an account in your name',
                            'Answer every tax or GST notice inside the deadline, even when the demand is not yours',
                        ].map((step, i) => (
                            <li key={step} className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-amber-600 text-[11px] font-bold text-white">{i + 1}</span>
                                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{step}</span>
                            </li>
                        ))}
                    </ol>
                </div>

                <h2 id="why-pan-is-stolen">Why PAN Is India&apos;s Most Stolen Document</h2>
                <p>Two things make <strong>PAN misuse India</strong> a global category of fraud rather than a local nuisance, and it is worth being precise about both.</p>
                <p>The first is availability. Blank PAN templates circulate freely online, which means producing a convincing digital forgery costs a fraudster almost nothing. That matters more than it used to, because 2024 was the year digital document forgery overtook physical counterfeiting for the first time. Entrust found digital forgeries made up 57 percent of all document fraud worldwide, a 244 percent increase on 2023 and a 1,600 percent increase since 2021. A forged PAN no longer has to survive being held in a bank officer&apos;s hand. It has to survive being uploaded to a digital KYC flow, which is a far lower bar.</p>
                <p>The second is value. Aadhaar proves who you are. PAN proves you can transact. It is the identifier attached to your bank accounts, your credit history, your demat account, your mutual funds, your property registrations and your tax filings, and it is quoted on every transaction above the reporting threshold. One working PAN does not open one account. It opens a synthetic financial identity that can borrow, invoice, incorporate and file, all at once.</p>
                <p>The supply side is the part most people underestimate. Resecurity documented the personally identifiable information of roughly 815 million Indians offered for sale on the dark web, including Aadhaar and passport records alongside names, phone numbers and addresses, with the seller quoting 80,000 dollars for the full dataset. Breaches at Indian utilities have leaked the same combinations, including a Bengaluru Water Supply and Sewerage Board portal breach in which Aadhaar, PAN and payment data of users was put up for sale. The material is already out there in bulk, which is why the useful question is not whether your PAN has leaked but whether anyone has used it yet. Our <Link href="/blog/dark-web-india">dark web India guide</Link> covers how those markets operate.</p>
                <p>Professor Triveni Singh, a cybercrime expert and former IPS officer, put the mechanics plainly in a report on the surge in identity based lending fraud: cybercriminals are using these documents to create fake identities and target the entire financial ecosystem. The combination they need is small. PAN, Aadhaar number, a mobile number, and a photograph. All four are routinely collected together by every loan agent, gym, hotel and rental broker in the country.</p>

                <h2 id="six-misuse-types">The 6 Ways Scammers Misuse Stolen PAN Details</h2>
                <p>The document is the same in every case. What changes is the machine it is fed into, and how long it takes you to find out.</p>

                <div className="not-prose my-8 overflow-hidden rounded-2xl shadow-md">
                    <Image src="/blog/blog58/6-pan-misuse-types-india.jpg" alt="6 ways PAN card misused India 2026, fake loan ITR company SIM dark web KYC" width={900} height={506} className="mx-auto h-auto w-full max-w-2xl" />
                </div>

                <h3 id="misuse-1-fake-loans">Misuse 1: Fake Loan Applications in Your Name</h3>
                <p>This is the highest volume version and the one behind most <strong>fake loan using PAN India</strong> complaints. A fraudster combines your PAN with your Aadhaar number, a mobile number under their control and a photograph, completes a digital KYC journey at a bank or an NBFC, and draws a personal or business loan. The money goes to their account. The liability, the recovery calls and the credit damage go to yours.</p>
                <p>The scale of the damage has nothing to do with the size of the loan. In April 2022 the actor Rajkummar Rao posted publicly that his PAN had been misused to take a loan of Rs 2,500 in his name and that his CIBIL score had been affected as a result. Two thousand five hundred rupees. A public figure with the reach to tag the bureau directly, and it still took a public post to get it looked at. For everyone else, the first signal is usually a recovery call, or a home loan rejected for a default they have never heard of.</p>
                <p>What makes this category worse in India is timing. Fraudulent loans typically sit undetected for months, because nothing in the system tells you a stranger has borrowed against your identity unless you go looking. By the time the account is reported as delinquent, it has already aged on your report. Our <Link href="/blog/fake-loan-app-india-2026">fake loan app guide</Link> covers the lending side of this ecosystem, and our <Link href="/blog/kyc-update-scam-india">KYC update scam guide</Link> covers how the documents are harvested in the first place.</p>

                <h3 id="misuse-2-fake-itr">Misuse 2: Fake ITR Filing to Claim Fraudulent Tax Refunds</h3>
                <p>The phrase <strong>ITR filed without my knowledge India</strong> describes two different frauds. In the cleaner version, a return is filed on your PAN with fabricated deductions and, in some cases, false TDS entries, engineered so that a refund is generated and paid into an account the racket controls. In the messier version, you are recruited into it without understanding what you signed, by an agent promising a bigger refund for a commission.</p>
                <p>This is not a fringe problem. On 14 July 2025 the Income Tax Department launched a large scale verification operation at more than 150 premises across Maharashtra, Tamil Nadu, Delhi, Gujarat, Punjab and Madhya Pradesh, targeting ITR preparers and intermediaries running organised rackets that filed returns claiming fictitious deductions and exemptions, some of them submitting false TDS returns to extract excessive refunds. The department used third party financial data, ground intelligence and AI tooling to find the patterns. In the four months around that action, close to 40,000 taxpayers voluntarily withdrew wrong claims worth about Rs 1,045 crore.</p>
                <p>The reason to check your own filing history rather than assume is that the consequences land on the PAN holder, not on the preparer. If a return you did not file sits on your record, it is your assessment, your penalty exposure and your scrutiny. Open incometax.gov.in, go to e-File, then Income Tax Returns, then View Filed Returns, and read every year that is listed. Then read Form 26AS and the Annual Information Statement, which show every TDS credit and reported transaction that third parties have attached to your PAN. A salary from an employer you have never worked for shows up there first.</p>

                <h3 id="misuse-3-fake-company">Misuse 3: Fake Company or LLP Registration</h3>
                <p>This is the most expensive form of PAN misuse in India, and the cruellest, because the victim usually finds out through a demand notice rather than through anything they could have prevented at the time.</p>

                <CaseCard
                    label="Documented case, Bulandshahr"
                    headline="Grocery shop owner, Rs 141.38 crore tax notice"
                    meta={[
                        'Victim: Sudhir, runs a small grocery shop from his home in Nayaganj, Khurja',
                        'Notice: Reported sales of Rs 1,41,38,47,126',
                        'Mechanism: PAN allegedly used to incorporate six firms in Delhi',
                        'Timeline: First notice in 2022, further notice on 10 July',
                        'Status: Case registered at Khurja Police Station, investigation ongoing',
                        'Signal missed: No credit, MCA or 26AS check was ever run',
                    ]}
                />

                <p>The Bulandshahr case is not isolated, it is representative. A cobbler in Balotra district, Rajasthan, Jitendra Kumar Jingar, who makes traditional leather shoes in Gudamalani, received a GST recovery notice dated 5 May 2026 from the Assistant Commissioner of the Krishnagiri-2 Assessment Circle in Tamil Nadu, demanding Rs 6.79 crore from a firm called Shri Shivam Exporters for the financial years 2017-18 to 2019-20. He has never opened a company, never done export business and never been to Tamil Nadu. He believes his documents were misused after he approached a finance company in Barmer for a loan in 2018, following his father&apos;s death, when an executive collected his identity papers and an OTP saying both were needed to check his CIBIL score. Banks were directed to freeze his accounts, fixed deposits and overdraft facilities.</p>
                <p>In Gwalior, a twenty five year old student, Pramod Kumar Dandotiya, received income tax and GST notices revealing a company registered on his PAN, operating in Mumbai and Delhi since 2021, with Rs 46 crore of transactions attached. In Kanpur, a security guard&apos;s PAN was allegedly used to register a firm called Om Enterprises which recorded Rs 17.47 crore in textile transactions and triggered a CGST notice of Rs 3.14 crore, now under Crime Branch investigation.</p>
                <p>The pattern in all four is identical. A person with no business income, whose PAN was collected once in an unremarkable transaction, becomes the registered face of a shell entity used for bogus invoicing and input tax credit fraud. Government data shows the size of the machine: fake GST registrations obtained using forged or stolen PAN and Aadhaar credentials numbered 5,699 in 2023-24, 3,977 in 2024-25 and 1,517 in 2025-26, with detections of Rs 15,085 crore, Rs 13,109 crore and Rs 9,940 crore respectively. Over two years, 9,676 fake firms were identified with combined evasion above Rs 28,000 crore, leading to 1,178 arrests. Every one of those firms needed a PAN, and a great many of them borrowed one from someone who never knew.</p>
                <p>The government response has been to tighten the front door with risk based biometric Aadhaar authentication for new GST registrations, mandatory geo-tagging of business premises, and bank account submission within 30 days. Those measures help future victims. They do nothing for the people already carrying a demand, which is why the check at mca.gov.in matters now rather than later.</p>

                <h3 id="misuse-4-sim-cards">Misuse 4: SIM Card Registration Using Your PAN</h3>
                <p>Mobile connections issued against stolen identity documents are the plumbing of Indian cyber fraud. They are used to make scam calls, to operate mule accounts, to receive OTPs and to register the messaging accounts that run every other fraud on this list. When investigators trace a number, the trail leads to the identity on the customer acquisition form, which may be yours.</p>
                <p>The scale here is measurable because the government publishes it. As of July 2026 the Department of Telecommunications had disconnected more than five crore fraudulent mobile connections through the Sanchar Saathi platform and its modules. TAFCOP alone accounted for over 2.75 crore disconnections by December 2025. The Financial Fraud Risk Indicator, now integrated with more than a thousand banks and payment operators, is credited with preventing around Rs 1,800 crore in verified cyber fraud losses.</p>
                <p>The consumer facing part of that system is free and takes two minutes. Go to sancharsaathi.gov.in, open TAFCOP, log in with your mobile number and an OTP, and you will see every connection registered against your identity. Anything you do not recognise can be flagged for disconnection with one tap. Our <Link href="/blog/sim-swap-fraud-india">SIM swap fraud guide</Link> covers the related attack where your existing number is taken over rather than a new one issued.</p>

                <h3 id="misuse-5-dark-web">Misuse 5: Dark Web Sale, Your PAN in Fraud Packages</h3>
                <p>Individual PAN theft is retail. The wholesale trade is what feeds it. Stolen records are aggregated into identity packages, PAN plus Aadhaar plus mobile number plus address plus a photograph, and sold on dark web forums and Telegram channels, with payment in cryptocurrency later converted to rupees through exchanges. The Resecurity disclosure of PII belonging to roughly 815 million Indians is the largest documented example, and utility and hospital breaches have supplied a steady stream since.</p>
                <p>Prices are low, which is the uncomfortable part. Complete stolen databases have been listed on breach forums for a few hundred dollars, because the seller monetises volume while the buyer monetises each identity individually. A package that costs a fraudster a few hundred rupees can support a loan application, a GST registration and three SIM cards.</p>
                <p>You cannot recall data that has already been sold. What you can control is detection speed, which is the entire argument for running the seven checks below on a schedule rather than after a notice arrives.</p>

                <h3 id="misuse-6-kyc-bypass">Misuse 6: KYC Bypass for Financial Accounts</h3>
                <p>The last category is the one that turns you from a victim into a suspect. Bank accounts, wallets, demat accounts and investment accounts opened on your PAN through a digital KYC flow become mule accounts, used to receive money stolen from other fraud victims and to layer it through several transfers before it is withdrawn.</p>
                <p>When those funds are traced, the account is frozen and the account holder of record is questioned. The account holder of record is whoever the PAN belongs to. Explaining that you never opened it is possible, and people do it successfully, but it takes months and it starts from the wrong side of the table. Our <Link href="/blog/mule-account-scam-india">mule account guide</Link> covers how those accounts are recruited and used, and our <Link href="/blog/bank-account-fraud-india">bank account fraud guide</Link> covers the freeze and unfreeze process.</p>

                <h2 id="how-to-check">How to Check If Your PAN Has Been Misused</h2>

                <div className="not-prose my-8 rounded-2xl border-2 border-blue-200 bg-blue-50 p-6 dark:border-blue-800 dark:bg-blue-950/40">
                    <p className="mb-3 text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">How to check if your PAN has been misused in India</p>
                    <ol className="list-none space-y-2.5">
                        {[
                            'Check your CIBIL credit report at cibil.com, look for loan inquiries or accounts you did not open',
                            'Check your ITR filing history at incometax.gov.in, e-File, then Income Tax Returns, then View Filed Returns',
                            'Check for companies registered in your name at mca.gov.in, MCA Services, then View Signatory Details',
                            'Check SIM cards registered with your documents at sancharsaathi.gov.in, TAFCOP module',
                            'Check your Form 26AS at incometax.gov.in, which shows all TDS credits linked to your PAN',
                            'Set up credit alerts at cibil.com so new credit inquiries reach you the same day',
                            'Check your email and phone for unknown financial account OTPs or welcome notifications',
                        ].map((step, i) => (
                            <li key={step} className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-[11px] font-bold text-white">{i + 1}</span>
                                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{step}</span>
                            </li>
                        ))}
                    </ol>
                    <p className="mt-4 text-xs font-semibold text-blue-800 dark:text-blue-300">All seven checks are free and take under 10 minutes in total. Anything suspicious goes to cybercrime.gov.in and the 1930 helpline.</p>
                </div>

                <div className="not-prose my-8 overflow-hidden rounded-2xl shadow-md">
                    <Image src="/blog/blog58/how-to-check-pan-misuse-india.jpg" alt="How to check if PAN is misused India, 7 free checks CIBIL ITR MCA TAFCOP" width={900} height={506} className="mx-auto h-auto w-full max-w-2xl" />
                </div>

                <p>Three of those steps are done badly often enough to be worth expanding, because a check that misses the fraud is worse than no check at all.</p>
                <p><strong>Do not stop at one bureau.</strong> India has four credit information companies, TransUnion CIBIL, Experian, Equifax and CRIF High Mark, and a lender reports only to the bureaus it subscribes to. A fraudulent loan can appear in one report and be entirely absent from another. You are entitled to one free full credit report from each bureau every calendar year, so the honest answer to <strong>how to check PAN misuse India</strong> is four reports, not one. Space them across the year and you get quarterly coverage for free.</p>
                <p><strong>Read Form 26AS and the AIS, not just the ITR list.</strong> The filed returns page tells you whether a return exists. Form 26AS and the Annual Information Statement tell you what the rest of the financial system has reported against your PAN, including TDS deducted by employers you have never worked for and high value transactions you never made. In the shell company cases, this is the layer where the fraud was visible years before the notice arrived.</p>
                <p><strong>Treat an unexplained OTP as a live event, not a wrong number.</strong> An OTP from a bank, a lender or a broker you have no relationship with usually means an account is being opened on your PAN at that moment. Do not share it, obviously, but also do not ignore it. Screenshot it with the timestamp, note the sender ID, and check your credit report the same week.</p>
                <p>One more habit worth building. Run these checks on a schedule, not on a suspicion. Quarterly is enough for most people. The single variable that decided the outcome in every documented Indian case was how long the misuse ran before anyone looked.</p>

                <h2 id="how-to-protect">How to Protect Your PAN From Being Misused</h2>
                <p>You cannot make your PAN unusable, because it has to be quoted to function. What you can do is make each copy you hand over useless for anything except the transaction it was given for, and make new activity on your PAN visible within days rather than years.</p>

                <div className="not-prose my-8 overflow-hidden rounded-2xl shadow-md">
                    <Image src="/blog/blog58/how-to-protect-pan-card-india.jpg" alt="How to protect PAN card from misuse India, safe sharing rules" width={900} height={506} className="mx-auto h-auto w-full max-w-2xl" />
                </div>

                <ul>
                    <li><strong>Self attest every copy with purpose and date.</strong> Write the specific purpose and the date across the face of the photocopy, in ink that crosses part of the printed detail, for example For HDFC KYC only, 25 Aug 2026, and sign under it. A copy already committed to one named purpose is worthless to a shell company promoter, and its presence in a fraudulent file is itself evidence in your favour.</li>
                    <li><strong>Never send your PAN on a WhatsApp group, an unknown website or unverified email.</strong> Group media is downloaded by every member and forwarded onward permanently. Unknown websites are the single most common entry point into the identity packages sold on dark web forums.</li>
                    <li><strong>Take a written acknowledgement every time you submit a physical copy.</strong> Ask who retains it and get that on paper. Years later, in a dispute over a firm you never registered, an acknowledgement naming the recipient is what moves the burden off you.</li>
                    <li><strong>Never give a PAN copy and an OTP together.</strong> No legitimate CIBIL check, KYC process or loan enquiry requires you to read out an OTP to a person. That exact combination, documents plus an OTP framed as a credit score check, is what the Balotra artisan handed over in 2018 and what produced a Rs 6.79 crore demand in 2026.</li>
                    <li><strong>Set credit alerts for any new inquiry linked to your PAN.</strong> Alerts at your bureau convert a fraudulent loan from something you discover in eighteen months into something you dispute in two days, and the dispute clock is far kinder when the account is fresh.</li>
                    <li><strong>Keep PAN and Aadhaar linking active.</strong> It is mandatory anyway, and it adds an authentication layer to new account opening that raises the cost of running your PAN inside a synthetic identity.</li>
                    <li><strong>Redact what does not need to be visible.</strong> When a counterparty only needs to see that the card exists rather than read every field, mask the parts they do not need. Where they only need to confirm the number is genuine, offer online PAN verification instead of a scan.</li>
                    <li><strong>Ask what happens to the copy.</strong> Gyms, brokers, hotels and loan agents collect PAN copies routinely and store them badly. Asking the question changes behaviour more often than you would expect, and it tells you which counterparties to refuse.</li>
                </ul>
                <p>On the question people ask most, <strong>lock PAN card India</strong>, the answer is unfortunately short. Aadhaar can be biometrically locked and unlocked through myAadhaar. PAN cannot. PAN 2.0, the Rs 1,435 crore modernisation approved in November 2024, brings a dynamic QR code that pulls your name, date of birth, photograph and number live from the department database rather than freezing them into a printed image, and adds logic to identify and deactivate duplicate PANs. Both are real improvements against forged and cloned cards. Neither is a lock, and neither stops a genuine PAN number being quoted on a fraudulent application.</p>

                <h2 id="already-misused">What To Do If Your PAN Has Been Misused</h2>
                <p>Sequence matters here, because the acknowledgement number from step two is what every later step depends on.</p>
                <p><strong>1. Collect the evidence first.</strong> Download the credit report page showing the fraudulent account, the ITR history screen, the MCA record, the notice itself, and every SMS or email you received. Do it before you complain anywhere, because records get updated and screens change.</p>
                <p><strong>2. File at cybercrime.gov.in and save the acknowledgement number.</strong> Choose Report Other Cybercrime, then the category that fits, Online Financial Fraud where money moved and Identity Theft where it has not yet. You do not need to have lost money to file. The acknowledgement number is what turns a credit bureau dispute from a request into a documented fraud claim.</p>
                <p><strong>3. Call 1930 the same hour if money has moved.</strong> If an account opened on your PAN has transacted, or a tax refund was diverted, the helpline can request a lien while the money is still sitting in the receiving account. That window is measured in minutes. Our <Link href="/blog/recover-money-online-fraud-india">money recovery guide</Link> sets out the first hour in detail.</p>
                <p><strong>4. Dispute in writing with both the bureau and the lender.</strong> Raise the dispute at the credit bureau and separately with the lender that reported the account, attaching the cybercrime acknowledgement and the FIR if you have one. This is where the RBI framework in force since 26 April 2024 works for you. If your complaint about incorrect credit information is not resolved within 30 calendar days, you are owed Rs 100 for every additional day, and the credit institution owes compensation if it fails to send corrected information to the bureau within 21 days of being informed. Compensation is payable into your account within five working days of resolution, and wrongful denial can be escalated to the RBI Ombudsman under the Integrated Ombudsman Scheme, 2021. Cite the framework in the complaint itself. It changes how quickly it is handled.</p>
                <p><strong>5. Report ITR and e-filing misuse to the Income Tax Department.</strong> Use the e-filing portal&apos;s own account misuse and grievance route, call the helpline on 1800 103 0025, and lodge a PAN grievance through the TIN customer care complaint form. If a return was filed on your PAN that you did not file, say so in writing and keep the submission receipt.</p>
                <p><strong>6. Answer every notice inside its deadline, even when the demand is not yours.</strong> This is the step that decides how bad the case gets. An unanswered notice becomes a confirmed demand, and a confirmed demand becomes attachment of your bank accounts, fixed deposits and overdraft facilities, which is precisely what happened in Balotra. Reply, state clearly that the entity is not yours, attach your FIR and cybercrime acknowledgement, and ask for the registration documents on which the entity was created.</p>
                <p><strong>7. File an FIR at your local police station or cyber cell.</strong> Cite IT Act Section 66C for identity theft and Section 66D for cheating by personation using a computer resource, with BNS Section 318(4) where property or money was dishonestly obtained, plus the forgery provisions where documents were fabricated. Keep the FIR copy attached to every dispute, notice reply and grievance you file afterwards.</p>
                <p><strong>8. Where a company was registered on your PAN, write to the Registrar of Companies.</strong> File a written complaint with the RoC for that jurisdiction stating you never consented to the incorporation or the directorship, and ask for the record to be flagged. These cases run long, so keep every document in one physical and one digital file from day one.</p>

                <h2 id="what-the-law-says">What Indian Law Actually Gives You</h2>
                <p>PAN misuse is not a paperwork problem that you sort out with a phone call. It is a criminal offence on several counts, and you can file without having lost a rupee yourself.</p>
                <CaseCard
                    label="The sections and rules that apply"
                    headline="Misusing your PAN is a criminal offence in India"
                    meta={[
                        'IT Act 66C: Identity theft, up to 3 years and Rs 1 lakh fine',
                        'IT Act 66D: Cheating by personation using a computer resource, up to 3 years',
                        'BNS 319: Cheating by personation',
                        'BNS 318(4): Cheating where property is dishonestly obtained, up to 7 years',
                        'RBI framework: Rs 100 a day if a credit dispute runs past 30 days',
                        'Escalation: RBI Ombudsman, Integrated Ombudsman Scheme 2021',
                    ]}
                />
                <p>The RBI compensation framework is the piece almost nobody invokes and the one that produces the fastest movement. It came out of two circulars dated 26 October 2023 and took effect on 26 April 2024. It binds both the credit institutions that report your data and the credit information companies that hold it, it sets a hard 30 day clock on complaint resolution, it puts a 21 day obligation on the lender to send corrections to the bureau, and it makes the compensation payable into your bank account within five working days of resolution rather than on request. A dispute letter that quotes the framework, the dates and the acknowledgement number from cybercrime.gov.in is a materially different document from a form filled in on a bureau website. Our <Link href="/blog/cyber-law-india-victim-rights">victim rights guide</Link> covers what banks and police are obliged to do once you file.</p>

                <div className="not-prose my-10 rounded-2xl bg-gradient-to-br from-slate-950 to-amber-950 p-7 text-white">
                    <h2 id="instagram-reel-script" className="text-2xl font-extrabold">30 Second Instagram Reel Script</h2>
                    <p className="mt-2 text-sm text-amber-100">Format: hook on the notice, cut through the six misuses, land on the seven checks, close on the photocopy line. Shoot vertical 9:16, burn in Hindi and English captions for sound off viewers.</p>
                    <div className="mt-6 space-y-4 text-sm leading-6">
                        <div><strong className="text-amber-300">0 to 5 seconds, hook:</strong> Close up on a tax notice, camera pushes in on the figure Rs 141,38,47,126, then cut to a small grocery shop. Voice: &quot;Ek chhoti si kirana dukaan. Aur Income Tax ka notice, ek sau ikkyalis crore ka. Usne kabhi koi company nahi kholi. Bas ek baar PAN card ki photocopy di thi.&quot;</div>
                        <div><strong className="text-amber-300">5 to 12 seconds, the problem:</strong> PAN card on screen, six icons fan out around it, loan, ITR, company, SIM, dark web, KYC. Voice: &quot;Aapka PAN sirf tax ka number nahi hai. Isse loan liya ja sakta hai, fake ITR file ho sakti hai, aapke naam par company khul sakti hai, SIM nikal sakta hai.&quot;</div>
                        <div><strong className="text-amber-300">12 to 20 seconds, the scale:</strong> Cut to the stat card, 27 percent, India number one. Voice: &quot;Aur ye koi chhoti baat nahi hai. 2024 mein duniya bhar mein sabse zyada targeted document Indian PAN card tha. Har chaar mein se ek document fraud, India ka PAN.&quot;</div>
                        <div><strong className="text-amber-300">20 to 26 seconds, the check:</strong> Phone screen, quick cuts through cibil.com, incometax.gov.in, mca.gov.in, sancharsaathi.gov.in. Voice: &quot;Das minute do apne aap ko. CIBIL report dekho, ITR history dekho, MCA par apna naam check karo, aur TAFCOP par dekho kitne SIM chal rahe hain aapke naam se. Sab free hai.&quot;</div>
                        <div><strong className="text-amber-300">26 to 30 seconds, punchline and CTA:</strong> Black screen, one line of text, then the RakshaAI logo. Voice: &quot;Paanch rupaye ki photocopy, pachaas lakh ka loan bana sakti hai. Har copy par likho, kis kaam ke liye aur kis date ko. RakshaAI. Dene se pehle soch lo.&quot;</div>
                    </div>
                    <p className="mt-5 text-xs text-amber-200"><strong>On-screen caption:</strong> Your PAN was the most targeted identity document in the world in 2024. Fake loans, fake ITRs, fake companies. Run the seven free checks tonight, they take ten minutes. If something is wrong, file at cybercrime.gov.in and call 1930.</p>
                </div>

                <h2 id="frequently-asked-questions">Frequently Asked Questions</h2>
                {faqs.map((faq) => <div key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}

                <h2 id="sources-and-credits">Sources and Credits</h2>
                <ul>
                    <li><Source href="https://www.entrust.com/company/newsroom/deepfake-attacks-strike-every-five-minutes-amid-244-surge-in-digital-document-forgeries">Entrust, 2025 Identity Fraud Report</Source>: the finding that the Indian tax ID was the most targeted identity document globally in 2024 at 27 percent of document fraud attempts, ahead of Pakistan at 18 percent and Bangladesh at 15 percent, the availability of online templates as the driver, and digital forgeries reaching 57 percent of all document fraud, up 244 percent on 2023 and 1,600 percent since 2021.</li>
                    <li><Source href="https://www.deccanherald.com/india/uttar-pradesh/uttar-pradesh-shopkeeper-stunned-by-rs-141-cr-tax-notice-says-pan-misused-for-shell-firms-3706280">Deccan Herald, Uttar Pradesh Shopkeeper Stunned by Rs 141 Cr Tax Notice, Says PAN Misused for Shell Firms</Source>: the Khurja grocery shop owner, the notice for sales of Rs 1,41,38,47,126, the six Delhi firms allegedly incorporated on his PAN, the earlier 2022 notice, and the case registered at Khurja Police Station.</li>
                    <li><Source href="https://www.business-standard.com/india-news/pan-card-fraud-up-shopkeeper-141-crore-tax-notice-gst-scam-125090100472_1.html">Business Standard, Rs 141 Cr Tax Notice Stuns UP Shopkeeper, PAN Linked to 6 Delhi Firms</Source>: additional reporting on the same case and on how PAN misuse produces shell company demands.</li>
                    <li><Source href="https://www.freepressjournal.in/business/rajasthan-footwear-artisan-gets-678-crore-gst-notice-fake-export-firm-allegedly-registered-using-his-pan">Free Press Journal, Rajasthan Footwear Artisan Gets Rs 6.78 Crore GST Notice, Fake Export Firm Allegedly Registered Using His PAN</Source>: Jitendra Kumar Jingar of Gudamalani, Balotra, the 5 May 2026 notice from the Krishnagiri-2 Assessment Circle in Tamil Nadu, the firm Shri Shivam Exporters, the 2018 loan enquiry in Barmer where identity papers and an OTP were collected as a CIBIL check, and the freezing of his accounts, fixed deposits and overdraft.</li>
                    <li><Source href="https://www.businesstoday.in/personal-finance/news/story/my-pan-card-has-been-misused-college-student-from-gwalior-gets-rs-46-crore-income-tax-notice-423507-2024-03-30">Business Today, My PAN Card Has Been Misused, College Student From Gwalior Gets Rs 46 Crore Income Tax Notice</Source>: Pramod Kumar Dandotiya, the company registered on his PAN operating in Mumbai and Delhi since 2021, and the Rs 46 crore of transactions attached to it.</li>
                    <li><Source href="https://the420.in/pan-card-fraud-credit-score-identity-theft-cybercrime/">The420.in, Experts Warn of Rising PAN and Aadhaar Misuse in Loan Fraud Cases</Source>: the Kanpur security guard whose PAN was allegedly used to register Om Enterprises with Rs 17.47 crore in transactions and a Rs 3.14 crore CGST notice, the digital KYC mechanism used to draw fraudulent loans, and the quote from Professor Triveni Singh, cybercrime expert and former IPS officer.</li>
                    <li><Source href="https://x.com/rajkummarrao/status/1510116104341192706">Rajkummar Rao on X, 2 April 2022</Source>: the actor&apos;s public fraud alert that his PAN had been misused for a Rs 2,500 loan and that his CIBIL score had been affected as a result.</li>
                    <li><Source href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2144602&reg=48&lang=2">Press Information Bureau, Income Tax Department Cracks Down on Bogus Claims of Deductions and Exemptions</Source>: the verification operation launched on 14 July 2025 at over 150 premises across Maharashtra, Tamil Nadu, Delhi, Gujarat, Punjab and Madhya Pradesh, the organised rackets of ITR preparers filing fictitious deductions and false TDS returns, and the use of third party data and AI tooling.</li>
                    <li><Source href="https://trak.in/stories/40000-tax-payers-withdraw-rs-1000-crore-bogus-claims-dont-chase-higher-refunds-by-faking-claims/">Trak.in, 40,000 Taxpayers Withdraw Rs 1,000 Crore Bogus Claims</Source>: the roughly 40,000 taxpayers who voluntarily withdrew wrong claims worth about Rs 1,045 crore in the four months around the crackdown.</li>
                    <li><Source href="https://taxguru.in/goods-and-service-tax/fraudulent-gst-registration-forged-stolen-pan-aadhaar.html">TaxGuru, Fraudulent GST Registration Using Forged or Stolen PAN and Aadhaar</Source>: the year on year counts of fake GST registrations obtained on forged or stolen PAN and Aadhaar, 5,699 in 2023-24, 3,977 in 2024-25 and 1,517 in 2025-26, with detections of Rs 15,085 crore, Rs 13,109 crore and Rs 9,940 crore, and the biometric authentication and geo-tagging countermeasures.</li>
                    <li><Source href="https://the420.in/fake-gst-registrations-forged-pan-aadhaar-tax-evasion-india/">The420.in, Government Tightens Noose on Fake GST Registrations, 489 Cases Linked to Forged PAN and Aadhaar</Source>: the enforcement picture on fake registrations built on stolen identity documents and the tax evasion detected against them.</li>
                    <li><Source href="https://taxguru.in/goods-and-service-tax/government-detects-rs-38134-crore-fake-itc-fraud-3-years-177-arrests-reported.html">TaxGuru, Government Detects Rs 38,134 Crore Fake ITC Fraud in 3 Years</Source>: the scale of fake input tax credit fraud run through shell firms, and the arrests and prosecutions arising from it.</li>
                    <li><Source href="https://www.resecurity.com/blog/article/pii-belonging-to-indian-citizens-including-their-aadhaar-ids-offered-for-sale-on-the-dark-web">Resecurity, PII Belonging to Indian Citizens, Including Their Aadhaar IDs, Offered for Sale on the Dark Web</Source>: the personally identifiable information of roughly 815 million Indians offered for sale, including Aadhaar and passport records with names, phone numbers and addresses, and the 80,000 dollar asking price for the full dataset.</li>
                    <li><Source href="https://www.oneindia.com/bengaluru/bwssb-data-breach-hackers-breach-portal-aadhaar-pan-and-payment-data-of-users-sold-on-dark-web-4138277.html">OneIndia, BWSSB Data Breach, Aadhaar, PAN and Payment Data of Users Sold on Dark Web</Source>: an Indian utility breach in which Aadhaar, PAN and payment data was taken and listed for sale.</li>
                    <li><Source href="https://www.communicationstoday.co.in/dot-says-over-five-crore-fake-mobile-connections-disconnected-in-anti-fraud-drive/">Communications Today, DoT Says Over Five Crore Fake Mobile Connections Disconnected in Anti Fraud Drive</Source>: the five crore fraudulent connections disconnected through the Sanchar Saathi platform as of July 2026, the TAFCOP and Chakshu modules, and the Financial Fraud Risk Indicator credited with preventing around Rs 1,800 crore in losses.</li>
                    <li><Source href="https://righttoinformation.wiki/check-sim-misuse-tafcop-2026">RTI Wiki, Check SIM Misuse via TAFCOP on Sanchar Saathi 2026</Source>: the step by step TAFCOP process for seeing every SIM registered against your identity and flagging the ones you do not recognise.</li>
                    <li><Source href="https://www.businesstoday.in/personal-finance/top-story/story/rbis-new-directive-for-credit-institutions-pay-rs-100-compensation-for-each-day-of-delay-in-complaint-redressal-403505-2023-10-27">Business Today, RBI Directive, Rs 100 Compensation for Each Day of Delay in Complaint Redressal</Source>: the 26 October 2023 circulars effective 26 April 2024, the 30 day resolution clock, the 21 day correction obligation on credit institutions, the five working day payment window, and the escalation route to the RBI Ombudsman under the Integrated Ombudsman Scheme, 2021.</li>
                    <li><Source href="https://www.incometax.gov.in/iec/foportal/e-filing%20account%20misuse">Income Tax Department, e-Filing Account Misuse</Source>: the official route for reporting misuse of an e-filing account and a PAN, and the department&apos;s guidance on what to submit.</li>
                    <li><Source href="https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/verify-din-pan-details-of-director.html">Ministry of Corporate Affairs, Verify DIN and PAN Details of Director</Source>: the free public check for finding companies and directorships attached to a PAN, alongside View Signatory Details.</li>
                    <li><Source href="https://cybercrime.gov.in">National Cybercrime Reporting Portal</Source>: the official complaint route for identity theft and online financial fraud, and India&apos;s national cybercrime helpline, 1930.</li>
                    <li><Source href="https://www.cibil.com">TransUnion CIBIL</Source>: the credit report and credit alert service used to detect loans and inquiries made against a PAN without the holder&apos;s knowledge.</li>
                </ul>

                <div className="not-prose mt-10 rounded-2xl bg-amber-600 p-7 text-white">
                    <h2 className="text-2xl font-extrabold">A Rs 5 photocopy of your PAN can open a Rs 50 lakh loan in the wrong hands.</h2>
                    <p className="mt-2 text-sm leading-6 text-amber-100">Before you upload your PAN to a website, a loan app or a KYC form that arrived in a message, check what you are giving it to. It takes less time than the urgency the other side is manufacturing.</p>
                    <Link href="/website-safety-checker" className="mt-5 inline-flex rounded-xl bg-white px-5 py-3 text-sm font-bold text-amber-700 hover:bg-amber-50">Check for free</Link>
                </div>
            </BlogLayout>
        </>
    )
}
