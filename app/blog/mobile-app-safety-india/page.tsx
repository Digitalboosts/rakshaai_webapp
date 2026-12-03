import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import BlogLayout from '@/components/BlogLayout'
import SidebarMobileAppSafety from '@/components/blog/SidebarMobileAppSafety'
import { blogPostingSchema, breadcrumbListSchema, faqPageSchema, itemListSchema, jsonLd, personSchema } from '@/lib/seo/schema'

const title = 'Mobile App Safety India: How to Know Which Apps Are Safe to Install in 2026'
const description = 'Fake bank apps, fake loan apps, fake government apps, spyware disguised as utilities: not every app on the Play Store is safe. Here is how to check any app before you install it in 2026.'
const url = 'https://rakshaai.co/blog/mobile-app-safety-india'
const image = '/blog/blog53/mobile-app-safety-india-hero.jpg'
const publishedAt = '2026-08-20T00:00:00.000Z'

export const metadata: Metadata = {
    title: { absolute: 'Mobile App Safety India: How to Know Which Apps Are Safe | RakshaAI' },
    description,
    keywords: ['mobile app safety India 2026', 'fake app India 2026', 'how to check app is safe India', 'dangerous app permissions India', 'spyware app India', 'APK file safe India', 'Play Store fake app India', 'app privacy India 2026'],
    authors: [
        { name: 'Rabinarayan Pradhan', url: 'https://rakshaai.co/author/rabinarayan-pradhan' },
        { name: 'RakshaAI Threat Intelligence Team', url: 'https://rakshaai.co' },
    ],
    alternates: { canonical: url },
    robots: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
    openGraph: {
        title: 'Mobile App Safety India: Every Fake App Type, and How to Check Before You Install',
        description: 'Fake banking apps, fake govt apps, loan app spyware, APK files on WhatsApp. Not every app is safe even on the Play Store. How to check any app in 60 seconds before installing.',
        url,
        type: 'article',
        siteName: 'RakshaAI',
        locale: 'en_IN',
        publishedTime: publishedAt,
        modifiedTime: publishedAt,
        authors: ['RakshaAI Threat Intelligence Team', 'Rabinarayan Pradhan'],
        tags: ['Mobile App Safety India', 'Fake App India', 'Dangerous App Permissions', 'APK Scam India', 'August 2026'],
        images: [{ url: image, width: 1200, height: 675, alt: 'Mobile app safety India 2026, fake apps dangerous permissions spyware' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Not Every Play Store App Is Safe. Here Is How to Check Any App Before Installing.',
        description: 'Fake bank apps, fake govt apps, spyware, APK files sent on WhatsApp. The 7 point app safety check. Share with every Indian smartphone user you know.',
        images: [image],
    },
}

const faqs = [
    { question: 'Is every app on the Google Play Store safe in India?', answer: 'No. Google has real safeguards, and its own 2025 safety report says it blocked more than 1.75 million policy violating apps and banned over 80,000 bad developer accounts in a single year. But fake and malicious apps sometimes pass initial screening before being reported and removed. In May 2026, ESET researchers exposed 28 fraudulent apps that had already collected more than 7.3 million downloads on Google Play, mostly from users in India and the Asia Pacific region, and one of them impersonated an Indian gov.in service. Always verify the developer name, review count, and download count, and check the app on the company official website before installing.' },
    { question: 'Is it safe to install APK files in India?', answer: 'No. APK files installed from outside the Play Store bypass Google safety checks and can contain malware, spyware, or fake versions of legitimate apps. Surat police arrested an 18 year old in July 2026 who had built 121 fake APKs impersonating banking, payment, and government apps, and those APKs were linked to roughly Rs 64.38 crore of fraud across more than 21,000 infected phones. The most dangerous APKs in India are update APKs for WhatsApp or banking apps, PM KISAN registration APKs, KYC apps, electricity bill apps, and wedding invitation cards sent over WhatsApp. Never install them.' },
    { question: 'What phone permissions are dangerous for any app in India?', answer: 'No app needs these unless it is specifically justified: SMS access, which lets it read your OTPs, full contacts access, which can be harvested for blackmail, call log access, accessibility services, which can control your device screen, and device administrator rights, which make an app nearly impossible to remove. Loan apps, utility apps, games, and KYC apps should never need any of these. Google flagged this exact permission group when it launched its enhanced fraud protection pilot in India, blocking sideloaded apps that request SMS reading, notification listening, and accessibility access. If an app requests them, deny and reconsider installing it.' },
    { question: 'How do I remove a dangerous app from my phone in India?', answer: 'Go to Settings, then Apps, find the app, and tap Uninstall. If it has device administrator rights, which scam apps often request, first go to Settings, then Security, then Device Administrators, and uncheck it, then uninstall. After removing a suspicious app, change all important passwords from a different device, check your bank statements and UPI mandates, and file a report at cybercrime.gov.in if any money moved.' },
    { question: 'How do I audit which apps have dangerous permissions on my phone?', answer: 'Go to Settings, then Privacy, then Permission Manager. Review which apps have access to Contacts, SMS, Microphone, Camera, and Location. For any app that should not need these, revoke the permission or uninstall the app entirely. Do this every few months, and always after anyone else has handled your phone.' },
    { question: 'How do I report a fake app in India?', answer: 'Report the listing inside the Play Store using the Flag as inappropriate option on the app page, report the number or message that sent you the app on the Chakshu facility at sancharsaathi.gov.in, and file a complaint at cybercrime.gov.in or call 1930 if money was lost. If the app impersonates a bank or a government department, also inform that organisation directly through the contact details on its official website.' },
]

const checkSteps = [
    { name: 'Install only from the official store', description: 'Install from the official Google Play Store or Apple App Store only, never from a link sent in a message.' },
    { name: 'Check the developer name', description: 'Check the developer name, it should match the company exactly, not a close variation with an extra word, a period, or a different spelling.' },
    { name: 'Check downloads and review count', description: 'Check the number of downloads and the review count, legitimate apps from major Indian banks and companies have hundreds of thousands or millions.' },
    { name: 'Read the recent 1 star reviews', description: 'Read the most recent 1 star reviews, they reveal current problems such as fraud, blocked withdrawals, or data theft.' },
    { name: 'Check the permissions requested', description: 'Check what permissions the app requests, contacts, SMS, and call logs are red flags for any non banking app.' },
    { name: 'Search the app name plus scam', description: 'Search the app name followed by scam India or fake on Google before installing.' },
    { name: 'Verify on the official website', description: 'For any banking or government app, verify the exact app name and developer on the bank or department official website before installing.' },
]

const schemas = [
    blogPostingSchema({
        headline: title,
        description,
        url: '/blog/mobile-app-safety-india',
        image,
        datePublished: publishedAt,
        dateModified: publishedAt,
        author: personSchema({ name: 'Rabinarayan Pradhan', jobTitle: 'Cybersecurity Writer', url: '/author/rabinarayan-pradhan', image: '/authors/rabinarayan-pradhan.jpeg', sameAs: ['https://www.linkedin.com/in/rabinarayan-pradhan-14ab9422b/'] }),
        section: 'Digital Safety',
        keywords: ['mobile app safety India 2026', 'fake app India 2026', 'dangerous app permissions India', 'APK file safe India', 'spyware app India'],
        wordCount: 2300,
    }),
    itemListSchema({
        name: 'How to check if an app is safe to install in India',
        description: 'A 7 point check to run on any Android or iPhone app before you install it, covering the store source, developer name, download count, reviews, permissions, and official verification.',
        url: '/blog/mobile-app-safety-india#how-to-check-app-is-safe',
        items: checkSteps,
    }),
    faqPageSchema(faqs),
    breadcrumbListSchema([
        { name: 'Home', url: '/' },
        { name: 'Blog', url: '/blog' },
        { name: 'Mobile App Safety India', url: '/blog/mobile-app-safety-india' },
    ]),
]

function Source({ href, children }: { href: string; children: ReactNode }) {
    return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

export default function MobileAppSafetyIndiaPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />
            <BlogLayout title={title} description={description} publishedAt={publishedAt} lastUpdated={publishedAt} readTime="10 min" author="Rabinarayan Pradhan" authorUrl="/author/rabinarayan-pradhan" primaryTool={{ label: 'Check an app download link before you install', href: '/website-safety-checker' }} tags={['Mobile App Safety India', 'Fake App India', 'Dangerous App Permissions', 'APK Scam India', 'August 2026']} slug="mobile-app-safety-india" sidebar={<SidebarMobileAppSafety title={title} description={description} />}>
                <div className="not-prose mb-10 overflow-hidden rounded-2xl shadow-lg">
                    <Image src={image} alt="Mobile app safety India 2026, fake apps dangerous permissions spyware" width={1200} height={675} className="w-full object-cover" priority />
                </div>

                <p>Two phones sit side by side. Both show a blue bank icon, both say YONO, both look like the app your branch manager told you to download. On one, the developer is <strong>State Bank of India</strong> and there are 250,000 plus reviews. On the other, the developer is <strong>SBI Mobile Banking Ltd.</strong> and there are 12 reviews. That single period, and that review count, is the entire difference between banking safely and handing a stranger your OTPs. <strong>Mobile app safety India 2026</strong> comes down to noticing details that take sixty seconds to check and cost lakhs to miss.</p>
                <p>India has over 600 million smartphone users, and for most of them the phone is the bank, the ration card, the medical record, and the wallet all at once. That concentration is exactly why fake apps are now one of the most productive fraud channels in the country. In July 2026, Surat police arrested an 18 year old Class 11 dropout who had built 121 fake Android apps impersonating banking, payment, and government services, rented them out to cybercrime syndicates for Rs 10,000 to Rs 15,000 a month, and enabled roughly Rs 64.38 crore of fraud across more than 21,672 infected phones.</p>
                <p>This guide covers the five dangerous app categories currently active against Indian users, the exact 7 point check to run before every install, the permissions no normal app should ever ask for, and a five minute audit of the apps already sitting on your phone.</p>

                <div className="not-prose my-8 rounded-2xl border-2 border-red-200 bg-red-50 p-6 dark:border-red-800 dark:bg-red-950/40">
                    <p className="mb-3 text-xs font-bold uppercase tracking-widest text-red-600 dark:text-red-400">If you just installed an app you are now unsure about</p>
                    <ol className="list-none space-y-2.5">
                        {[
                            'Turn on airplane mode immediately so the app cannot send data or read a fresh OTP',
                            'Uninstall it: Settings, Apps, select the app, Uninstall',
                            'If Uninstall is greyed out, go to Settings, Security, Device Administrators and uncheck it first',
                            'Change your banking, email, and UPI passwords from a different device, not this phone',
                            'Check your bank statement and your UPI autopay mandates for anything you did not authorise',
                            'If any money moved, call 1930 and file at cybercrime.gov.in the same day',
                        ].map((step, i) => (
                            <li key={step} className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-red-600 text-[11px] font-bold text-white">{i + 1}</span>
                                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{step}</span>
                            </li>
                        ))}
                    </ol>
                </div>

                <h2 id="why-app-safety-matters">Why App Safety Matters More Than Ever in India</h2>
                <p>The scale of app based fraud in India is no longer anecdotal. Financial fraud complaints on the National Cybercrime Reporting Portal rose from 2.62 lakh in 2021 to 24.02 lakh in 2025, and by 30 June 2026 the Citizen Financial Cyber Fraud Reporting and Management System had saved more than Rs 11,158 crore across 32.80 lakh complaints. In 2025 alone, 1,03,488 senior citizens and 4,63,114 women reported cyber fraud losses totalling Rs 7,769.63 crore. A large share of those cases begin with something installed on a phone.</p>
                <p>Google is not passive here. Its 2025 Android and Play safety report says it blocked more than 1.75 million policy violating apps from reaching the Play Store, banned over 80,000 bad developer accounts, and denied more than 255,000 apps access to sensitive user data. Google Play Protect now runs over 350 billion app scans a day. India was singled out for special treatment as far back as October 2024, when Google launched an enhanced fraud protection pilot that automatically blocks the sideloading of apps requesting the permission combination most abused for financial fraud: reading SMS, listening to notifications, and accessibility services.</p>
                <p>And yet fake apps still get through. In May 2026, ESET researcher Lukáš Štefanko exposed a fraud campaign named CallPhantom: 28 Android apps on Google Play that promised to reveal call history, SMS records, and WhatsApp logs for any phone number. They had accumulated more than 7.3 million downloads, one app alone crossing 3 million, and charged subscriptions between roughly six and eighty dollars. In return, users got randomly generated fake data. The campaign primarily targeted Android users in India and the Asia Pacific region, and at least one app impersonated an Indian gov.in service to look credible.</p>
                <p>The lesson is not that the Play Store is worthless. It is that store screening is a filter, not a guarantee, and the last check has to be yours.</p>

                <h2 id="five-dangerous-app-types">The 5 Types of Dangerous Apps Targeting Indian Users</h2>
                <p>These five categories account for the overwhelming majority of app based fraud reported in India right now.</p>

                <h3 id="type-1-fake-banking-apps">Type 1: Fake Banking and Payment Apps</h3>
                <p>These are near perfect visual clones of apps like SBI YONO, BHIM, or a private bank app, published under a developer name that is a slight variation of the real one. Deccan Herald has reported clones of SBI YONO, IRCTC Rail Connect, Income Tax Faceless, EPFO Passbook, BHIM, and mAadhaar being uploaded under near identical names, alongside malware laced fake banking apps circulated directly on WhatsApp and Telegram as APK download links.</p>
                <p>The Surat case shows how industrialised this has become. Rohit Virendra Singh Shakya, an 18 year old from Uttar Pradesh who taught himself to code from YouTube and AI tools, built 121 malicious APKs including one named PNB One.apk, then sold access on a subscription model to syndicates operating out of Jamtara, Haryana, and Rajasthan. Police linked the toolkit to more than 54,000 fraudulent transactions worth about Rs 64.38 crore across 21,672 phones. Once installed, the apps gave the operators remote access to OTPs, banking passwords, and personal data.</p>
                <p>The defence is boring and effective: open the app only from a link on your bank official website or by searching the store and confirming the developer is the bank legal entity name, exactly. If you already suspect an account has been touched, our <Link href="/blog/bank-account-fraud-india">bank account fraud guide</Link> walks through the containment steps.</p>

                <h3 id="type-2-fake-loan-apps">Type 2: Fake Loan Apps, the Data Theft Trap</h3>
                <p>Instant loan apps are the single most abused app category in India. ESET tracks this family under the detection name SpyLoan, spyware wearing a loan app costume. It found 18 such apps on Google Play with 12 million combined downloads, after already reporting more than 20 apps with 9 million downloads two years earlier, and detections surged 90 percent between the second half of 2022 and the first half of 2023. India sits among the countries with the highest prevalence. McAfee separately recorded a further 75 percent rise in SpyLoan apps and infected devices between the second and third quarters of 2024.</p>
                <p>The business model is not really lending. The app asks for contacts, photos, SMS, and location as a condition of the loan, sanctions a small amount at a punishing interest rate, and then uses the harvested contact list and gallery to threaten and shame the borrower into paying. Victims have described morphed photos being sent to their own family and colleagues. The data theft is the product, and the loan is the bait. Our <Link href="/blog/fake-loan-app-india-2026">fake loan app guide for 2026</Link> covers the recovery and reporting route in detail.</p>
                <p>A genuine lender in India is either a bank or an NBFC registered with the Reserve Bank of India, names the registered lender inside the app, and does not need your gallery to approve a loan.</p>

                <h3 id="type-3-fake-government-apps">Type 3: Fake Government Service Apps</h3>
                <p>Government schemes are ideal bait because the promise is credible and the audience is large. Rajasthan Police cyber crime branch and Nagaland Police have both issued public advisories about a file circulating as PM KISAN.apk, which claims the user can register for the PM Kisan Samman Nidhi scheme or instantly receive Rs 6,000. Installing it silently deploys backdoor malware that hands attackers OTPs, login credentials, and financial data.</p>
                <p>The same pattern is recycled with different labels: KYC update apps, electricity bill payment apps, gas booking apps, traffic fine apps. In January 2026, the Press Information Bureau publicly refuted a viral message sent in the name of SBI that instructed users to install an APK to update their Aadhaar, and advised people never to download APKs or share personal, banking, or Aadhaar details on that basis. If you have received one of these, the <Link href="/blog/kyc-update-scam-india">KYC update scam guide</Link> shows exactly how the message is constructed.</p>
                <p>No Indian government department distributes an app through WhatsApp. Every genuine one is on the Play Store or App Store under a department or ministry developer account, and is linked from a gov.in website.</p>

                <h3 id="type-4-spyware-utilities">Type 4: Spyware Disguised as Useful Utilities</h3>
                <p>This is the quietest category, because nothing appears to go wrong. ESET documented VajraSpy, a remote access trojan delivered through twelve trojanised Android apps that posed as ordinary messaging and news apps with names like Privee Talk, MeetMe, Let&apos;s Chat, Rafaqat, and Wave Chat. Most victims were located in India and Pakistan, and the apps were typically pushed to targets through a romance style honeytrap chat. Once installed, VajraSpy could steal contacts, files, call logs, device location, SMS messages, and WhatsApp and Signal messages, record phone calls, and take photos with the device camera.</p>
                <p>SpyNote follows the same logic through a different door, distributed from newly registered websites built to look like Google Play install pages for apps such as Chrome, and abusing accessibility services to harvest whatever is on screen.</p>
                <p>A torch app, a photo editor, a caller ID app, or a chat app that a stranger insisted you install are all worth a second look. The CallPhantom apps that took 7.3 million downloads sat in exactly this category, promising a call history lookup that no legitimate app can legally provide in India.</p>

                <h3 id="type-5-apk-files">Type 5: APK Files Sent via WhatsApp or a Link</h3>
                <p>If there is one rule in this guide to memorise, it is this one. An APK sent over WhatsApp, SMS, Telegram, or email bypasses every safety check the app stores perform, which is precisely why fraudsters prefer it.</p>
                <p>The wedding invitation APK is the best known Indian example. A file that looks like a digital shaadi card, sometimes wrapped in a PDF or a zip, arrives from a number that may even belong to someone you know. On install it quietly requests SMS, contacts, accessibility, and notification permissions, then reads incoming OTPs, harvests the contact list to forward itself onward, and in many reported cases sets up unauthorised UPI mandates or net banking transfers. Police cyber cells in Maharashtra, Karnataka, Himachal Pradesh, and Delhi have flagged it repeatedly since late 2024, with fresh cases every wedding season and reported losses of up to about Rs 1.9 lakh per victim.</p>
                <p>The same technique carries fake courier tracking apps, fake electricity bill apps, and fake bank update apps. Related message formats are broken down in our <Link href="/blog/whatsapp-scam-india">WhatsApp scam guide</Link>. Whatever the label, the answer is identical: do not install an APK, ever, and delete the message.</p>

                <h2 id="how-to-check-app-is-safe">How to Check If Any App Is Safe Before Installing</h2>
                <p>Run this before every install. It takes under two minutes and catches all five categories above.</p>
                <div className="not-prose my-8 rounded-2xl border-2 border-blue-200 bg-blue-50 p-6 dark:border-blue-800 dark:bg-blue-950/40">
                    <p className="mb-4 text-sm font-bold text-gray-900 dark:text-white">How to check if an app is safe to install in India:</p>
                    <ol className="list-none space-y-2.5">
                        {[
                            'Only install from the official Google Play Store or Apple App Store, never from links',
                            'Check the developer name, it should match the company exactly, not a variation',
                            'Check the number of downloads and the review count, legitimate apps have thousands',
                            'Read the most recent 1 star reviews, they reveal current user problems',
                            'Check what permissions the app requests, contacts, SMS and call logs are red flags for non banking apps',
                            'Search "[app name] scam India" or "[app name] fake" on Google before installing',
                            'For banking or government apps, verify the developer on the bank or department official website',
                        ].map((point, i) => (
                            <li key={point} className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-[11px] font-bold text-white">{i + 1}</span>
                                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{point}</span>
                            </li>
                        ))}
                    </ol>
                    <p className="mt-4 text-sm font-semibold text-gray-800 dark:text-gray-100">Never install any APK file sent via WhatsApp, SMS, or email.</p>
                </div>

                <div className="not-prose my-8 overflow-hidden rounded-2xl shadow-md">
                    <Image src="/blog/blog53/7-point-app-safety-check-india.jpg" alt="How to check if app is safe to install India, 7 point safety check before every install" width={900} height={507} className="mx-auto h-auto w-full max-w-2xl" />
                </div>

                <p>Two of these steps do most of the work. The developer name catches every clone, because a fraudster cannot register the bank real legal entity name on the store. The recent 1 star reviews catch every app that has turned malicious after launch, because the first victims almost always post about it before the app is pulled. If an app download link arrived by message rather than from the store, run it through the <Link href="/website-safety-checker">RakshaAI website safety checker</Link> first.</p>

                <h2 id="dangerous-permissions">Dangerous Permissions, What Any App Should Never Ask For</h2>
                <p>Permissions are where a fake app stops pretending. The combination below is what Google itself targeted when it began blocking risky sideloaded installs in India, and it is the technical signature of nearly every financial fraud app operating in the country.</p>

                <div className="not-prose my-8 overflow-hidden rounded-2xl shadow-md">
                    <Image src="/blog/blog53/dangerous-app-permissions-india.jpg" alt="Dangerous app permissions India, what apps should never ask for" width={900} height={507} className="mx-auto h-auto w-full max-w-2xl" />
                </div>

                <ul>
                    <li><strong>SMS access.</strong> This is the one that empties accounts. An app with SMS permission reads every OTP the moment it arrives, silently, without the screen ever lighting up. Acceptable only for your own bank official app, and even then it is optional.</li>
                    <li><strong>Full contacts access.</strong> Harvested contact lists are the raw material for loan app blackmail, and for forwarding malware onward to people who trust you. Acceptable for genuine messaging apps such as WhatsApp or Telegram, and nothing else.</li>
                    <li><strong>Call log access.</strong> This tracks who you speak to and when, which is used to build a social pressure map. Almost no consumer app has a legitimate reason for it.</li>
                    <li><strong>Accessibility services.</strong> The most dangerous of all. It lets an app read everything on your screen and tap buttons on your behalf, which means it can complete a transaction while you watch. Acceptable only for genuine screen readers and assistive tools.</li>
                    <li><strong>Device administrator rights.</strong> Scam apps request this so they cannot be uninstalled normally. Acceptable only for device management software issued by your employer.</li>
                </ul>
                <p>Loan apps, games, utility apps, and KYC apps need none of these. If a torch app wants your contacts or a loan app wants your gallery, the app is the fraud. Deny the permission, then uninstall.</p>

                <h2 id="audit-your-apps">How to Audit the Apps on Your Phone Right Now</h2>
                <p>Most people never look at what they granted years ago. This audit takes five minutes and is worth doing today, and every few months after that.</p>

                <div className="not-prose my-8 overflow-hidden rounded-2xl shadow-md">
                    <Image src="/blog/blog53/audit-phone-apps-india.jpg" alt="How to audit apps on your phone India, remove dangerous apps and permissions" width={900} height={507} className="mx-auto h-auto w-full max-w-2xl" />
                </div>

                <ol>
                    <li>Open <strong>Settings, then Privacy, then Permission Manager</strong> on Android. On iPhone, open Settings, then Privacy and Security.</li>
                    <li>Check which apps hold <strong>SMS, Contacts, Microphone, Camera, and Location</strong> access, and read the list slowly.</li>
                    <li>For any app that has no business holding a permission, <strong>revoke it</strong>. Nothing breaks that matters, and the app will ask again if it genuinely needs it.</li>
                    <li>Open <strong>Settings, Security, Device Administrators</strong> and uncheck anything you did not deliberately install.</li>
                    <li>Uninstall any app you do not recognise, or have not opened in six months. Unused apps are pure risk.</li>
                    <li>Finally, check <strong>Google Play Protect</strong> is on: Play Store, tap your profile picture, Play Protect, Settings, and confirm scanning is enabled.</li>
                </ol>
                <p>If the audit turns up something you did not install, treat it as a live incident. Change important passwords from a different device, review your bank statement and UPI autopay mandates, and keep the broader habits in our <Link href="/blog/cyber-hygiene-india">cyber hygiene checklist</Link> running afterwards.</p>

                <div className="not-prose my-10 rounded-2xl bg-gradient-to-br from-slate-950 to-blue-950 p-7 text-white">
                    <h2 id="instagram-reel-script" className="text-2xl font-extrabold">30 Second Instagram Reel Script</h2>
                    <p className="mt-2 text-sm text-blue-100">Format: hook on the two phone screens, then quick cuts through the permission card, the 7 point check, and the audit steps.</p>
                    <div className="mt-6 space-y-4 text-sm leading-6">
                        <div><strong className="text-amber-300">0 to 5 seconds, hook:</strong> Two phones side by side, both showing a blue bank app. Magnifier zooms onto the developer name on the left: SBI Mobile Banking Ltd, 12 reviews. Voice: &quot;Ek app asli hai. Doosri aapka account khaali kar degi. Farak sirf ek naam ka hai.&quot;</div>
                        <div><strong className="text-amber-300">5 to 12 seconds:</strong> Cut to a WhatsApp chat with an APK file attachment named shaadi card. Voice: &quot;Surat police ne July 2026 mein ek ladke ko pakda, 121 fake banking apps, 64 crore ka fraud. Sab WhatsApp par bheje gaye APK se.&quot;</div>
                        <div><strong className="text-amber-300">12 to 20 seconds:</strong> Fast cuts through the red flag permission tiles: SMS, contacts, call log, accessibility, device admin. Voice: &quot;Koi bhi normal app aapke SMS, contacts, ya screen control nahi maangta. Loan app, game, KYC app, kisi ko zaroorat nahi hai.&quot;</div>
                        <div><strong className="text-amber-300">20 to 26 seconds:</strong> Show the 7 point safety check card, highlighting developer name and 1 star reviews. Voice: &quot;Install karne se pehle: developer ka naam check karo, reviews check karo, aur permissions check karo. Do minute lagenge.&quot;</div>
                        <div><strong className="text-amber-300">26 to 30 seconds, CTA:</strong> Show the audit steps card, then the RakshaAI logo. Voice: &quot;Aur WhatsApp par aayi APK file kabhi install mat karo. RakshaAI. Install karne se pehle check karo.&quot;</div>
                    </div>
                    <p className="mt-5 text-xs text-blue-200"><strong>On-screen caption:</strong> Never install an APK sent on WhatsApp. Check the developer name before every install.</p>
                </div>

                <h2 id="frequently-asked-questions">Frequently Asked Questions</h2>
                {faqs.map((faq) => <div key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}

                <h2 id="sources-and-credits">Sources and Credits</h2>
                <ul>
                    <li><Source href="https://www.businesstoday.in/technology/news/story/rs64-crore-cyber-scam-unravels-after-teen-behind-ai-driven-fake-banking-apps-arrested-by-surat-police-544434-2026-07-22">Business Today, Rs 64 Crore Cyber Scam Unravels After Teen Behind AI Driven Fake Banking Apps Arrested by Surat Police</Source>: the July 2026 Surat arrest of an 18 year old who built 121 fake banking, payment and government APKs, rented at Rs 10,000 to Rs 15,000 a month, linked to Rs 64.38 crore across 21,672 phones and over 54,000 fraudulent transactions.</li>
                    <li><Source href="https://www.deccanherald.com/technology/fraudsters-using-whatsapp-to-spread-malware-laced-fake-banking-apps-2827607">Deccan Herald, Fraudsters Using WhatsApp to Spread Malware Laced Fake Banking Apps</Source>: clones of SBI YONO, IRCTC Rail Connect, Income Tax Faceless, EPFO Passbook, BHIM and mAadhaar published under near identical names, and APK links pushed through messaging apps.</li>
                    <li><Source href="https://thehackernews.com/2026/05/fake-call-history-apps-stole-payments.html">The Hacker News, Fake Call History Apps Stole Payments From Users After 7.3 Million Play Store Downloads</Source>: ESET researcher Lukáš Štefanko on the CallPhantom campaign, 28 fraudulent apps with over 7.3 million downloads targeting India and Asia Pacific, one impersonating an Indian gov.in service.</li>
                    <li><Source href="https://www.welivesecurity.com/en/eset-research/fake-call-logs-real-payments-how-callphantom-tricks-android-users/">ESET Research, Fake Call Logs, Real Payments, How CallPhantom Tricks Android Users</Source>: the primary ESET research writeup of the CallPhantom apps, the fabricated call and message data they returned, and the subscription charges levied on victims.</li>
                    <li><Source href="https://www.welivesecurity.com/en/eset-research/beware-predatory-fintech-loan-sharks-use-android-apps-reach-new-depths/">ESET Research, Beware of Predatory Fintech, Loan Sharks Use Android Apps to Reach New Depths</Source>: the SpyLoan family of predatory loan apps, over 12 million Google Play downloads, with India among the most affected countries and harvested contacts and photos used for extortion.</li>
                    <li><Source href="https://the420.in/exposed-18-deceptive-loan-apps-google-play/">The420.in, Exposed, Fake Loan Apps Swindle Over 12 Million Users on Google Play</Source>: the Indian reporting on the same SpyLoan app set and the blackmail mechanics used against borrowers.</li>
                    <li><Source href="https://theprint.in/india/rajasthan-police-warns-against-fake-pm-kisan-apps-links/2650568/">ThePrint, Rajasthan Police Warns Against Fake PM-KISAN Apps and Links</Source>: the Rajasthan cyber crime branch advisory on the PM KISAN.apk file promising instant Rs 6,000 registration while installing backdoor malware.</li>
                    <li><Source href="https://www.global-agriculture.com/india-region/nagaland-police-issues-cybersecurity-alert-over-fake-pm-kisan-yojana-apk-targeting-mobile-devices/">Nagaland Police Cybersecurity Alert on the Fake PM Kisan Yojana APK</Source>: a second state police advisory on the same APK targeting scheme beneficiaries.</li>
                    <li><Source href="https://www.newsonair.gov.in/government-refutes-fake-sbi-message-claiming-aadhaar-update-via-apk">News on AIR, Government Refutes Fake SBI Message Claiming Aadhaar Update via APK</Source>: the January 2026 PIB fact check warning against installing APKs or sharing Aadhaar and banking details based on such messages.</li>
                    <li><Source href="https://www.deccanherald.com/technology/new-scam-alert-this-wedding-invitation-takes-over-your-phone-steals-data-and-money-3278051">Deccan Herald, New Scam Alert, This Wedding Invitation Takes Over Your Phone, Steals Data and Money</Source>: the wedding invitation APK scam, the SMS, contacts, accessibility and notification permissions it requests, and the OTP theft and unauthorised UPI mandates that follow.</li>
                    <li><Source href="https://www.tribuneindia.com/news/himachal/beware-scammers-using-digital-wedding-invites-to-dupe-people/">The Tribune, Beware, Scammers Using Digital Wedding Invites to Dupe People</Source>: Himachal Pradesh police warning on the same APK format during festive and wedding season.</li>
                    <li><Source href="https://www.welivesecurity.com/en/eset-research/vajraspy-patchwork-espionage-apps/">ESET Research, VajraSpy, A Patchwork of Espionage Apps</Source>: the twelve trojanised messaging and news apps delivering the VajraSpy remote access trojan, with most victims in India and Pakistan, capable of stealing SMS, contacts, call logs, WhatsApp and Signal messages, recording calls and taking photos.</li>
                    <li><Source href="https://thehackernews.com/2025/04/spynote-badbazaar-moonshine-malware.html">The Hacker News, SpyNote, BadBazaar and MOONSHINE Malware Target Android and iOS Users via Fake Apps</Source>: SpyNote distributed from fake Google Play lookalike pages and abusing accessibility services to harvest on screen data.</li>
                    <li><Source href="https://blog.google/intl/en-in/products/launching-enhanced-fraud-protection-pilot-in-india/">Google India, Launching Enhanced Fraud Protection Pilot in India</Source>: the Play Protect pilot that blocks sideloaded apps requesting SMS reading, notification listening and accessibility permissions, and the I4C figure of over Rs 1,750 crore lost to cyber criminals in the first four months of 2024.</li>
                    <li><Source href="https://blog.google/security/keeping-google-play-android-app-ecosystem-safe-2025/">Google Security Blog, Keeping Google Play and the Android App Ecosystem Safe in 2025</Source>: 1.75 million policy violating apps blocked, over 80,000 bad developer accounts banned, more than 255,000 apps denied sensitive data access, and 350 billion daily Play Protect app scans.</li>
                    <li><Source href="https://www.impriindia.com/centres/center-for-ict-for-development/indian-cyber-crime-coordination-centre-i4c-strengthening-indias-response-to-cyber-fraud/">IMPRI, Indian Cyber Crime Coordination Centre (I4C), Strengthening India&apos;s Response to Cyber Fraud</Source>: NCRP financial fraud complaints rising from 2.62 lakh in 2021 to 24.02 lakh in 2025, and over Rs 11,158 crore saved across 32.80 lakh complaints by 30 June 2026.</li>
                    <li><Source href="https://thenewsmill.com/2026/08/over-1-lakh-senior-citizens-and-4-63-lakh-women-report-rs-7769-crore-cyber-fraud-in-2025/">The News Mill, Over 1 Lakh Senior Citizens and 4.63 Lakh Women Report Rs 7,769 Crore Cyber Fraud in 2025</Source>: the 2025 breakdown of cyber fraud losses reported by senior citizens and women in India.</li>
                    <li><Source href="https://play.google.com">Google Play Store</Source>: the only official Android app source, and the place to check developer name, download count and reviews before installing.</li>
                    <li><Source href="https://cybercrime.gov.in">National Cybercrime Reporting Portal</Source>: the official complaint portal, and India national cybercrime helpline, 1930.</li>
                </ul>

                <div className="not-prose mt-10 rounded-2xl bg-blue-600 p-7 text-white">
                    <h2 className="text-2xl font-extrabold">Check the link before you tap install</h2>
                    <p className="mt-2 text-sm leading-6 text-blue-100">Every fake app story in this guide starts with one link or one forwarded file. Check a suspicious website, download link, phone number, or UPI ID on RakshaAI before you install, log in, or pay.</p>
                    <Link href="/website-safety-checker" className="mt-5 inline-flex rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-700 hover:bg-blue-50">Check for free</Link>
                </div>
            </BlogLayout>
        </>
    )
}
