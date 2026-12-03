import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import BlogLayout from '@/components/BlogLayout'
import SidebarAiScam from '@/components/blog/SidebarAiScam'
import { blogPostingSchema, breadcrumbListSchema, faqPageSchema, itemListSchema, jsonLd, personSchema } from '@/lib/seo/schema'

const title = 'AI Scam India: How Artificial Intelligence Is Making Fraud More Dangerous in 2026'
const description = 'Voice cloning, deepfake videos, AI written phishing, fake AI customer care, KYC bypass, automated scam call centres. Artificial intelligence is supercharging every existing scam type in India. Here is what each one looks like in 2026.'
const url = 'https://rakshaai.co/blog/ai-scam-india'
const image = '/blog/blog54/ai-scam-india-hero.jpg'
const publishedAt = '2026-08-21T00:00:00.000Z'

export const metadata: Metadata = {
    title: { absolute: 'AI Scam India 2026: How AI Is Making Indian Fraud More Dangerous | RakshaAI' },
    description,
    keywords: ['AI scam India 2026', 'artificial intelligence fraud India', 'deepfake fraud India 2026', 'AI voice clone India', 'AI phishing India 2026', 'AI chatbot scam India', 'how to detect AI scam India', 'generative AI fraud India'],
    authors: [
        { name: 'Rabinarayan Pradhan', url: 'https://rakshaai.co/author/rabinarayan-pradhan' },
        { name: 'RakshaAI Threat Intelligence Team', url: 'https://rakshaai.co' },
    ],
    alternates: { canonical: url },
    robots: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
    openGraph: {
        title: 'AI Scam India 2026: Voice Cloning, Deepfakes, AI Phishing, Every Type Explained',
        description: 'AI is making every existing Indian scam more convincing and more scalable. Voice clones, deepfake celebrity videos, AI written phishing. How to detect each one.',
        url,
        type: 'article',
        siteName: 'RakshaAI',
        locale: 'en_IN',
        publishedTime: publishedAt,
        modifiedTime: publishedAt,
        authors: ['RakshaAI Threat Intelligence Team', 'Rabinarayan Pradhan'],
        tags: ['AI Scam India', 'Deepfake Fraud India', 'AI Voice Cloning', 'AI Phishing', 'August 2026'],
        images: [{ url: image, width: 1200, height: 675, alt: 'AI scam India 2026, voice cloning deepfake artificial intelligence fraud' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'AI Is Supercharging Every Indian Scam in 2026: Voice Clones, Deepfakes, AI Phishing',
        description: '6 ways AI is being weaponised against Indians, how to detect each one, and the single universal defence that AI cannot beat.',
        images: [image],
    },
}

const faqs = [
    { question: 'How is AI being used to create scams in India?', answer: 'AI is used in Indian scams in six main ways: voice cloning, which copies a family member voice from social media audio for fake emergency calls, deepfake videos, which put investment pitches into the mouths of public figures, AI written personalised phishing messages built from breached data, AI customer service impersonation through chatbots and voicebots, AI generated identity documents and deepfake selfies used to bypass video KYC, and automated AI assisted call centres that run the same script against thousands of people at once. Every one of these is an old scam with a new delivery layer. The persuasion is not new, the scale and the polish are.' },
    { question: 'What is AI voice cloning fraud in India?', answer: 'Voice cloning uses AI to copy a person voice from as little as three seconds of audio taken from Instagram, YouTube, a podcast or a forwarded voice note, then generates a convincing fake call in that voice. In India it is most often used to impersonate a family member in a fake emergency, an accident, an arrest, a hospital admission, with an urgent demand for money. A McAfee survey found 47 percent of Indian adults had experienced an AI voice scam or knew someone who had, nearly double the global average of 25 percent, and 83 percent of Indian victims lost money. The defence is a family code word that must be said in any emergency call, plus a call back on the saved number before any payment.' },
    { question: 'Are deepfake videos of celebrities promoting investments real in India?', answer: 'No. AI deepfake videos of Indian public figures promoting trading apps and investment platforms are fraud, without exception. Documented Indian cases include a Bengaluru chartered accountant who lost Rs 23.20 lakh after seeing deepfakes of Mukesh Ambani, Narayana Murthy and Sudha Murty on Facebook, a 57 year old Bengaluru woman who lost Rs 3.75 crore to a deepfake YouTube video of Sadhguru endorsing a trading platform, and a 76 year old Belagavi man who lost Rs 7.9 lakh to a deepfake of Finance Minister Nirmala Sitharaman. Both the BSE and the NSE have issued public advisories that deepfake videos of their chief executives are circulating. No genuine Indian public figure sells an investment scheme through a social media video ad.' },
    { question: 'What are India laws against AI generated fraud?', answer: 'The IT Amendment Rules 2026 were notified on 10 February 2026 and took effect on 20 February 2026. They define synthetically generated information, require AI generated content to be labelled with permanent embedded identifiers, oblige platforms to verify user declarations before publication, and cut the takedown window for unlawful content flagged by a court order or an authorised government officer from 36 hours to 3 hours. Grievance officers must acknowledge a complaint within 24 hours and resolve it within 7 days. Alongside the rules, Section 66D of the IT Act punishes cheating by personation using a communication device or computer resource with up to three years imprisonment and a fine of up to Rs 1 lakh, Section 66C covers identity theft, and the Digital Personal Data Protection Act 2023 sets obligations on organisations whose data handling failures feed AI enabled identity fraud. This is general information, not legal advice.' },
    { question: 'Will AI make scams impossible to detect in India?', answer: 'Not if you change what you are checking. Detection based on quality is a losing race, because every month the clones get better. Detection based on channel does not lose, because AI cannot control who you call back. AI can fake a voice, a face, a document and a perfectly written email, but it cannot answer a pre agreed family code word it has never heard, it cannot pick up when you dial the number already saved in your phone, and it cannot survive a ten minute pause before a payment. Verify through a second channel you chose, not the one that contacted you.' },
    { question: 'How do I report an AI scam or a deepfake in India?', answer: 'File at cybercrime.gov.in or call the national cybercrime helpline 1930 immediately if money has moved, because the first hours decide whether the transfer can be frozen. Report the calling number or the message on the Chakshu facility at sancharsaathi.gov.in. Report the video or the ad inside the platform itself, which is now obliged to act on flagged unlawful synthetic content under the IT Amendment Rules 2026. If the deepfake impersonates a bank, an exchange or a government department, inform that organisation through the contact details on its official website so it can issue its own advisory.' },
]

const detectionSteps = [
    { name: 'Voice calls, ask what AI cannot know', description: 'Ask a personal question only the real person could answer, such as a childhood memory or a pet name. A cloned voice can imitate the sound, not the shared history.' },
    { name: 'Videos, watch the edges', description: 'Look for unnatural blinking, lip sync gaps, blurry or shimmering face edges, and lighting on the face that does not match the room.' },
    { name: 'Phishing messages, read the register', description: 'AI written messages are grammatically perfect but emotionally generic, correct personal details pasted into flat phrasing. Perfect grammar is no longer proof of legitimacy.' },
    { name: 'Customer care, ask for account specifics', description: 'Ask the agent to confirm your last exact transaction amount. A real bank agent can, a scripted bot cannot.' },
    { name: 'Video KYC, break the script', description: 'Ask the person on video to say a specific random word or turn their head slowly. Real time face swaps break under unscripted movement.' },
    { name: 'Any urgent money request, pause and verify', description: 'Any message combining fear, urgency and a payment gets a ten minute pause and an independent check on a number you already have saved.' },
]

const schemas = [
    blogPostingSchema({
        headline: title,
        description,
        url: '/blog/ai-scam-india',
        image,
        datePublished: publishedAt,
        dateModified: publishedAt,
        author: personSchema({ name: 'Rabinarayan Pradhan', jobTitle: 'Cybersecurity Writer', url: '/author/rabinarayan-pradhan', image: '/authors/rabinarayan-pradhan.jpeg', sameAs: ['https://www.linkedin.com/in/rabinarayan-pradhan-14ab9422b/'] }),
        section: 'AI Scams',
        keywords: ['AI scam India 2026', 'artificial intelligence fraud India', 'deepfake fraud India 2026', 'AI voice clone India', 'AI phishing India 2026'],
        wordCount: 2400,
    }),
    itemListSchema({
        name: 'How to detect when AI is being used to scam you in India',
        description: 'Six checks that expose AI generated voice, video, text, chatbot and KYC fraud, ending with the universal defence of independent verification through a second channel.',
        url: '/blog/ai-scam-india#how-to-detect-ai-scam',
        items: detectionSteps,
    }),
    faqPageSchema(faqs),
    breadcrumbListSchema([
        { name: 'Home', url: '/' },
        { name: 'Blog', url: '/blog' },
        { name: 'AI Scam India', url: '/blog/ai-scam-india' },
    ]),
]

function Source({ href, children }: { href: string; children: ReactNode }) {
    return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

export default function AiScamIndiaPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />
            <BlogLayout title={title} description={description} publishedAt={publishedAt} lastUpdated={publishedAt} readTime="11 min" author="Rabinarayan Pradhan" authorUrl="/author/rabinarayan-pradhan" primaryTool={{ label: 'Check a suspicious number, link or UPI ID', href: '/phone-number-checker' }} tags={['AI Scam India', 'Deepfake Fraud India', 'AI Voice Cloning', 'AI Phishing', 'August 2026']} slug="ai-scam-india" sidebar={<SidebarAiScam title={title} description={description} />}>
                <div className="not-prose mb-10 overflow-hidden rounded-2xl shadow-lg">
                    <Image src={image} alt="AI scam India 2026, voice cloning deepfake artificial intelligence fraud" width={1200} height={675} className="w-full object-cover" priority />
                </div>

                <p>A 65 year old woman in Delhi picked up a call from her daughter. The voice was crying, panicked, unmistakably hers. By the time the real daughter walked in unharmed, Rs 2 lakh had already left the account. The daughter had never made the call. Three seconds of her voice, lifted from a public social media clip, was all the software needed. <strong>AI scam India 2026</strong> is not a warning about a future threat. It is a description of cases that police stations across the country are already filing.</p>
                <p>What has changed is not the con. Fake emergencies, fake investment tips, fake bank officials and fake KYC deadlines have been running in India for a decade. What artificial intelligence changed is the cost of being convincing. A scam that once needed a fluent speaker, a good actor and hours of preparation now needs a laptop, a public Instagram reel and about four minutes.</p>
                <p>Indians lost an estimated Rs 22,495 crore to cyber fraud in 2025, a 24 percent jump on the previous year, according to Ministry of Home Affairs and Indian Cyber Crime Coordination Centre data. A growing share of that total now carries an AI fingerprint somewhere in the chain. This guide walks through the six ways <strong>artificial intelligence fraud India</strong> is actually being carried out right now, with real sourced cases, then the detection checks for each, and India legal response.</p>

                <div className="not-prose my-8 rounded-2xl border-2 border-red-200 bg-red-50 p-6 dark:border-red-800 dark:bg-red-950/40">
                    <p className="mb-3 text-xs font-bold uppercase tracking-widest text-red-600 dark:text-red-400">If you are on a call right now that feels wrong</p>
                    <ol className="list-none space-y-2.5">
                        {[
                            'Do not transfer anything while the call is live, no matter who the voice belongs to',
                            'Hang up and call the person back on the number already saved in your phone',
                            'Ask a question only the real person could answer, a childhood detail, a pet name, a shared memory',
                            'If they refuse to let you hang up or verify, that refusal is the confirmation',
                            'If money has already moved, call 1930 immediately and file at cybercrime.gov.in the same day',
                            'Report the number or message on the Chakshu facility at sancharsaathi.gov.in',
                        ].map((step, i) => (
                            <li key={step} className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-red-600 text-[11px] font-bold text-white">{i + 1}</span>
                                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{step}</span>
                            </li>
                        ))}
                    </ol>
                </div>

                <h2 id="why-ai-changed-fraud">Why AI Has Changed Fraud Forever in India</h2>
                <p>For most of the last decade, Indian scam detection advice rested on quality signals. Bad grammar. A robotic accent. A photo that did not quite look right. A message riddled with spelling errors. Generative AI has deleted every one of those tells in about two years.</p>
                <p>Three things happened at once. First, the raw material became free. Every Instagram reel, YouTube upload, wedding video and WhatsApp voice note is training data for a clone of the person in it. McAfee research found that three seconds of clean audio is enough to produce a usable voice clone, and that 69 percent of Indians surveyed said they could not reliably tell an AI voice from a real one.</p>
                <p>Second, the cost collapsed. Fraud that once required a skilled operator per victim now runs from a template. Security vendors tracking AI generated identity documents report that a convincing fake ID can be produced for roughly fifteen dollars in about half an hour, and that packaged KYC bypass kits, an AI generated document plus a matching deepfake selfie plus a playbook tuned to a specific verification vendor, sell for between thirty and six hundred dollars.</p>
                <p>Third, the scale ceiling disappeared. A human scammer can work one victim at a time. An AI assisted operation can personalise ten thousand messages using breached data and hold ten thousand simultaneous conversations, in Hindi, Tamil, Bengali or Marathi, without ever getting tired or breaking character.</p>
                <p>The uncomfortable conclusion is that quality based detection is a race Indians will keep losing. The rest of this guide is built on the alternative, which is channel based verification, and it does not degrade as the models improve.</p>

                <h2 id="six-ai-scam-uses">The 6 Ways AI Is Being Used to Scam Indians Right Now</h2>
                <p>These six categories cover essentially every AI enabled fraud currently reported to Indian police. Each one is an existing scam with an AI layer bolted on to the part that used to be hard.</p>

                <div className="not-prose my-8 overflow-hidden rounded-2xl shadow-md">
                    <Image src="/blog/blog54/6-ai-scam-types-india.jpg" alt="6 ways AI used for scams in India 2026, voice deepfake phishing chatbot KYC call centre" width={900} height={507} className="mx-auto h-auto w-full max-w-2xl" />
                </div>

                <h3 id="ai-voice-cloning">AI Use 1: Voice Cloning, Faking Family Member Calls</h3>
                <p>This is the most emotionally effective AI fraud running in India, because it attacks the one relationship people never pause to verify. The operator scrapes a few seconds of audio from a public post, clones the voice, and calls a parent or grandparent with an accident, an arrest, a hospital admission or a kidnapping. The script is always the same: extreme urgency, a demand for secrecy, and a UPI transfer.</p>
                <p>The numbers on <strong>AI voice clone India</strong> exposure are already severe. McAfee found that 47 percent of Indian adults had either experienced an AI voice scam or knew someone who had, close to double the global average of 25 percent. Among Indian victims, 83 percent lost money, and 48 percent of those lost more than Rs 50,000.</p>
                <p>The variant that reaches senior citizens most often is the fake kidnapping call, exactly what happened in the Delhi case that opens this guide. The variant that reaches offices is the cloned senior executive instructing a junior employee to release an urgent vendor payment. Both fail against the same defence: a pre agreed family or team code word, and a call back on a saved number before any money moves. Our <Link href="/blog/ai-voice-cloning-scam-india">AI voice cloning scam guide</Link> sets out the full family protocol.</p>

                <h3 id="deepfake-videos">AI Use 2: Deepfake Videos, Celebrity Endorsement Fraud</h3>
                <p>This is where the largest individual losses in India are happening. <strong>Deepfake fraud India 2026</strong> follows a consistent four stage structure: a deepfake video of a trusted public figure endorsing a trading platform, a paid social media ad to put it in front of the right demographic, a WhatsApp or Telegram handler posing as an advisor, and a fake dashboard showing profits that cannot be withdrawn.</p>
                <p>The documented Indian cases are stark. A chartered accountant in Nagarabhavi, Bengaluru lost Rs 23.20 lakh after encountering Facebook deepfakes of Mukesh Ambani, Narayana Murthy and Sudha Murty promoting stock investments, then being onboarded by a woman calling from a UK number claiming to be a financial advisor. A 57 year old retired woman in CV Raman Nagar, Bengaluru lost Rs 3,75,72,121, close to Rs 3.75 crore, after an AI generated YouTube video showed Sadhguru endorsing an online trading platform; the FIR was registered under the IT Act and Section 318(4) of the Bharatiya Nyaya Sanhita. In Belagavi, a 76 year old man lost Rs 7.9 lakh to a YouTube deepfake of Finance Minister Nirmala Sitharaman, with the cybercrime case registered on 1 May 2026.</p>
                <p>Institutions are now issuing their own advisories. The BSE publicly warned on 12 January 2026 that a fabricated video of its Managing Director and CEO Sundararaman Ramamurthy was circulating on WhatsApp, Telegram and social media, confirming it was created using deepfake technology to mislead investors. The NSE has issued a comparable warning about fake audio and video clips of its Managing Director and CEO Ashishkumar Chauhan, complete with the NSE logo. In July 2026 the Press Information Bureau fact checked a deepfake of the Finance Minister claiming that an investment of Rs 22,000 would return Rs 70,000 a day.</p>
                <p>The rule that survives every improvement in the technology: no genuine Indian public figure, regulator, exchange chief or minister sells an investment scheme through a social media video ad. Our <Link href="/blog/deepfake-celebrity-scam-india">deepfake celebrity scam guide</Link> breaks down the seven visual checks in detail.</p>

                <h3 id="ai-phishing">AI Use 3: AI Written Personalised Phishing Messages</h3>
                <p>The old advice was to look for broken English and spelling mistakes. That advice is now actively dangerous, because it teaches people to trust a well written fraud. <strong>AI phishing India 2026</strong> messages are fluent, correctly formatted, and personalised using real data from previous breaches: your name, your bank, your employer, a recent transaction.</p>
                <p>The industry data is unambiguous. SentinelOne recorded a 1,265 percent rise in phishing attacks driven by generative AI over a single year. Analyses in 2026 report that AI generated messages now account for the large majority of detected phishing email, and that personalised AI written phishing achieves click rates several times higher than traditionally written attempts. In India, phishing is already the single most prevalent category of cyber incident, and CERT-In has reported identifying roughly 128 million phishing domains within a pool of 2.2 billion malicious DNS queries, drawn from analysis of over 9,800 billion queries using AI assisted detection.</p>
                <p>The shift for readers is simple but hard to internalise. Stop grading the writing. Grade the request. A message that is beautifully written and asks you to log in through a link, share an OTP, or pay a pending charge is exactly as dangerous as one full of typos. Our <Link href="/blog/phishing-email-india">phishing email guide</Link> covers the header and link checks that still work.</p>

                <h3 id="ai-chatbot-customer-care">AI Use 4: AI Chatbot Customer Care Impersonation</h3>
                <p>The <strong>AI chatbot scam India</strong> variant begins where it always did, with a fake helpline number that the victim finds through a search result, a sponsored comment, a social media reply or a WhatsApp forward. What AI added is the conversation itself. Fraud operations now run voicebots and chatbots that hold a natural sounding support conversation in Indian languages, follow a polished script, and never sound flustered when questioned.</p>
                <p>The goal has not changed. The bot walks the caller into installing a screen sharing or remote access app, reading out an OTP, or entering a UPI PIN to receive a supposed refund. The AI simply removes the tells that used to give the operator away: the hesitation, the background noise of a call centre, the accent that did not match the brand.</p>
                <p>Two checks defeat it. First, never use a helpline number you found through a search or a forward; use only the number printed on your card, your passbook, or the official app. Second, ask the agent to confirm your last exact transaction amount. A genuine bank representative has your account in front of them. A script does not. Our <Link href="/blog/fake-customer-care-number-scam-india">fake customer care number guide</Link> shows how these numbers get planted in the first place.</p>

                <h3 id="ai-kyc-bypass">AI Use 5: AI Generated Fake Identity Documents and KYC Bypass</h3>
                <p>This one does not target you directly. It targets the systems that are supposed to protect you, and it is the reason mule accounts have become so easy to open. Generative tools can now produce a document image that survives automated checks, paired with a deepfake selfie and, in the more advanced attacks, a substituted camera feed injected before the verification system ever sees it.</p>
                <p>The scale is documented. Synthetic identity fraud grew 311 percent between the first quarter of 2024 and the first quarter of 2025 by one industry measure, and a single financial institution recorded more than 8,000 attempts to defeat its liveness checks for digital KYC loan applications between January and August 2025, all using biometric injection with AI generated deepfakes. Only 7 percent of anti fraud professionals surveyed described their organisation as more than moderately prepared to detect AI driven fraud.</p>
                <p>For an individual Indian, this matters in two concrete ways. Accounts opened in a synthetic or stolen identity are the mule accounts your money is routed through after a fraud, which is why recovery is so hard. And if your Aadhaar or PAN details have leaked, they can be assembled into an identity used to open accounts in your name. If you are asked to complete a video KYC, ask the person on the other side to say a specific random word and to turn their head slowly; real time face swaps still break under unscripted movement. Our <Link href="/blog/kyc-update-scam-india">KYC update scam guide</Link> and <Link href="/blog/mule-account-scam-india">mule account guide</Link> cover the downstream consequences.</p>

                <h3 id="ai-scam-call-centres">AI Use 6: AI Powered Scam Call Centres, Automated Mass Fraud</h3>
                <p>The final category is the industrial one. Scam call centres operating from Indian cities have existed for years, but AI has changed their throughput. Voice over internet calling, caller ID spoofing, AI generated scripts and voicebots let a small team behave like a large one, and let a large one behave like a corporation.</p>
                <p>Enforcement in 2026 shows the size of these operations. On 28 May 2026, police dismantled an industrial scale call centre at the Verna Industrial Estate in South Goa, arresting 26 people and seizing 145 laptops, 45 mobile phones and networking equipment; the operation used VoIP and caller ID spoofing so calls appeared to originate from legitimate US financial institutions. In July 2026, police in Lucknow arrested 119 suspects linked to an international cyber fraud syndicate impersonating US technology firms and federal agencies, seizing 103 laptops, 177 mobile phones, 116 headsets and forged documents. In February 2026, a joint FBI and CBI operation traced scams costing 660 victims more than 48 million dollars to Indian call centres, with three locations raided.</p>
                <p>Those particular operations targeted victims abroad, but the same infrastructure, the same spoofing tools and the same AI generated scripts are turned inward for digital arrest calls, fake refund calls and fake electricity disconnection calls against Indian numbers. Volume is the strategy. Any single call only has to work once in a thousand.</p>

                <h2 id="how-to-detect-ai-scam">How to Detect When AI Is Being Used Against You</h2>
                <p>Here is the practical answer to <strong>how to detect AI scam India</strong> attempts, one check per category, ending with the one that works regardless of category.</p>

                <div className="not-prose my-8 rounded-2xl border-2 border-blue-200 bg-blue-50 p-6 dark:border-blue-800 dark:bg-blue-950/40">
                    <p className="mb-4 text-sm font-bold text-gray-900 dark:text-white">How to detect when AI is being used to scam you in India:</p>
                    <ol className="list-none space-y-2.5">
                        {[
                            'Voice calls: ask a personal question only the real person would know, AI cannot answer it',
                            'Videos: look for unnatural blinking, lip sync gaps, and blurry face edges',
                            'Phishing messages: AI writing is grammatically perfect but impersonal, generic phrasing wrapped around real inserted details',
                            'Customer care: ask them to confirm your last exact transaction amount, a fake bot cannot',
                            'Video KYC: ask the agent to say a specific random word, real time clones cannot respond naturally',
                            'Any urgent message involving fear or money: pause for 10 minutes and verify independently',
                        ].map((point, i) => (
                            <li key={point} className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-[11px] font-bold text-white">{i + 1}</span>
                                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{point}</span>
                            </li>
                        ))}
                    </ol>
                    <p className="mt-4 text-sm font-semibold text-gray-800 dark:text-gray-100">The most powerful defence: any financial action requires a secondary human verification step through a channel you chose.</p>
                </div>

                <div className="not-prose my-8 overflow-hidden rounded-2xl shadow-md">
                    <Image src="/blog/blog54/how-to-detect-ai-fraud-india.jpg" alt="How to detect AI scam India 2026, 6 detection methods guide" width={900} height={507} className="mx-auto h-auto w-full max-w-2xl" />
                </div>

                <p>Notice what the sixth check does that the first five do not. Checks one to five look at the content, and content is exactly what <strong>generative AI fraud India</strong> operations are getting better at every month. Check six looks at the channel, and the channel is something the attacker cannot control. They chose how to reach you. They cannot choose how you reach back.</p>
                <p>That is the whole defence, compressed. If someone contacts you and asks for money, access or a code, do not reply on that channel. Hang up, close the message, and reach the person or the institution through a number you already had. A clone cannot answer a phone it does not own.</p>

                <h2 id="india-ai-fraud-law">India Response, IT Amendment Rules 2026 and AI Fraud Law</h2>
                <p>India moved on synthetic media faster than most jurisdictions. The Ministry of Electronics and Information Technology notified amendments to the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021 on 10 February 2026, and they took effect on 20 February 2026.</p>

                <div className="not-prose my-8 overflow-hidden rounded-2xl shadow-md">
                    <Image src="/blog/blog54/india-ai-fraud-laws-2026.jpg" alt="India AI fraud laws 2026, IT Amendment Rules synthetic media deepfake" width={900} height={507} className="mx-auto h-auto w-full max-w-2xl" />
                </div>

                <ul>
                    <li><strong>IT Amendment Rules 2026, effective 20 February 2026.</strong> The rules define synthetically generated information as content artificially or algorithmically created or altered so that it appears authentic and is likely to be perceived as indistinguishable from a real person or a real event. Platforms must label such content with identifiers that cannot be stripped out, must verify user declarations before publication rather than merely encouraging them, and must act on unlawful synthetic content flagged by a court order or a reasoned intimation from an authorised government officer within 3 hours, down from the earlier 36 hour window. Grievance officers must acknowledge a complaint within 24 hours and resolve it within 7 days, reduced from 15.</li>
                    <li><strong>IT Act Section 66D, cheating by personation.</strong> Cheating by personation using a communication device or computer resource carries imprisonment of up to three years and a fine of up to Rs 1 lakh. A cloned voice or a deepfake used to extract money falls squarely within it. Section 66C covers the fraudulent use of another person electronic signature, password or unique identification feature.</li>
                    <li><strong>Digital Personal Data Protection Act 2023.</strong> The Act sets obligations on organisations handling personal data and provides consequences for failures. This matters for AI fraud because breached personal data is the fuel for personalised phishing and synthetic identity creation.</li>
                </ul>
                <p>Reporting routes are now explicit for synthetic media. The National Cybercrime Reporting Portal at <Source href="https://cybercrime.gov.in">cybercrime.gov.in</Source> accepts deepfake reports through its report and check suspect module, alongside suspicious URLs, phone numbers and social media handles. Number and message level reporting goes to the Chakshu facility on Sanchar Saathi. CERT-In publishes advisories on emerging AI threat vectors at <Source href="https://www.cert-in.org.in">cert-in.org.in</Source>. If money has moved, the 1930 helpline and a same day complaint remain the only realistic path to a freeze, and our <Link href="/blog/recover-money-online-fraud-india">fraud recovery guide</Link> sets out the sequence. This section is general information about the law, not legal advice.</p>

                <div className="not-prose my-10 rounded-2xl bg-gradient-to-br from-slate-950 to-blue-950 p-7 text-white">
                    <h2 id="instagram-reel-script" className="text-2xl font-extrabold">30 Second Instagram Reel Script</h2>
                    <p className="mt-2 text-sm text-blue-100">Format: hook on the cloned voice call, then quick cuts through the deepfake investment ad, the 6 AI fraud types, and the one defence AI cannot beat.</p>
                    <div className="mt-6 space-y-4 text-sm leading-6">
                        <div><strong className="text-amber-300">0 to 5 seconds, hook:</strong> Phone screen ringing, caller ID says Beti. Audio of a crying voice saying &quot;Mummy, help me.&quot; Freeze frame, text overlay: THIS VOICE IS FAKE. Voice: &quot;Yeh awaaz aapki beti ki nahi hai. Yeh AI hai. Sirf teen second ka Instagram audio chahiye tha.&quot;</div>
                        <div><strong className="text-amber-300">5 to 12 seconds:</strong> Cut to a YouTube style video of a famous face promoting a trading app, with a red FAKE stamp slamming down. Voice: &quot;Bengaluru mein ek mahila ne deepfake video dekh kar 3 crore 75 lakh gawaye. Belagavi mein ek buzurg ne 7.9 lakh. Video ekdum asli lagta hai.&quot;</div>
                        <div><strong className="text-amber-300">12 to 20 seconds:</strong> Fast cuts through the six hexagon tiles: voice clone, deepfake video, AI phishing, fake customer care bot, KYC bypass, automated call centre. Voice: &quot;AI ab har purane scam ko naya bana raha hai. Awaaz, video, email, customer care, sab copy ho sakta hai.&quot;</div>
                        <div><strong className="text-amber-300">20 to 26 seconds:</strong> Show the detection card, highlight the last row. Voice: &quot;Toh bachne ka tarika kya hai? Grammar mat dekho, video ki quality mat dekho. Phone kaato, aur apne saved number par khud call karo.&quot;</div>
                        <div><strong className="text-amber-300">26 to 30 seconds, CTA:</strong> Text on screen: AI awaaz, chehra aur email bana sakta hai. Verification nahi bana sakta. Then the RakshaAI logo. Voice: &quot;Ghar mein ek code word rakho. Paisa bhejne se pehle 10 minute ruko. RakshaAI. Pehle check karo, phir bharosa karo.&quot;</div>
                    </div>
                    <p className="mt-5 text-xs text-blue-200"><strong>On-screen caption:</strong> AI can fake voice, video and text. It cannot fake independent verification. Call back on your saved number before you send anything.</p>
                </div>

                <h2 id="frequently-asked-questions">Frequently Asked Questions</h2>
                {faqs.map((faq) => <div key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}

                <h2 id="sources-and-credits">Sources and Credits</h2>
                <ul>
                    <li><Source href="https://www.dqindia.com/data-and-ai/ai-scams-india-2025-deepfake-identity-fraud-rs-22495-crore-12108304">DQ India, Your Voice, Your Face, Your Bank Account, AI Scams Are Evolving</Source>: the Rs 22,495 crore lost by Indians to cyber fraud in 2025 and the 24 percent year on year rise, drawn from Ministry of Home Affairs and I4C data.</li>
                    <li><Source href="https://www.mcafee.com/blogs/privacy-identity-protection/artificial-imposters-cybercriminals-turn-to-ai-voice-cloning-for-a-new-breed-of-scam/">McAfee, Artificial Imposters, Cybercriminals Turn to AI Voice Cloning for a New Breed of Scam</Source>: the three second cloning threshold and the global survey methodology behind the India figures.</li>
                    <li><Source href="https://www.business-standard.com/india-news/almost-half-of-indians-experience-ai-enabled-fake-voice-scam-mcafee-survey-123050100949_1.html">Business Standard, Almost Half of Indians Experience AI Enabled Fake Voice Scam</Source>: 47 percent of Indian adults affected against a 25 percent global average, and 69 percent unable to distinguish an AI voice from a real one.</li>
                    <li><Source href="https://www.boomlive.in/explainers/ai-voice-scam-voice-cloning-mcafee-report-21851">BOOM, 83 Percent Indians Fell Prey to AI Voice Scams, McAfee Report</Source>: 83 percent of Indian victims losing money and 48 percent losing more than Rs 50,000.</li>
                    <li><Source href="https://the420.in/ai-voice-clone-scam-delhi-elderly-woman-kidnapping-fraud/">The420.in, Save Me Mom, AI Voice Clone Scam Cheats Delhi Elderly Woman of Lakhs</Source>: the Delhi case in which a 65 year old woman transferred Rs 2 lakh after a cloned voice call from her daughter.</li>
                    <li><Source href="https://www.deccanherald.com/india/karnataka/bengaluru/ca-falls-prey-to-deepfake-video-scam-loses-rs-23-lakh-3370268">Deccan Herald, CA Falls Prey to Deepfake Video Scam, Loses Rs 23 Lakh</Source>: the Nagarabhavi chartered accountant who lost Rs 23.20 lakh to Facebook deepfakes of Mukesh Ambani, Narayana Murthy and Sudha Murty.</li>
                    <li><Source href="https://www.deccanherald.com/india/karnataka/bengaluru/sadhguru-invested-in-online-firm-bengaluru-woman-falls-for-ai-generated-deepfake-video-loses-rs-375-crore-3723681">Deccan Herald, Bengaluru Woman Falls for AI Generated Deepfake Video, Loses Rs 3.75 Crore</Source>: the CV Raman Nagar case, Rs 3,75,72,121 lost through the Mirrox platform after a deepfake YouTube video of Sadhguru, FIR registered under the IT Act and Section 318(4) of the BNS.</li>
                    <li><Source href="https://theprint.in/india/deepfake-video-of-nirmala-sitharaman-used-to-dupe-belagavi-man-in-rs-7-9-lakh-scam/2923915/">ThePrint, Deepfake Video of Nirmala Sitharaman Used to Dupe Belagavi Man in Rs 7.9 Lakh Scam</Source>: the 76 year old Belagavi victim, the YouTube deepfake and the cybercrime case registered on 1 May 2026.</li>
                    <li><Source href="https://organiser.org/2026/07/31/372783/bharat/fact-check-pib-debunks-ai-deepfake-falsely-showing-fm-nirmala-sitharaman-endorsing-rs-70000-a-day-investment-scam/">Organiser, PIB Debunks AI Deepfake Falsely Showing FM Nirmala Sitharaman Endorsing Investment Scam</Source>: the July 2026 PIB fact check on the deepfake promising Rs 70,000 a day on a Rs 22,000 investment.</li>
                    <li><Source href="https://english.factcrescendo.com/2026/05/14/how-deepfake-investment-scams-are-trapping-victims-online/">Fact Crescendo, How Deepfake Investment Scams Are Trapping Victims Online</Source>: the BSE advisory of 12 January 2026 on the fabricated video of MD and CEO Sundararaman Ramamurthy circulating on WhatsApp and Telegram.</li>
                    <li><Source href="https://www.business-standard.com/finance/personal-finance/deepfake-videos-of-the-nse-chief-misleading-investors-what-you-must-know-124061100306_1.html">Business Standard, Deepfake Videos of the NSE Chief Misleading Investors</Source>: the NSE warning that audio and video clips using the face and voice of MD and CEO Ashishkumar Chauhan, carrying the NSE logo, are fabricated.</li>
                    <li><Source href="https://www.dnaindia.com/technology/report-kerala-man-loses-rs-40000-in-deepfake-ai-whatsapp-fraud-what-is-it-and-how-to-keep-your-money-safe-scam-3052507">DNA India, Kerala Man Loses Rs 40,000 in Deepfake AI WhatsApp Fraud</Source>: the Kozhikode case, reported as the first of its kind in Kerala, in which a 73 year old was shown a deepfake video call of a former Coal India colleague.</li>
                    <li><Source href="https://www.strongestlayer.com/blog/ai-generated-phishing-enterprise-threat">StrongestLayer, AI Generated Phishing, The Top Enterprise Threat of 2026</Source>: the share of detected phishing email now attributable to AI generation and the click rate gap against traditionally written phishing.</li>
                    <li><Source href="https://www.getastra.com/blog/security-audit/phishing-attack-statistics/">Astra, Phishing Attack Statistics 2026</Source>: the SentinelOne finding of a 1,265 percent rise in generative AI driven phishing over a year.</li>
                    <li><Source href="https://kaval.chat/blog/misinformation-scam-statistics-india-2026/">Kaval, Misinformation and Online Scam Statistics in India 2026</Source>: phishing as the most prevalent category of cyber incident in India, and the CERT-In figures on phishing domains identified within malicious DNS query analysis.</li>
                    <li><Source href="https://sumsub.com/blog/ai-fake-id-challenge-for-kyc/">Sumsub, AI Fake IDs and the New KYC Risk</Source>: the cost and time now required to generate a document that defeats automated verification.</li>
                    <li><Source href="https://www.duckduckgoose.ai/blog/video-kyc-under-attack-how-deepfakes-enter-remote-verification-flows">DuckDuckGoose, How Deepfakes Bypass Video KYC Verification</Source>: the three stage attack chain of document forging, face swapping and camera feed substitution, and the price range of packaged bypass kits.</li>
                    <li><Source href="https://www.zyphe.com/resources/blog/fake-identity-generator">Zyphe, Synthetic Identity Fraud 2026, How AI Fake IDs Bypass KYC</Source>: the 311 percent growth in synthetic identity fraud, the 8,000 plus liveness bypass attempts at a single financial institution, and the 7 percent preparedness figure among anti fraud professionals.</li>
                    <li><Source href="https://www.techtimes.com/articles/317396/20260529/india-phone-scam-busted-goa-26-arrested-spoofing-us-bank-calls-demand-gift-cards.htm">Tech Times, India Phone Scam Busted in Goa, 26 Arrested for Spoofing US Bank Calls</Source>: the 28 May 2026 Verna Industrial Estate raid, the 145 laptops and 45 phones seized, and the VoIP and caller ID spoofing setup.</li>
                    <li><Source href="https://www.tribuneindia.com/news/india/police-arrest-119-suspects-after-busting-lucknow-based-scam-call-centre-targeting-us-nationals/">The Tribune, Police Arrest 119 Suspects After Busting Lucknow Based Scam Call Centre</Source>: the July 2026 Lucknow operation and the equipment inventory seized.</li>
                    <li><Source href="https://www.forbes.com/sites/steveweisman/2026/03/07/fbiindia-crackdown-exposes-48-million-scam-network/">Forbes, FBI India Crackdown Exposes 48 Million Dollar Scam Network</Source>: the joint FBI and CBI operation, 660 victims, more than 48 million dollars, and three call centre locations raided.</li>
                    <li><Source href="https://ksandk.com/information-technology/the-regulation-of-synthetic-media-in-india-legal-analysis/">King Stubb and Kasiva, The Regulation of Synthetic Media in India</Source>: notification on 10 February 2026, effect from 20 February 2026, the statutory definition of synthetically generated information, labelling with non removable identifiers, and the shift from a 36 hour to a 3 hour takedown window.</li>
                    <li><Source href="https://rnaip.com/regulating-synthetically-generated-information-indias-it-rules-amendment-of-2026/">RNA Technology and IP Attorneys, Regulating Synthetically Generated Information</Source>: the Rule 4(1A) mandatory verification duty, the 3 hour removal obligation on court orders and authorised government intimation, and the 24 hour acknowledgement plus 7 day resolution grievance timelines.</li>
                    <li><Source href="https://www.hlc.com/en/publications/india-introduces-mandatory-labelling-for-ai-and-3hour-takedown-for-illegal-content">HLC, India Introduces Mandatory Labelling for AI and 3 Hour Takedown for Illegal Content</Source>: the labelling and provenance obligations for synthetic audio and visual material.</li>
                    <li><Source href="https://www.digitalstudioindia.com/technology/data-security/india-strengthens-cyber-crime-framework">Digital Studio India, India Strengthens Cyber Crime Framework 2026</Source>: the report and check suspect module on the National Cybercrime Reporting Portal, which accepts deepfake reports alongside URLs, numbers and social handles.</li>
                    <li><Source href="https://cybercrime.gov.in">National Cybercrime Reporting Portal</Source>: the official complaint route, and India national cybercrime helpline, 1930.</li>
                    <li><Source href="https://www.cert-in.org.in">CERT-In</Source>: the national computer emergency response team, which publishes advisories on AI enabled threat vectors.</li>
                    <li><Source href="https://sancharsaathi.gov.in">Sanchar Saathi, Chakshu</Source>: the Department of Telecommunications facility for reporting fraudulent calls and messages.</li>
                </ul>

                <div className="not-prose mt-10 rounded-2xl bg-blue-600 p-7 text-white">
                    <h2 className="text-2xl font-extrabold">AI can fake the message. It cannot fake the check.</h2>
                    <p className="mt-2 text-sm leading-6 text-blue-100">Every case in this guide started with something that looked and sounded real. Check a suspicious number, website, or UPI ID on RakshaAI before you believe it, click it, or pay it.</p>
                    <Link href="/phone-number-checker" className="mt-5 inline-flex rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-700 hover:bg-blue-50">Check for free</Link>
                </div>
            </BlogLayout>
        </>
    )
}
