import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import BlogLayout from '@/components/BlogLayout'
import SidebarElectricityBillScam from '@/components/blog/SidebarElectricityBillScam'
import { blogPostingSchema, breadcrumbListSchema, faqPageSchema, itemListSchema, jsonLd, personSchema } from '@/lib/seo/schema'

const title = 'Electricity Bill Scam India: That Disconnection Today SMS Is Always Fake'
const description = 'Your electricity will be disconnected tonight, call this officer immediately. That SMS reaches crores of Indians every day and it is always a scam. Here is how the three variants work, what the law actually says about disconnection, and the 30 second check that settles it.'
const url = 'https://rakshaai.co/blog/electricity-bill-scam-india'
const image = '/blog/blog62/electricity-bill-scam-india-hero.jpg'
const publishedAt = '2026-09-04T00:00:00.000Z'

export const metadata: Metadata = {
    title: { absolute: 'Electricity Bill Scam India 2026: That Disconnection Today SMS Is Always Fake' },
    description: 'Your electricity will be disconnected tonight, call this number immediately. This SMS reaches crores of Indians daily. It is always a scam. Here is how it works and what to do in 30 seconds.',
    keywords: ['electricity bill scam India 2026', 'electricity disconnection SMS scam India', 'fake electricity bill India', 'utility bill fraud India 2026', 'fake electricity department call India', 'BESCOM scam India', 'MSEDCL scam India', 'how to verify electricity bill India', 'electricity bill WhatsApp scam India', 'fake power disconnection message India'],
    authors: [
        { name: 'Rabinarayan Pradhan', url: 'https://rakshaai.co/author/rabinarayan-pradhan' },
        { name: 'RakshaAI Threat Intelligence Team', url: 'https://rakshaai.co' },
    ],
    alternates: { canonical: url },
    robots: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
    openGraph: {
        title: 'Electricity Disconnection SMS India: This Message Is Always a Scam, Every Time',
        description: 'Real electricity boards do not text you to pay via WhatsApp UPI within 2 hours. The law gives you 15 clear days of written notice. Check your real bill at your board official portal.',
        url,
        type: 'article',
        siteName: 'RakshaAI',
        locale: 'en_IN',
        publishedTime: publishedAt,
        modifiedTime: publishedAt,
        authors: ['RakshaAI Threat Intelligence Team', 'Rabinarayan Pradhan'],
        tags: ['Electricity Bill Scam India', 'Disconnection SMS Scam', 'Utility Fraud India', 'SMS Phishing', 'September 2026'],
        images: [{ url: image, width: 1200, height: 675, alt: 'Electricity bill scam India 2026, fake disconnection SMS scam' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'That Electricity Disconnects Tonight SMS? It Is 100 Percent a Scam. Every Single Time.',
        description: 'No electricity board demands WhatsApp payment within 2 hours. The Electricity Act gives you 15 clear days. Share this, every Indian gets this SMS.',
        images: [image],
    },
}

const faqs = [
    { question: 'Does BESCOM, MSEDCL or any Indian electricity board send disconnection SMS warnings?', answer: 'Electricity boards do send SMS reminders for overdue bills, but they arrive from a registered alphanumeric sender header, not from a 10 digit mobile number. MSEDCL published its own list when it warned consumers on 14 April 2026, naming VM-MSEDCL, VK-MSEDCL, AM-MSEDCL and JM-MSEDCL as its only legitimate headers, and stating plainly that it does not send bill related messages from personal mobile numbers. Since 6 May 2025 every registered header in India also carries a category suffix under TRAI rules, so a genuine service message from a board reads as a header ending in -S or -G, and a promotional one as -P. A legitimate notice also never asks you to contact an officer on a personal number, never asks you to download an application to make a payment, and never routes payment to an individual UPI ID. Any message that does any of those three things is a scam regardless of how official the wording sounds.' },
    { question: 'What happens if I do not pay my electricity bill on time in India?', answer: 'Your board sends reminder notices, and if the dues remain unpaid it must serve a formal written disconnection notice before cutting supply. Section 56 of the Electricity Act, 2003 is explicit about this: a licensee may cut off supply only after giving not less than fifteen clear days notice in writing, and must restore supply once the charges and the reconnection expenses are paid. The same section gives you the right to pay under protest while a billing dispute is pending, and sets a two year limitation on recovering dues from the date they first became due. What no board in India can do is send a single SMS at 8:45 pm threatening a cut at 9:30 pm the same night and demand immediate payment to an unknown number. That timeline does not exist in law, which is precisely why it is the clearest tell in the entire scam.' },
    { question: 'How do I find my real electricity bill amount in India?', answer: 'Open your electricity board official app or type its website address yourself, log in with your consumer number, and read the bill there. Do not reach a payment page through a link in an SMS or a WhatsApp message, because the link is the whole attack. The major official portals are mahadiscom.in for MSEDCL in Maharashtra, bescom.co.in for BESCOM in Karnataka, bsesdelhi.com for BSES and ndpl.in for Tata Power Delhi, tatapower.com and adanielectricity.com in Mumbai, and torrentpower.com in the Torrent Power licence areas. Every other state board publishes on a .co.in or .gov.in address. Bharat BillPay, reached through your own bank or UPI app, is also a safe route because the biller is verified inside the network. If you are unsure whether you actually have dues, call the published helpline, which is 1912 in most states, taken from the bill or the official website rather than from any message.' },
    { question: 'I already sent money to an electricity scammer, what should I do?', answer: 'Call 1930 immediately and give the UPI ID or the phone number you paid, the amount and the exact time. The first hour is when a beneficiary account can still realistically be frozen, and the Citizen Financial Cyber Fraud Reporting and Management System has held more than Rs 11,158 crore across 32.80 lakh complaints by working inside that window. File in parallel at cybercrime.gov.in under Financial Fraud. If you installed anything the caller told you to install, whether AnyDesk, QuickSupport, TeamViewer or an APK file sent on WhatsApp, put the phone into aeroplane mode first, uninstall it, and change your net banking and UPI credentials from a different device, because the attacker may still be watching the screen. Then report the number at rakshaai.co so the next person who checks it sees a warning rather than a sales pitch.' },
    { question: 'How do I report a fake electricity bill SMS in India?', answer: 'Forward the message to 1909, which is the TRAI spam reporting number, and report the sender at the Chakshu facility on the Sanchar Saathi portal, sancharsaathi.gov.in. Those reports do produce action: the Department of Telecommunications told the Rajya Sabha on 5 February 2026 that 5.19 lakh reports came through Chakshu in 2025 alone, and that citizen inputs had led to 39.43 lakh mobile connections being disconnected, 2.27 lakh handsets blacklisted and 1.31 lakh SMS templates blocked. Report the number at rakshaai.co as well. If the message carried a link, run it through rakshaai.co/website-safety-checker before you do anything else, and never to see what it looks like. If money was lost, file at cybercrime.gov.in and call 1930.' },
    { question: 'How can I tell a fake electricity disconnection SMS from a real one in India?', answer: 'Five checks separate them and every one of them can be done in seconds. Look at the sender: a real board texts from a registered header such as VM-MSEDCL, a scam texts from a 10 digit mobile number. Look at the deadline: a real notice cannot demand payment tonight or within two hours, because Section 56 of the Electricity Act requires fifteen clear days of written notice. Look at the contact: a real board publishes a single helpline such as 1912, it does not ask you to ring an officer on a personal number. Look at the payment route: a real board collects through its own portal or Bharat BillPay, never into a personal UPI ID. And look at what it asks you to install: no electricity board in India has ever needed you to install a screen sharing app or an APK file to pay a bill. If any one of those five is wrong, stop there. You do not need the other four.' },
    { question: 'Can an electricity board really disconnect my power in 2 hours?', answer: 'No. Section 56 of the Electricity Act, 2003 requires not less than fifteen clear days of notice in writing before supply is cut for non payment, and state electricity regulatory commission supply codes build further procedural steps on top of that. In practice this means a genuine disconnection is preceded by a written notice you can hold, delivered well in advance, usually after several reminders. There is no provision anywhere in Indian electricity law for a same night cut announced by text message. Scammers use tonight and two hours precisely because the urgency stops you from checking, and the entire scam depends on you not having ten seconds to think. Knowing that one legal fact is enough to defeat every version of this fraud.' },
    { question: 'Why do these fake electricity SMS messages ask me to install AnyDesk or an APK file?', answer: 'Because the payment is not the point, access is. Screen sharing tools such as AnyDesk, TeamViewer and QuickSupport let the caller watch your screen while you open your banking app, which hands them your credentials and every OTP as it arrives. An APK file sent over WhatsApp goes further and installs malware that can read incoming SMS directly, so the fraudster no longer needs you present at all. The pattern is documented across Indian cases. A 66 year old retired officer in Jalandhar was told to install an app called QuickSupport and lost Rs 1.2 lakh in three transactions. In Delhi, Shahdara cyber police traced a case where a Rs 13 verification payment through a digital payment app opened the door to remote access and more than Rs 20 lakh taken in phases. The rule is absolute: no electricity board, bank or government department in India will ever ask you to install an application in order to make a payment.' },
]

const variants = [
    { name: 'The disconnect SMS', description: 'A 10 digit number sends a message threatening disconnection tonight for an unpaid bill, and demands immediate UPI payment or a call back to an officer. The urgency is the entire mechanism.' },
    { name: 'The fake electricity department call', description: 'A caller claiming to be from the electricity department, often as a lineman or junior engineer, asks you to call back on an unknown number or to install a screen sharing app so they can help process the payment.' },
    { name: 'The WhatsApp update link', description: 'A link arrives for an online bill update or a meter KYC update. It opens a cloned portal that harvests your card or net banking details, or it pushes an APK file that reads your incoming SMS.' },
]

const identifySteps = [
    { name: 'Check the sender, a real board uses a registered header and never a 10 digit mobile number', description: 'MSEDCL publishes VM-MSEDCL, VK-MSEDCL, AM-MSEDCL and JM-MSEDCL as its only legitimate headers. Since 6 May 2025 every Indian header also carries a TRAI category suffix, so a genuine service message ends in -S or -G.' },
    { name: 'Check the deadline, no real board demands payment tonight or within 2 hours', description: 'Section 56 of the Electricity Act, 2003 requires not less than fifteen clear days of written notice before supply can be cut for non payment. A same night cut announced by SMS does not exist in Indian law.' },
    { name: 'Check the contact, real boards do not route you to a personal number', description: 'A genuine board publishes one helpline, 1912 in most states, on the printed bill and on its official website. A message that names an officer and a mobile number has already failed the test.' },
    { name: 'Check the payment route, never a personal UPI ID and never a link in a message', description: 'A board collects into a corporate account through its own portal or through Bharat BillPay. Payment to an individual UPI handle or a bank account in a person name is conclusive.' },
    { name: 'Check what it asks you to install, no board needs an app to take a payment', description: 'AnyDesk, TeamViewer, QuickSupport and any APK file sent over WhatsApp are the tools of the fraud, not the payment. This request alone ends the conversation.' },
    { name: 'Open your board official app or type the website address yourself', description: 'Log in with your consumer number and read the actual bill and due date there. This takes about thirty seconds and it settles the question completely, whatever the message claims.' },
    { name: 'Paste any suspicious link into the RakshaAI website safety checker before you click it', description: 'The link is the attack surface. Checking it costs nothing, and opening it to see what it looks like is how most people are compromised.' },
]

const alreadyPaidSteps = [
    { name: 'Call 1930 within the first hour with the UPI ID, the amount and the exact time', description: 'The golden hour is when a beneficiary account can still realistically be held. The national system has frozen more than Rs 11,158 crore across 32.80 lakh complaints by acting inside that window.' },
    { name: 'Put the phone in aeroplane mode and uninstall anything the caller told you to install', description: 'A screen sharing app or an APK gives continuing access. Cut the connection before you touch your banking apps, because the attacker may still be watching the screen.' },
    { name: 'Change your net banking, UPI and email passwords from a different device', description: 'Use a phone or laptop that was never connected to the caller. Enable two factor authentication and check for any new payee or new UPI mandate you did not create.' },
    { name: 'File a complaint at cybercrime.gov.in under Financial Fraud the same day', description: 'Attach the SMS screenshot, the caller number, the payment reference and the bank statement line. The acknowledgement number is what your bank needs in order to act on a chargeback or a dispute.' },
    { name: 'Report the number to 1909, to Chakshu on Sanchar Saathi, and at RakshaAI', description: 'Forward the message to 1909, report the sender at sancharsaathi.gov.in, and log the number at rakshaai.co so the next person who checks it sees a warning.' },
]

const schemas = [
    blogPostingSchema({
        headline: 'Electricity Bill Scam India 2026: That Disconnection Today SMS Is Always Fake',
        description: 'Fake electricity disconnection SMS in India. How the scam works across three variants, the one legal fact that exposes every fake electricity bill message, the documented Indian cases, and the official board portals.',
        url: '/blog/electricity-bill-scam-india',
        image,
        datePublished: publishedAt,
        dateModified: publishedAt,
        author: personSchema({ name: 'Rabinarayan Pradhan', jobTitle: 'Cybersecurity Writer', url: '/author/rabinarayan-pradhan', image: '/authors/rabinarayan-pradhan.jpeg', sameAs: ['https://www.linkedin.com/in/rabinarayan-pradhan-14ab9422b/'] }),
        section: 'Utility Fraud',
        keywords: ['electricity bill scam India 2026', 'electricity disconnection SMS scam India', 'fake electricity bill India', 'utility bill fraud India 2026', 'fake electricity department call India', 'BESCOM scam India', 'MSEDCL scam India'],
        wordCount: 2600,
    }),
    itemListSchema({
        name: 'The 3 variants of the electricity bill scam in India',
        description: 'Three formats of the electricity bill scam in India: the disconnection SMS from a 10 digit number, the fake electricity department phone call, and the WhatsApp bill update link.',
        url: '/blog/electricity-bill-scam-india#three-variants',
        items: variants,
    }),
    itemListSchema({
        name: 'How to identify a fake electricity disconnection SMS in India',
        description: 'A seven step check for any electricity disconnection message in India, covering the sender header, the legal notice period, the contact number, the payment route, app install requests, the official portal and link checking.',
        url: '/blog/electricity-bill-scam-india#the-one-fact',
        items: identifySteps,
    }),
    itemListSchema({
        name: 'What to do if you already paid an electricity bill scammer in India',
        description: 'The five step response after paying a fake electricity bill scammer in India, from the 1930 helpline inside the golden hour through device isolation, credential changes, the cybercrime complaint and reporting the number.',
        url: '/blog/electricity-bill-scam-india#already-paid',
        items: alreadyPaidSteps,
    }),
    faqPageSchema(faqs),
    breadcrumbListSchema([
        { name: 'Home', url: '/' },
        { name: 'Blog', url: '/blog' },
        { name: 'Electricity Bill Scam India', url: '/blog/electricity-bill-scam-india' },
    ]),
]

function Source({ href, children }: { href: string; children: ReactNode }) {
    return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

function CaseCard({ label, headline, meta }: { label: string; headline: string; meta: string[] }) {
    return (
        <div className="not-prose my-7 overflow-hidden rounded-2xl border-2 border-amber-200 dark:border-amber-900">
            <div className="flex flex-col gap-1 bg-gradient-to-r from-blue-900 to-amber-700 px-5 py-4 text-white sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-200">{label}</p>
                <p className="text-base font-extrabold leading-tight sm:text-right">{headline}</p>
            </div>
            <dl className="grid grid-cols-1 gap-x-6 gap-y-2 bg-amber-50 px-5 py-4 sm:grid-cols-2 dark:bg-amber-950/20">
                {meta.map((row) => {
                    const [key, ...rest] = row.split(': ')
                    return (
                        <div key={row} className="flex gap-2 text-xs">
                            <dt className="min-w-[86px] font-bold uppercase tracking-wide text-blue-900 dark:text-amber-400">{key}</dt>
                            <dd className="text-gray-800 dark:text-gray-200">{rest.join(': ')}</dd>
                        </div>
                    )
                })}
            </dl>
        </div>
    )
}

const variantColors = [
    'from-red-600 to-red-800',
    'from-orange-600 to-orange-800',
    'from-amber-500 to-amber-700',
]

const portals = [
    ['Maharashtra', 'mahadiscom.in', 'MSEDCL, Mahavitaran'],
    ['Karnataka', 'bescom.co.in', 'BESCOM'],
    ['Delhi', 'bsesdelhi.com and ndpl.in', 'BSES and Tata Power Delhi'],
    ['Mumbai', 'tatapower.com and adanielectricity.com', 'Tata Power and Adani Electricity'],
    ['Torrent licence areas', 'torrentpower.com', 'Torrent Power'],
    ['Everywhere else', 'your board .co.in or .gov.in site', 'Or pay through Bharat BillPay in your own bank or UPI app'],
]

export default function ElectricityBillScamIndiaPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />
            <BlogLayout title={title} description="An SMS at 8:45 pm says your power goes off at 9:30 pm unless you call an officer immediately. It reaches crores of Indians every day, and Indian law makes it impossible. Here are the three variants, the documented cases, and the thirty second check." publishedAt={publishedAt} lastUpdated={publishedAt} readTime="12 min" author="Rabinarayan Pradhan" authorUrl="/author/rabinarayan-pradhan" primaryTool={{ label: 'Check an electricity bill payment link before you open it', href: '/website-safety-checker' }} tags={['Electricity Bill Scam India', 'Disconnection SMS Scam', 'Utility Fraud India', 'SMS Phishing']} slug="electricity-bill-scam-india" sidebar={<SidebarElectricityBillScam title={title} description={description} />}>
                <div className="not-prose mb-10 overflow-hidden rounded-2xl shadow-lg">
                    <Image src={image} alt="Electricity bill scam India 2026, fake disconnection SMS scam" width={1200} height={675} className="w-full object-cover" priority />
                </div>

                <p>It arrives at 8:45 in the evening. Dinner is on the table, the fan is running, the lights are on, and the phone buzzes.</p>
                <p>URGENT: Your electricity connection will be disconnected tonight at 9:30 PM due to non-payment. To avoid disconnection call our officer immediately.</p>
                <p>Forty five minutes. A number to call. And a house full of people who have no idea whether the last bill was paid or not.</p>
                <p><strong>Utility bill fraud India 2026</strong> runs on that gap between the threat and the deadline, and the <strong>electricity bill scam India 2026</strong> is its highest volume format by a wide margin. It is not clever. It does not need to be. It only needs forty five minutes in which you do not stop to check, because the moment you check, the whole thing collapses.</p>
                <p>This guide covers the three variants operating across India, the documented police cases behind each one, the single legal fact that makes every version of this message impossible, and the thirty second check that settles it. Read it once and you will never fall for it, and more usefully, you will be able to explain it to your parents in one sentence.</p>

                <div className="not-prose my-8 rounded-2xl border-2 border-amber-300 bg-amber-50 p-6 dark:border-amber-800 dark:bg-amber-950/30">
                    <p className="mb-3 text-xs font-bold uppercase tracking-widest text-blue-900 dark:text-amber-400">The 30 second version</p>
                    <ol className="list-none space-y-2.5">
                        {[
                            'No electricity board in India can disconnect you tonight, the law requires 15 clear days of written notice',
                            'A real board texts from a registered header like VM-MSEDCL, never from a 10 digit mobile number',
                            'A real board publishes one helpline, usually 1912, it never asks you to call an officer on a personal number',
                            'A real board never asks you to install AnyDesk, QuickSupport, TeamViewer or an APK file to pay',
                            'A real board never collects into a personal UPI ID, only its own portal or Bharat BillPay',
                            'Open your board official app and read your actual bill, that takes 30 seconds and ends the question',
                            'Already paid? Call 1930 in the first hour, then file at cybercrime.gov.in and forward the SMS to 1909',
                        ].map((step, i) => (
                            <li key={step} className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-900 text-[11px] font-bold text-white">{i + 1}</span>
                                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{step}</span>
                            </li>
                        ))}
                    </ol>
                </div>

                <h2 id="why-it-works">Why the Electricity Scam Works on Almost Everyone</h2>
                <p>Most scams have to find a victim who wants something. This one does not, and that is what makes it different.</p>
                <p>Every household in India has an electricity connection. Every household has, at some point, been genuinely late on a bill. So the message does not have to be convincing in the way a lottery win or a job offer has to be convincing. It only has to be plausible, and it is plausible to almost everybody, almost all the time.</p>
                <p>The second thing it exploits is that most people genuinely do not know their own billing cycle. Ask an average person what date their electricity bill is due and how much the last one was, and you will get a shrug. That uncertainty is the whole opening. The scammer does not need you to believe the bill is unpaid. He only needs you to be unsure.</p>
                <p>The third is the size of the consequence relative to the size of the ask. Losing power for a night, with a child studying for exams or an elderly parent on a nebuliser or medicine in the fridge, feels catastrophic. Paying Rs 850 to avoid it feels trivial. The mind does that arithmetic in about two seconds and reaches for the phone. And the payment is rarely where the loss ends, because the payment page is usually just the way in.</p>
                <p>The scale of the surrounding problem is not in dispute. India lost <strong>Rs 22,495 crore</strong> to cyber fraud in 2025 across 28.15 lakh reported cases, a 24 percent rise on the year before, according to Ministry of Home Affairs data. In the same year <strong>1,03,488 senior citizens</strong> and 4,63,114 women filed cyber fraud complaints worth Rs 7,769.63 crore. The disconnection SMS is one of the most reliable ways into that population, because it targets a fear that is universal, and because it arrives on the one device everybody now carries.</p>

                <h2 id="three-variants">How the Electricity Bill Scam Works, 3 Variants</h2>
                <p>The <strong>electricity disconnection SMS scam India</strong> runs in three formats. They are usually stages of the same operation rather than separate gangs, and a single victim often meets all three in the space of twenty minutes.</p>

                <div className="not-prose my-8 overflow-hidden rounded-2xl shadow-md">
                    <Image src="/blog/blog62/electricity-bill-scam-types-india.jpg" alt="3 electricity bill scam types India 2026, SMS phone call WhatsApp link" width={1000} height={563} className="mx-auto h-auto w-full" />
                </div>

                <div className="not-prose my-8 overflow-hidden rounded-2xl border-2 border-slate-200 bg-slate-900 p-5 dark:border-slate-700 sm:p-7">
                    <p className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-amber-400">Three variants, one machine</p>
                    <p className="mb-6 text-sm text-slate-300">What each stage looks like, and what it is actually trying to take</p>
                    <ol className="space-y-3">
                        {variants.map((variant, i) => (
                            <li key={variant.name} className={`rounded-xl bg-gradient-to-r ${variantColors[i]} p-4 text-white`}>
                                <p className="mb-1 flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide">
                                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/25 text-[11px]">{i + 1}</span>
                                    {variant.name}
                                </p>
                                <p className="text-xs leading-relaxed text-white/90">{variant.description}</p>
                            </li>
                        ))}
                    </ol>
                    <p className="mt-5 text-xs font-semibold text-amber-300">What all three share: urgency, an unknown contact, and payment to a personal ID.</p>
                </div>

                <h3 id="variant-1-disconnect-sms">Variant 1: The Pay Now or Disconnect Tonight SMS</h3>
                <p>This is the opening move and the one almost every Indian has now received. The wording barely changes between states. Your electricity will be disconnected tonight at 9:30 PM as your previous month bill was not updated. Contact our officer immediately on this number.</p>
                <p>Haryana Police flagged the exact phrasing in a public advisory, noting the messages tell recipients their electricity will be disconnected because the previous month bill was not updated, and push them to call a number or click a link that installs malware to steal banking details. The same template has been in continuous circulation since, which tells you how well it converts.</p>
                <p>The construction is worth reading closely because the two most useful tells are visible without leaving the message. The sender is a 10 digit mobile number, which no electricity board in India uses for consumer messaging. And the deadline is measured in hours, which Indian electricity law does not permit under any circumstances. Both are visible before you call anybody.</p>
                <p>The word updated is doing quiet work too. It is vague enough to survive the case where you have actually paid, because a person who paid last week can still believe that something failed to update on the system. It is a small piece of social engineering that widens the target from people with dues to everybody. Our guide to the wider <Link href="/blog/sms-scam-india">SMS scam landscape in India</Link> covers the same template applied to parcels, banks and KYC.</p>

                <h3 id="variant-2-fake-officer-call">Variant 2: The Fake Electricity Department Phone Call</h3>
                <p>You call the number, and this is where the actual theft is set up. The <strong>fake electricity department call India</strong> is the most practised part of the operation, and the people running it are good at it.</p>
                <p>The person who answers identifies as a lineman, a junior engineer or a billing officer. They are calm and slightly bored, which is exactly how a real government official sounds. They confirm dues that sound about right for your area. Then they offer to help, and the help is the trap. Either a small verification payment to confirm the account, or an app to install so they can process the payment for you.</p>
                <p>The verification payment sounds harmless because it is designed to. Delhi Shahdara district cyber police documented a case that opened with a request for a nominal verification payment of just <strong>Rs 13</strong> through a digital payment app. That single transaction was the door. Fraudsters then obtained remote access to the victim phone and moved <strong>Rs 20,26,035</strong> out in phases. Dhananjay Gond, 30, from Ghazipur in Uttar Pradesh was arrested, following earlier arrests of two others, and the investigation found the gang misusing Common Service Centre login credentials to route stolen money through channels that looked legitimate.</p>
                <p>The app request is the other route, and it is the older one. AnyDesk, TeamViewer and QuickSupport are the names that recur. Once the caller can see your screen, they do not need your password, because you will type it for them and read out the OTP yourself. Anything you can see, they can see.</p>
                <p>The defence is a single rule with no exceptions: hang up, and call the number on your printed bill or on the official website you typed yourself. Not the number in the message, and not the number the caller gives you for the supervisor. If you want to check a caller before you engage at all, run it through the <Link href="/phone-number-checker">phone number checker</Link>, and our guide on <Link href="/blog/how-to-check-phone-number-scam-india">how to check a scam phone number</Link> covers the full pattern.</p>

                <h3 id="variant-3-whatsapp-link">Variant 3: The WhatsApp Electricity Update Link</h3>
                <p>The third variant skips the phone call. A link arrives on WhatsApp for an online bill update or a meter KYC update, and it goes to one of two places.</p>
                <p>The first is a cloned payment portal. It carries the board logo, the right colours and a form asking for your consumer number, phone number and card details. This is ordinary credential harvesting dressed as a utility page, and it works because nobody scrutinises a domain name when they believe they have twenty minutes of power left. Our guide on <Link href="/blog/fake-government-website-india">how fake government websites are built in India</Link> covers what these clones get wrong and how to spot it.</p>
                <p>The second is worse. The link pushes an APK file, an Android installer sent outside the Play Store, described as the official bill payment app. Installing it grants permissions to read incoming SMS, which means every OTP your bank sends is delivered straight to the fraudster. At that point they no longer need you on the phone at all. Delhi Police documented this variant in a case where fraudsters posing as gas company officials persuaded a victim to install a malicious APK, enabling unauthorised transactions of over <strong>Rs 2.24 lakh</strong> from his credit card. The same playbook is run under an electricity board name.</p>
                <p>One rule handles both. Never open a payment link that arrived in a message, and never install an Android app from outside the Play Store, whoever appears to have sent it. If you want to know what a link is before you touch it, paste it into the <Link href="/website-safety-checker">website safety checker</Link>.</p>

                <h2 id="the-one-fact">The One Fact That Exposes Every Electricity Scam</h2>
                <p>Everything above collapses into one sentence, and it is worth memorising because it works on every variant, in every state, forever.</p>
                <p><strong>No electricity board in India can disconnect your supply tonight.</strong></p>
                <p>This is not a policy or a courtesy. It is Section 56 of the Electricity Act, 2003, which states that where a person neglects to pay any charge for electricity, the licensee may cut off supply only after giving not less than fifteen clear days notice in writing. The same section requires supply to be restored once the charge and the reconnection expenses are paid, gives you the right to pay under protest while a billing dispute is pending, and sets a two year limitation on recovering dues from the date they first became due. State electricity regulatory commission supply codes add further procedural steps on top of that floor.</p>
                <p>Fifteen clear days, in writing. There is no provision anywhere in Indian electricity law for a same night cut announced by text message, which means a message threatening one is not a warning about your bill. It is the confession that it is fake.</p>

                <div className="not-prose my-8 overflow-hidden rounded-2xl shadow-md">
                    <Image src="/blog/blog62/electricity-bill-scam-one-rule-india.jpg" alt="The one rule about electricity bill scam India, real boards never demand WhatsApp UPI" width={1000} height={563} className="mx-auto h-auto w-full" />
                </div>

                <div className="not-prose my-8 rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 to-blue-50 p-6 dark:border-amber-800 dark:from-amber-950/30 dark:to-blue-950/40">
                    <p className="mb-4 text-sm font-extrabold text-gray-900 dark:text-white">How to identify a fake electricity disconnection SMS in India:</p>
                    <ol className="list-none space-y-3">
                        {identifySteps.map((step, i) => (
                            <li key={step.name} className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-900 to-amber-600 text-[11px] font-bold text-white">{i + 1}</span>
                                <div>
                                    <p className="text-sm font-bold text-gray-900 dark:text-gray-100">{step.name}</p>
                                    <p className="mt-0.5 text-xs leading-relaxed text-gray-600 dark:text-gray-300">{step.description}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                    <p className="mt-5 border-t border-amber-200 pt-4 text-xs font-semibold text-gray-700 dark:border-amber-800 dark:text-gray-300">If anyone demands electricity payment through WhatsApp UPI or an unknown link, it is always a scam. There is no exception to this and there never has been.</p>
                </div>

                <p>The sender check deserves one more line because the rules changed recently and most people missed it. Every commercial SMS in India travels through a registered header on the DLT system, and since 6 May 2025 TRAI has required each header to carry a category suffix, so a genuine message reads as a header ending in -T for transactional, -S for service, -P for promotional or -G for government. A message from a 10 digit personal number has not passed through that system at all. MSEDCL made the same point in plain language when it warned consumers on <strong>14 April 2026</strong>, publishing VM-MSEDCL, VK-MSEDCL, AM-MSEDCL and JM-MSEDCL as its only legitimate headers and stating that it does not send bill related messages from personal mobile numbers, does not ask consumers to contact officials on personal numbers, and does not ask anyone to download third party applications for bill payments.</p>

                <h2 id="documented-cases">Documented Indian Cases</h2>
                <p>Three cases show the range of this fraud, from the household loss to the laundering infrastructure behind it.</p>

                <CaseCard
                    label="Documented case, Delhi"
                    headline="A Rs 13 verification payment became a Rs 20.26 lakh loss"
                    meta={[
                        'Investigating unit: Shahdara district cyber police, Delhi',
                        'Victim location: Mansarovar Park, Shahdara',
                        'Pretext: electricity meter update, callers posing as department officials',
                        'Opening move: a nominal verification payment of Rs 13 through a digital payment app',
                        'Method: remote access to the victim phone obtained after that transaction',
                        'Total loss: Rs 20,26,035, withdrawn in phases',
                        'Arrest: Dhananjay Gond, 30, of village Churamanpur, Ghazipur, Uttar Pradesh',
                        'Earlier arrests: Shivkumar and Anshu Kumar, in judicial custody',
                        'Infrastructure: Common Service Centre login credentials supplied to fraud groups to route stolen money',
                    ]}
                />

                <CaseCard
                    label="Documented case, 7 August 2026"
                    headline="Cyber fraud proceeds laundered through other people electricity bills"
                    meta={[
                        'Investigating unit: East Delhi police',
                        'Arrests: Phool Singh, 30, and Sushil Kumar, 40',
                        'Victim loss in the linked case: Rs 2.24 lakh',
                        'Traced to electricity bill payments: Rs 1.82 lakh',
                        'Method: paying the genuine electricity bills of real consumers using fraud proceeds',
                        'Cash out: collecting the bill amount back in cash from those consumers',
                        'Commission retained: 5 to 10 percent before routing the rest onward',
                        'Original fraud: a malicious APK installed by a victim after a fake gas company official call',
                        'Suspected links: cyber fraud cases in Mumbai and Karnataka, two phones seized',
                    ]}
                />

                <CaseCard
                    label="Documented case, Jalandhar"
                    headline="A 66 year old retired officer lost Rs 1.2 lakh in three transactions"
                    meta={[
                        'Victim: J R Jassal, 66, a retired officer in Jalandhar',
                        'Message: a WhatsApp notification saying his connection would be cut at 9:30 pm for an unpaid bill',
                        'Contact given: a 10 digit mobile number in the message',
                        'App installed: QuickSupport, presented as the power corporation application',
                        'Loss: Rs 1.2 lakh, taken as Rs 3,230, then Rs 49,000, then Rs 50,000',
                        'Police action: complaint filed with city police, referred to the cyber cell',
                        'Utility position: Punjab State Power Corporation confirmed it never sends such SMS or WhatsApp messages about pending bills',
                    ]}
                />

                <p>The second case is the one worth pausing on, because it shows what happens after the money leaves. The pair were not the people sending the messages. They were the cash out layer, paying the real electricity bills of ordinary consumers with stolen money, collecting the cash equivalent back from those consumers, and keeping 5 to 10 percent. Every one of those consumers got a discounted bill and a receipt that looked entirely normal, and most probably had no idea what had happened. That is how this money becomes clean, and it is why speed matters so much when you report. Our guide to <Link href="/blog/mule-account-scam-india">mule accounts and how stolen money is moved in India</Link> covers the wider machinery.</p>

                <h2 id="check-your-real-bill">How to Check Your Real Electricity Bill and Due Date</h2>
                <p>This is the part that takes thirty seconds and settles everything, and the whole discipline is contained in one word: yourself.</p>
                <ol>
                    <li><strong>Open your board official app, or type the website address yourself.</strong> Not a link from the message, not a link from a search advertisement, and not a link a caller reads out to you. Type it, or open the app already on your phone.</li>
                    <li><strong>Log in with your consumer number and read the actual bill.</strong> Your consumer number is printed on every past bill. The portal shows the current amount, the due date and the payment history. If there are no dues, you already have your answer.</li>
                    <li><strong>If you want confirmation by voice, call the published helpline.</strong> That is 1912 in most Indian states, or the number printed on your bill. MSEDCL also publishes 1800-212-3435 and 1800-233-3435. Never the number in the message.</li>
                    <li><strong>Pay only through the official portal or Bharat BillPay.</strong> BBPS, reached through your own bank app or a mainstream UPI app, verifies the biller inside the network, which is why it is a safe route even when you are in a hurry.</li>
                    <li><strong>If a link is involved at any point, check it first.</strong> Paste it into the <Link href="/website-safety-checker">RakshaAI website safety checker</Link>. Opening it to see what it looks like is how most people are compromised.</li>
                </ol>
                <p>Do this once, today, while nothing is urgent. Find your consumer number, log into the portal, note the billing date. The whole reason this scam works is the ten seconds of uncertainty when the message arrives. Removing that uncertainty in advance is the actual defence.</p>

                <h2 id="official-portals">Official Electricity Board Portals, Bookmark These</h2>
                <p>Bookmark yours now, and put the same bookmark on your parents phone while you are at it.</p>

                <div className="not-prose my-8 overflow-hidden rounded-2xl shadow-md">
                    <Image src="/blog/blog62/official-electricity-board-portals-india.jpg" alt="Official electricity board portals India, BESCOM MSEDCL TATA BSES official websites" width={1000} height={563} className="mx-auto h-auto w-full" />
                </div>

                <div className="not-prose my-8 overflow-hidden rounded-2xl border-2 border-blue-200 dark:border-blue-900">
                    <div className="bg-gradient-to-r from-blue-900 to-blue-700 px-5 py-3 text-white">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">Pay your real electricity bill</p>
                        <p className="text-sm font-extrabold">Official portals only, typed by you, never reached through a message</p>
                    </div>
                    <ul className="divide-y divide-blue-100 bg-white dark:divide-blue-900 dark:bg-gray-800">
                        {portals.map(([region, domain, board]) => (
                            <li key={region} className="flex flex-col gap-0.5 px-5 py-3 sm:flex-row sm:items-baseline sm:gap-4">
                                <span className="min-w-[150px] text-xs font-bold uppercase tracking-wide text-blue-900 dark:text-amber-400">{region}</span>
                                <span className="text-sm font-extrabold text-gray-900 dark:text-white">{domain}</span>
                                <span className="text-[11px] text-gray-600 dark:text-gray-300">{board}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="bg-red-50 px-5 py-3 text-xs font-bold text-red-800 dark:bg-red-950/40 dark:text-red-300">Never pay through a link sent in an SMS or on WhatsApp. Always open the official portal yourself.</p>
                </div>

                <p>A note on search results, because this is the other way people land on a fake page. Searching for your electricity board and clicking the first result is not safe, because paid advertisements and search engine optimised clones both sit above the real site regularly. A Muzaffarpur case ran exactly this way: the victim found what looked like a helpline number online, called it, was talked into installing remote access software, and lost money from his bank account. Bookmark the real address once, and stop searching for it.</p>

                <h2 id="already-paid">What To Do If You Already Paid the Scammer</h2>
                <p>Speed is the only variable you control now, so work down this list in order and do not stop to feel foolish about it. This happens to careful people every day.</p>
                <ol>
                    {alreadyPaidSteps.map((step) => (
                        <li key={step.name}><strong>{step.name}.</strong> {step.description}</li>
                    ))}
                </ol>
                <p>The first hour genuinely matters. The national Citizen Financial Cyber Fraud Reporting and Management System, which sits behind the 1930 helpline, had saved more than <strong>Rs 11,158 crore</strong> across 32.80 lakh complaints as of 30 June 2026, and almost all of that comes from freezing a beneficiary account before the money is moved on. The Delhi laundering case above shows what you are racing: within hours, that money is paying somebody else electricity bill and coming back as cash.</p>
                <p>Reporting the number matters too, even when your own money is gone. The Department of Telecommunications told the Rajya Sabha on <strong>5 February 2026</strong> that the Chakshu facility on Sanchar Saathi received <strong>5.19 lakh</strong> fraud reports in 2025, with impersonation of government agencies among the top categories, and that citizen reports had contributed to <strong>39.43 lakh</strong> mobile connections being disconnected, 2.27 lakh handsets blacklisted and 1.31 lakh SMS templates blocked. Forwarding the message to 1909 and reporting the sender at sancharsaathi.gov.in takes under a minute and it is what removes the number from circulation.</p>
                <p>For the full sequence, including what to say to your bank and how to preserve evidence properly, our guide on <Link href="/blog/got-scammed-online-india-what-to-do">what to do in the first 30 minutes after an online scam</Link> covers it step by step, and <Link href="/blog/cyber-law-india-victim-rights">your rights as a cyber fraud victim under Indian law</Link> covers what you can compel a bank to do.</p>

                <div className="not-prose my-10 rounded-2xl bg-gradient-to-br from-blue-950 via-blue-900 to-amber-900 p-6 text-white sm:p-8">
                    <h2 id="instagram-reel-script" className="text-2xl font-extrabold">30 Second Instagram Reel Script</h2>
                    <p className="mt-2 text-sm text-amber-100">Format: open on the message and the countdown, kill it with the law, run the three variants fast, land on the thirty second check. Shoot vertical 9:16, burn in Hindi and English captions for sound off viewers.</p>
                    <div className="mt-6 space-y-4 text-sm leading-6">
                        <div><strong className="text-amber-300">0 to 5 seconds, hook:</strong> Close up of a phone at a dinner table, the SMS on screen, a clock in the corner reading 8:45. Voice: &quot;Raat ke pauney nau baje message aata hai. Saadhe nau baje light kat jayegi. Aur ghar mein koi nahi jaanta ki bill bhara tha ya nahi.&quot;</div>
                        <div><strong className="text-amber-300">5 to 12 seconds, the kill shot:</strong> The message freezes, a red stamp reads FAKE, and text appears: Electricity Act 2003, Section 56, 15 clear days written notice. Voice: &quot;India mein koi bhi bijli board aaj raat aapki light nahi kaat sakta. Kanoon pandrah din ka likhit notice maangta hai. Pandrah din, message nahi.&quot;</div>
                        <div><strong className="text-amber-300">12 to 20 seconds, the three variants:</strong> Three quick tiles, disconnect SMS, officer call, WhatsApp link. Voice: &quot;Teen tarike chalte hain. Das ank ke number se disconnect wala SMS. Officer banke phone, jo AnyDesk ya koi app install karwata hai. Aur WhatsApp par bill update ka link, jo card details ya APK maangta hai.&quot;</div>
                        <div><strong className="text-amber-300">20 to 26 seconds, the check:</strong> Screen recording of an official DISCOM app opening, consumer number typed, the real bill and due date appearing. Voice: &quot;Tees second ka check. Apne board ki official app kholo, ya website khud type karo. Consumer number daalo, asli bill khud dekho. Message wale number par kabhi call mat karo.&quot;</div>
                        <div><strong className="text-amber-300">26 to 30 seconds, CTA:</strong> RakshaAI link checker flagging a fake bill payment URL, then the logo. Voice: &quot;Link aaya hai? rakshaai.co par check karo. SMS ko 1909 par forward karo. Aur agar paisa chala gaya, pehle ek ghante mein 1930 par call karo.&quot;</div>
                    </div>
                    <p className="mt-5 text-xs text-amber-200"><strong>On-screen caption:</strong> No electricity board in India can cut your power tonight. Section 56 of the Electricity Act, 2003 requires 15 clear days of written notice. Real boards text from headers like VM-MSEDCL, never from a 10 digit number, and never ask you to install an app or pay a personal UPI ID. Check your real bill in your board official app. Report the SMS to 1909, the number at sancharsaathi.gov.in, and the link at rakshaai.co. Already paid? Call 1930 in the first hour.</p>
                </div>

                <h2 id="frequently-asked-questions">Frequently Asked Questions</h2>
                {faqs.map((faq) => <div key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}

                <h2 id="sources-and-credits">Sources and Credits</h2>
                <ul>
                    <li><Source href="https://indiankanoon.org/doc/160264910/">Section 56 of the Electricity Act, 2003, on Indian Kanoon</Source> and <Source href="https://www.advocatekhoj.com/library/bareacts/electricity/56.php">the bare text of Section 56, Disconnection of supply in default of payment</Source>: the requirement of not less than fifteen clear days notice in writing before supply may be cut off for non payment, the restoration of supply once charges and reconnection expenses are paid, the right to pay under protest during a billing dispute, and the two year limitation on recovery of dues.</li>
                    <li><Source href="https://theprint.in/india/cybercrime-saw-24-spike-in-2025-indians-lost-rs-22495-crore-mainly-in-investment-scams/2859930/">ThePrint, Cybercrime Saw 24 Percent Spike in 2025, Indians Lost Rs 22,495 Crore</Source>, reporting Ministry of Home Affairs data: the Rs 22,495 crore lost to cyber fraud in 2025, the 28.15 lakh cases recorded against 22.68 lakh in 2024, the 24 percent rise, and the Rs 8,031.56 crore of fraudulent transactions blocked by the Indian Cyber Crime Coordination Centre.</li>
                    <li><Source href="https://thenewsmill.com/2026/08/over-1-lakh-senior-citizens-and-4-63-lakh-women-report-rs-7769-crore-cyber-fraud-in-2025/">The News Mill, Over 1 Lakh Senior Citizens and 4.63 Lakh Women Report Rs 7,769 Crore Cyber Fraud in 2025</Source>: the 1,03,488 senior citizens and 4,63,114 women who filed cyber fraud complaints in 2025, and the split of Rs 4,005.12 crore and Rs 3,764.51 crore in reported losses.</li>
                    <li><Source href="https://www.freepressjournal.in/pune/chhatrapati-sambhajinagar-msedcl-warns-of-spike-in-fake-power-disconnection-messages">The Free Press Journal, MSEDCL Warns of Spike in Fake Power Disconnection Messages, 14 April 2026</Source> and <Source href="https://www.lokmattimes.com/maharashtra/electricity-bill-fraud-msedcl-warns-consumers-against-fake-messages-a510/">Lokmat Times, Electricity Bill Fraud: MSEDCL Warns Consumers Against Fake Messages</Source>: the MSEDCL statement that it does not send bill related messages from personal mobile numbers, the legitimate sender headers VM-MSEDCL, VK-MSEDCL, AM-MSEDCL and JM-MSEDCL, the official helplines 1912, 1800-212-3435 and 1800-233-3435, and the confirmation that genuine messages never ask consumers to contact officials on personal numbers or to download third party applications for bill payments.</li>
                    <li><Source href="https://the420.in/electricity-meter-update-scam-20-lakh-cyber-fraud-busted-accused-arrested-ghazipur/">The420.in, From Rs 13 to Rs 20 Lakh: Electricity Update Scam Leads to Arrest</Source>: the Shahdara district cyber police case in Delhi, the Rs 13 verification payment that opened the fraud, the total loss of Rs 20,26,035, the arrest of Dhananjay Gond of Churamanpur village in Ghazipur, the earlier arrests of Shivkumar and Anshu Kumar, and the misuse of Common Service Centre login credentials to route stolen money.</li>
                    <li><Source href="https://dailypioneer.com/news/delhi-arrests-cyber-fraud-electricity-bill-payments">The Pioneer, Delhi: Two Held for Routing Cyber Fraud Money Through Electricity Bill Payments, 7 August 2026</Source>: the East Delhi arrests of Phool Singh, 30, and Sushil Kumar, 40, the Rs 2.24 lakh victim loss with Rs 1.82 lakh traced to electricity bill payments, the method of paying genuine consumer bills with fraud proceeds and collecting cash back at a 5 to 10 percent commission, the malicious APK installed after a fake gas company official call, and the suspected links to cases in Mumbai and Karnataka.</li>
                    <li><Source href="https://www.tribuneindia.com/news/jalandhar/sr-citizen-loses-rs-1-2l-in-electricity-bill-scam-427428">The Tribune, Senior Citizen Loses Rs 1.2 Lakh in Electricity Bill Scam</Source>: the 66 year old retired officer in Jalandhar, the WhatsApp message threatening disconnection at 9:30 pm, the QuickSupport application he was told to install, the loss of Rs 1.2 lakh across transactions of Rs 3,230, Rs 49,000 and Rs 50,000, and the confirmation from Punjab State Power Corporation that it never sends such messages about pending bills.</li>
                    <li><Source href="https://www.tribuneindia.com/news/haryana/fake-bill-messages-being-sent-cops-395300">The Tribune, Fake Bill Messages Being Sent, Say Cops</Source>: the Haryana Police advisory on the template message stating that electricity will be disconnected because the previous month bill was not updated, and the warning that the links in these messages install malware to steal personal and banking details.</li>
                    <li><Source href="https://the420.in/muzaffarpur-cyber-fraud-electricity-bill-scam/">The420.in, Electricity Bill Scam Shocks Muzaffarpur</Source>: the case of a resident who found a fake helpline number online, was guided into installing remote access software, and lost money through unauthorised bank transactions traced to multiple accounts across states.</li>
                    <li><Source href="https://www.moneylife.in/article/fraud-alert-beware-of-electricity-bill-scam-rs1464-lakh-withdrawn-using-aadhaar-fingerprints/67517.html">Moneylife, Fraud Alert: Beware of Electricity Bill Scam</Source>: the original template of the disconnection message threatening a cut at 9:30 pm from an ordinary mobile number rather than an official header, and the AnyDesk screen sharing method used to capture banking credentials while the victim attempts to pay.</li>
                    <li><Source href="https://www.tribuneindia.com/news/business/chakshu-facility-of-sanchar-saathi-enables-citizens-to-report-suspected-fraud-communications-govt/">The Tribune, Chakshu Facility of Sanchar Saathi Enables Citizens to Report Suspected Fraud Communications</Source>: the written reply of Pemmasani Chandra Sekhar, Minister of State for Communications, in the Rajya Sabha on 5 February 2026, covering the 5.19 lakh Chakshu reports received in 2025, the top categories including impersonation of government agencies, the 39.43 lakh mobile connections disconnected, 2.27 lakh handsets blacklisted and 1.31 lakh SMS templates blocked, and the 7.7 lakh suspected fraud communications reported since launch.</li>
                    <li><Source href="https://www.trai.gov.in/sites/default/files/2025-02/Regulation_12022025.pdf">TRAI, Telecom Commercial Communications Customer Preference Regulations amendment, 12 February 2025</Source> and <Source href="https://www.messagecentral.com/sms-guideline/india">India SMS regulations, DLT registration and TRAI compliance guide</Source>: the registered header framework, the category suffixes -T, -S, -P and -G that became mandatory from 6 May 2025, the requirement that URLs and APK links inside templates be pre whitelisted on the DLT portal, and the extension of the spam complaint window from three days to seven days.</li>
                    <li><Source href="https://sancharsaathi.gov.in/sfc/">Chakshu, Sanchar Saathi, Department of Telecommunications</Source>: the official route for reporting a suspected fraud call, SMS or WhatsApp message in India.</li>
                    <li><Source href="https://cybercrime.gov.in">National Cybercrime Reporting Portal</Source>: the official complaint route for online financial fraud in India, and the national cybercrime helpline, 1930.</li>
                    <li><Source href="https://trai.gov.in">Telecom Regulatory Authority of India</Source>: the spam reporting framework behind the 1909 short code for forwarding unsolicited and fraudulent commercial messages.</li>
                    <li><Source href="https://www.mahadiscom.in/en/home/">MSEDCL, Mahavitaran</Source>, <Source href="https://bescom.karnataka.gov.in/">BESCOM</Source>, <Source href="https://www.bsesdelhi.com/">BSES Delhi</Source>, <Source href="https://www.tatapower.com/">Tata Power</Source>, <Source href="https://www.adanielectricity.com/">Adani Electricity</Source> and <Source href="https://www.torrentpower.com/">Torrent Power</Source>: the official consumer portals and published helplines for the boards named in this article.</li>
                </ul>
            </BlogLayout>
        </>
    )
}
