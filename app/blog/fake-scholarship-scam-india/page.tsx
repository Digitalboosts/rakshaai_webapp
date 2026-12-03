import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import BlogLayout from '@/components/BlogLayout'
import SidebarFakeScholarshipScam from '@/components/blog/SidebarFakeScholarshipScam'
import { blogPostingSchema, breadcrumbListSchema, faqPageSchema, jsonLd, personSchema } from '@/lib/seo/schema'

const title = 'Fake Scholarship Scam India: Students Losing Lakhs to Education Fraud in 2026'
const description = 'Fake PM scholarship SMS, fake education loan approval calls, fake abroad study grants: Indian students lose crores to scholarship fraud every year. Here is how to verify any scholarship is real in 5 minutes.'
const url = 'https://rakshaai.co/blog/fake-scholarship-scam-india'
const image = '/blog/blog52/fake-scholarship-scam-india-hero.jpg'
const publishedAt = '2026-08-19T00:00:00.000Z'

export const metadata: Metadata = {
    title: { absolute: 'Fake Scholarship Scam India 2026: Students Losing Lakhs to Education Fraud | RakshaAI' },
    description,
    keywords: ['fake scholarship scam India 2026', 'fake PM scholarship India', 'education loan fraud India', 'fake study abroad scholarship India', 'NSP scholarship scam India', 'how to verify scholarship India', 'fake AICTE scholarship India'],
    authors: [
        { name: 'Rabinarayan Pradhan', url: 'https://rakshaai.co/author/rabinarayan-pradhan' },
        { name: 'RakshaAI Threat Intelligence Team', url: 'https://rakshaai.co' },
    ],
    alternates: { canonical: url },
    robots: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
    openGraph: {
        title: 'Fake Scholarship India: That "PM Scholarship" SMS Is Almost Always a Scam',
        description: 'August is peak scholarship season, and peak scholarship scam season. Verify any scholarship at scholarships.gov.in. Real scholarships never charge fees. Share with every student.',
        url,
        type: 'article',
        siteName: 'RakshaAI',
        locale: 'en_IN',
        publishedTime: publishedAt,
        modifiedTime: publishedAt,
        authors: ['RakshaAI Threat Intelligence Team', 'Rabinarayan Pradhan'],
        tags: ['Fake Scholarship Scam India', 'Education Loan Fraud', 'NSP Scholarship Scam', 'August 2026'],
        images: [{ url: image, width: 1200, height: 675, alt: 'Fake scholarship scam India 2026, PM scholarship SMS fraud targeting a student and parent' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Fake "PM Scholarship" SMS, Fake NSP Portal, Fake Abroad Grants: 6 Education Scams This August',
        description: 'Real scholarships never charge fees. Verify at scholarships.gov.in. Share with every student and parent in India, scholarship scam season peaks in August.',
        images: [image],
    },
}

const faqs = [
    { question: 'Is the PM scholarship SMS real in India?', answer: 'Most "PM Scholarship" SMS messages from unknown 10-digit numbers are fake. This exact pattern, tiered cash amounts tied to marks with a link to a lookalike portal, has been fact-checked as false as far back as 2018 and continues to circulate every admission season. Legitimate communications about any central scholarship come only through the National Scholarship Portal at scholarships.gov.in or an official institution channel, never through a random SMS. Never pay any fee based on an SMS claiming to offer a government scholarship.' },
    { question: 'What is the National Scholarship Portal (NSP) in India?', answer: 'The NSP at scholarships.gov.in is the official Government of India portal covering more than 140 central and state scholarship schemes, from Class 1 through PhD. In FY 2024-25 alone it disbursed over Rs 8,000 crore to more than 2 crore students. All genuine applications and disbursements happen through this single portal. Scammers build lookalike sites copying its design, so always check the URL is exactly scholarships.gov.in before entering any Aadhaar or bank detail.' },
    { question: 'Do real scholarships charge processing fees in India?', answer: 'Never. Legitimate government scholarships, university scholarships, and most private foundation scholarships do not charge students any processing, registration, or verification fee. Any message or call demanding payment before a scholarship is released, whether it is called a processing fee, GST, courier charge, or verification deposit, is a scam.' },
    { question: 'How do I get an education loan safely in India?', answer: 'Apply directly through nationalised banks such as SBI, Bank of Baroda, or Canara Bank, or use the Vidya Lakshmi portal at vidyalakshmi.co.in, the Government of India’s official education loan and PM Vidyalaxmi scheme portal. Avoid any lender that approaches you first over WhatsApp, demands an upfront fee before disbursing a rupee, or promises approval with no credit check.' },
    { question: 'What should I do if I paid a fake scholarship or education loan processing fee in India?', answer: 'Call the national cybercrime helpline 1930 immediately and file a complaint at cybercrime.gov.in. If you paid by UPI or card, ask your bank to raise a dispute on the transaction right away. Also report the SMS, website, or app at rakshaai.co so other students see the warning before they pay.' },
]

const schemas = [
    blogPostingSchema({
        headline: title,
        description,
        url: '/blog/fake-scholarship-scam-india',
        image,
        datePublished: publishedAt,
        dateModified: publishedAt,
        author: personSchema({ name: 'Rabinarayan Pradhan', jobTitle: 'Cybersecurity Writer', url: '/author/rabinarayan-pradhan', image: '/authors/rabinarayan-pradhan.jpeg', sameAs: ['https://www.linkedin.com/in/rabinarayan-pradhan-14ab9422b/'] }),
        section: 'Education Fraud',
        keywords: ['fake scholarship scam India 2026', 'fake PM scholarship India', 'education loan fraud India', 'NSP scholarship scam India', 'fake AICTE scholarship India'],
        wordCount: 2400,
    }),
    faqPageSchema(faqs),
    breadcrumbListSchema([
        { name: 'Home', url: '/' },
        { name: 'Blog', url: '/blog' },
        { name: 'Fake Scholarship Scam India', url: '/blog/fake-scholarship-scam-india' },
    ]),
]

function Source({ href, children }: { href: string; children: ReactNode }) {
    return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

export default function FakeScholarshipScamIndiaPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />
            <BlogLayout title={title} description={description} publishedAt={publishedAt} lastUpdated={publishedAt} readTime="10 min" author="Rabinarayan Pradhan" authorUrl="/author/rabinarayan-pradhan" primaryTool={{ label: 'Check a scholarship link or loan app before you pay', href: '/website-safety-checker' }} tags={['Fake Scholarship Scam India', 'Education Loan Fraud', 'NSP Scholarship Scam', 'August 2026']} slug="fake-scholarship-scam-india" sidebar={<SidebarFakeScholarshipScam title={title} description={description} />}>
                <div className="not-prose mb-10 overflow-hidden rounded-2xl shadow-lg">
                    <Image src={image} alt="Fake scholarship scam India 2026, PM scholarship SMS fraud targeting a student and parent" width={1200} height={675} className="w-full object-cover" priority />
                </div>

                <p>A mother leans over her son&apos;s shoulder at the kitchen table, both of them staring at the same phone screen. The message reads: <strong>&quot;Congratulations! You have been selected for PM Scholarship 2026. Amount: Rs 50,000. Pay processing fee Rs 2,500 to receive grant.&quot;</strong> Their books and college admission papers are still open on the table. This is the exact shape of a <strong>fake scholarship scam India 2026</strong> incident, and August, when lakhs of Indian students are actively searching for scholarships and education loans to fund the new academic year, is when it happens most.</p>
                <p>The stakes are real on both sides. The National Scholarship Portal disbursed more than Rs 8,000 crore to over 2 crore students across 140-plus schemes in FY 2024-25 alone, a 95 percent jump in applications since 2023. That is exactly the pool of hopeful, financially stretched families that scammers are fishing in, and separately, a Ministry of Minority Affairs evaluation found Rs 144.33 crore had already been siphoned off by fake and partially fake institutions gaming the scholarship system itself.</p>
                <p>This guide covers the six active scholarship and education loan scam formats hitting Indian students right now, with sourced real cases, the exact steps to verify any scholarship offer in five minutes, and what to do if you already paid.</p>

                <div className="not-prose my-8 rounded-2xl border-2 border-red-200 bg-red-50 p-6 dark:border-red-800 dark:bg-red-950/40">
                    <p className="mb-3 text-xs font-bold uppercase tracking-widest text-red-600 dark:text-red-400">If you just received a scholarship or loan message asking for payment</p>
                    <ol className="list-none space-y-2.5">
                        {[
                            'Do not click the link and do not pay anything',
                            'Check the sender: real scholarship bodies do not text from random 10-digit mobile numbers',
                            'Verify the scheme name on scholarships.gov.in before doing anything else',
                            'Never share Aadhaar, bank details, or an OTP to "unlock" a scholarship or loan',
                            'If money is already gone, call 1930 and file at cybercrime.gov.in immediately',
                            'Forward the message to a parent, teacher, or friend before you decide anything',
                        ].map((step, i) => (
                            <li key={step} className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-red-600 text-[11px] font-bold text-white">{i + 1}</span>
                                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{step}</span>
                            </li>
                        ))}
                    </ol>
                </div>

                <h2 id="peak-scam-season">Why Scholarship Season Is Peak Scam Season in India</h2>
                <p>Every August, as Indian colleges begin a new academic year, three things line up at once: students are actively searching for scholarships and education loans, families are under real financial pressure to pay fees, and scammers know both facts. The National Scholarship Portal&apos;s own scale, over 2 crore students and Rs 8,000 crore disbursed in FY 2024-25 across 140-plus schemes, is public knowledge, which gives fraudsters a believable script to imitate: a real portal name, a real scheme name, and a plausible payout amount.</p>
                <p>The fraud is not limited to opportunistic SMS blasts either. India&apos;s Ministry of Minority Affairs commissioned an NCAER evaluation of 1,572 institutions receiving Pre-Matric, Post-Matric, and Merit-cum-Means minority scholarship funds and found 830 of them, more than half, were completely fake, partially fake, or simply non-operational, siphoning off an estimated Rs 144.33 crore. Separately, the National Scholarship Portal itself flagged 6,055 suspicious institutes nationwide, of which 609 were confirmed fake or partially fake after verification. That fraud was severe enough that all three flagship minority scholarship schemes have remained frozen since 2022-23, with only Rs 29 lakh recovered against the Rs 144-crore-plus loss, as reported by ThePrint. In Uttarakhand, a Special Investigation Team is separately probing suspected minority scholarship fraud that could exceed Rs 500 crore, involving fake student admissions, fabricated attendance records, and manipulated academic documents at 17-plus institutions, per The420.in&apos;s reporting.</p>
                <p>None of that institutional-level fraud directly empties a student&apos;s own wallet, but it explains why the ecosystem is now crawling with fake portals, fake institutes, and fake intermediaries, all built on the same trust signal: the National Scholarship Portal name. The individual-facing version of that fraud is what this guide focuses on next.</p>

                <h2 id="six-scam-types">The 6 Scholarship and Education Fraud Types in 2026</h2>
                <p>These are the formats currently active against individual students and parents, not institutions.</p>

                <h3 id="scam-1-fake-pm-scholarship-sms">Scam 1: Fake PM / Government Scholarship SMS</h3>
                <p>A message arrives claiming the student has been &quot;selected&quot; for a scheme like &quot;PM Scholarship 2026,&quot; often with a tiered cash amount based on marks, a fixed rupee figure, and a link to a site that copies government branding. CyberPeace, India&apos;s cyber-safety nonprofit, has documented this exact playbook: viral WhatsApp and SMS messages mimicking official government schemes, using urgency and government-style logos to push victims to bogus lookalike portals that harvest personal data. This is not a new trick either. The Quint fact-checked an almost identical &quot;PM Scholarship&quot; SMS scam back in 2018, complete with tiered payouts of Rs 5,000, Rs 10,000, and Rs 25,000 based on Class 10 and 12 marks, and a fake link to collect personal details. The pattern has simply been recycled every admission season since, with the scheme name and year swapped out.</p>

                <h3 id="scam-2-fake-nsp-clone">Scam 2: Fake NSP Portal Clone</h3>
                <p>A cloned or lookalike site copies the design of scholarships.gov.in closely enough that a student in a hurry cannot tell the difference, then asks for Aadhaar, bank account, and OTP details under the guise of &quot;final verification.&quot; The scale of trust being exploited here is not small: the real NSP has already had to flag 6,055 suspicious institutes and confirm 609 as fake or partially fake through its own verification drive, which shows how much organised fraud is already built around the NSP brand at the institutional level. A cloned front-end aimed at individual applicants follows the exact same logic, borrowing the portal&apos;s credibility to extract data or money directly from a student instead of routing it through a fake institution.</p>

                <h3 id="scam-3-fake-abroad-grant">Scam 3: Fake Study Abroad Grant or Fellowship</h3>
                <p>An email or message claims the student has been shortlisted for a foreign university grant or fellowship, then asks for a &quot;processing,&quot; &quot;visa sponsorship,&quot; or &quot;administrative&quot; fee before the award can be released. Genuine foreign scholarships and fellowships, whether Fulbright, Chevening, Commonwealth, or a university-funded award, are disbursed after admission through the university or the scheme&apos;s own verified portal, and none of them require an upfront fee from the applicant to release an award already granted. Any grant that needs to be paid for before it pays out is not a grant.</p>

                <h3 id="scam-4-easy-education-loan">Scam 4: Easy Education Loan, Processing Fee Fraud</h3>
                <p>A caller or app promises fast, low-document education loan approval, then collects an upfront processing or insurance fee before the loan ever appears. This is one of the best-documented scam categories in India. In June 2023, the CEO of Bengaluru-based edtech firm GeekLurn was arrested for allegedly defrauding nearly 2,000 students of about Rs 18 crore, having taken money from students on the promise of arranging education loans and then misappropriating the sanctioned funds, as reported by Inc42. Separately, a Kerala-based instant loan app network was found to have defrauded victims, students, homemakers, and private employees, of an estimated Rs 70 crore over three years, according to The420.in, using apps distributed outside official app stores, charging over 40 percent interest plus a 10 percent upfront processing fee, and secretly harvesting contacts and photos from victims&apos; phones for later blackmail when repayment became difficult.</p>

                <h3 id="scam-5-fake-aicte-ugc-scholarship">Scam 5: Fake AICTE / UGC Scholarship Notification</h3>
                <p>A message, email, or even a phone call cites AICTE or UGC branding to offer a scholarship, internship stipend, or fee waiver, then asks for payment or personal details. Both regulators have issued direct warnings about exactly this. AICTE published an official notice cautioning students and institutions about fake and fraudulent calls made in its name, and in December 2024 it issued a separate caution notice about edtech companies and their affiliates misusing the AICTE logo to mislead students about internship and training programmes while charging fees. UGC, meanwhile, published a list of 22 fake universities in October 2025 and, in a further notice dated 17 December 2025, named three more self-styled institutions in Delhi, Maharashtra, and Karnataka operating without valid recognition, warning students and parents directly not to take admission there, per Careers360&apos;s reporting.</p>

                <h3 id="scam-6-fake-coaching-scholarship-test">Scam 6: Fake Coaching Centre Scholarship Test</h3>
                <p>A coaching institute advertises a free entrance-cum-scholarship test, builds excitement around a partial fee waiver, then either demands payment to &quot;unlock&quot; the announced scholarship or simply vanishes after collecting enrollment fees. The mechanism is not hypothetical: in Thane, Maharashtra, a coaching institute was accused of duping JEE aspirants of more than Rs 3 crore, collecting fees from students starting January 2024 and then abruptly shutting operations without delivering the promised coaching, reportedly threatening students who demanded refunds, with around 80 identified victims and the true number believed to be higher, according to Deccan Herald&apos;s reporting. A genuine scholarship test never requires payment to receive a result or an award that was already announced as free.</p>

                <div className="not-prose my-8 overflow-hidden rounded-2xl shadow-md">
                    <Image src="/blog/blog52/6-scholarship-scam-types-india.jpg" alt="6 scholarship scam types India 2026, fake PM SMS, fake NSP clone, fake abroad grant, easy education loan, fake AICTE UGC, fake coaching scholarship test" width={900} height={506} className="mx-auto h-auto w-full max-w-2xl" />
                </div>

                <h2 id="how-to-verify">How to Verify Any Scholarship is Real in India</h2>
                <p>Every one of the six scams above fails the same five-minute check.</p>
                <div className="not-prose my-8 rounded-2xl border-2 border-indigo-200 bg-indigo-50 p-6 dark:border-indigo-800 dark:bg-indigo-950/40">
                    <p className="mb-4 text-sm font-bold text-gray-900 dark:text-white">How to verify any scholarship is real in India:</p>
                    <ol className="list-none space-y-2.5">
                        {[
                            'All central government scholarships are listed on the National Scholarship Portal: scholarships.gov.in',
                            'State scholarships are listed on state education department websites, official .gov.in domains only',
                            'Real scholarships never ask for a processing fee, registration fee, or advance payment',
                            'Verify the scholarship by calling the institution or ministry directly using official website numbers, never the number in the message',
                            'AICTE scholarships: verify at aicte-india.org, the official portal only',
                            'UGC scholarships: verify at ugc.gov.in',
                            'Check any scholarship SMS link at rakshaai.co before clicking',
                        ].map((point, i) => (
                            <li key={point} className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[11px] font-bold text-white">{i + 1}</span>
                                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{point}</span>
                            </li>
                        ))}
                    </ol>
                    <p className="mt-4 text-sm font-semibold text-gray-800 dark:text-gray-100">If a scholarship requires payment before disbursement, it is always a scam.</p>
                </div>

                <div className="not-prose my-8 overflow-hidden rounded-2xl shadow-md">
                    <Image src="/blog/blog52/real-scholarships-never-charge-fees.jpg" alt="The one rule about scholarships India, real scholarships never charge fees" width={900} height={506} className="mx-auto h-auto w-full max-w-2xl" />
                </div>

                <h2 id="official-portals">Official Scholarship Portals: Bookmark These</h2>
                <p>Every scam in this guide loses its power the moment a student checks the offer against the actual government source instead of the link in the message.</p>
                <ul>
                    <li><strong>scholarships.gov.in</strong>, the National Scholarship Portal, for every central government scheme.</li>
                    <li><strong>aicte-india.org</strong> then Scholarships, for AICTE schemes.</li>
                    <li><strong>ugc.gov.in</strong> then Scholarships, for UGC fellowships.</li>
                    <li>State education department websites, .gov.in domains only, for state-run scholarships.</li>
                    <li><strong>vidyalakshmi.co.in</strong>, the official Government of India education loan and PM Vidyalaxmi portal.</li>
                    <li>Nationalised bank websites, SBI, Bank of Baroda, Canara Bank, for direct education loan applications.</li>
                </ul>

                <div className="not-prose my-8 overflow-hidden rounded-2xl shadow-md">
                    <Image src="/blog/blog52/official-scholarship-portals-india.jpg" alt="Official scholarship portals India, NSP scholarships.gov.in, AICTE, UGC, Vidya Lakshmi" width={900} height={506} className="mx-auto h-auto w-full max-w-2xl" />
                </div>

                <div className="not-prose my-10 rounded-2xl bg-gradient-to-br from-slate-950 to-indigo-950 p-7 text-white">
                    <h2 id="instagram-reel-script" className="text-2xl font-extrabold">30 Second Instagram Reel Script</h2>
                    <p className="mt-2 text-sm text-indigo-100">Format: warm home lighting for the hook, then quick cuts between the fake SMS, the six-scam grid, and the official portals card.</p>
                    <div className="mt-6 space-y-4 text-sm leading-6">
                        <div><strong className="text-amber-300">0 to 4 seconds, hook:</strong> Close-up of a phone screen: &quot;Congratulations! You have been selected for PM Scholarship 2026. Amount: Rs 50,000. Pay processing fee Rs 2,500 to receive grant.&quot; Voice: &quot;If you got this message this month, stop before you pay a single rupee.&quot;</div>
                        <div><strong className="text-amber-300">4 to 10 seconds:</strong> Cut to a student and parent looking at the phone together, uncertain. Voice: &quot;August is scholarship season in India. It is also scholarship scam season.&quot;</div>
                        <div><strong className="text-amber-300">10 to 18 seconds:</strong> Fast cuts through the six scam tiles, fake SMS, fake NSP clone, fake abroad grant, easy loan, fake AICTE and UGC, fake coaching test. Voice: &quot;Fake SMS. Cloned portals. Fake loan apps. Fake AICTE calls. They all use one trick.&quot;</div>
                        <div><strong className="text-amber-300">18 to 24 seconds:</strong> Show the bold &quot;REAL SCHOLARSHIPS NEVER CHARGE FEES&quot; card. Voice: &quot;No real scholarship in India ever asks you to pay before it pays you.&quot;</div>
                        <div><strong className="text-amber-300">24 to 30 seconds, CTA:</strong> Show the official portals reference card, then the RakshaAI logo. Voice: &quot;Verify every scholarship at scholarships.gov.in. Save this and send it to every student you know.&quot;</div>
                    </div>
                    <p className="mt-5 text-xs text-indigo-200"><strong>On-screen caption:</strong> No real scholarship ever charges a fee. Verify at scholarships.gov.in.</p>
                </div>

                <h2 id="frequently-asked-questions">Frequently Asked Questions</h2>
                {faqs.map((faq) => <div key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}

                <h2 id="sources-and-credits">Sources and Credits</h2>
                <ul>
                    <li><Source href="https://cyberpeace.org/resources/blogs/fact-check-viral-pm-scheme-scam-and-the-growing-menace-of-fake-government-offers">CyberPeace, Fact Check: Viral PM Scheme Scam and the Growing Menace of Fake Government Offers</Source>: documentation of viral WhatsApp and SMS messages mimicking official government scholarship and welfare schemes to harvest personal data.</li>
                    <li><Source href="https://www.thequint.com/news/webqoof/no-pm-scholarship-scheme-is-not-for-class-10-and-12-students">The Quint WebQoof, No, PM&apos;s Scholarship Scheme is Not for Class 10 and 12 Students</Source>: the original fact-check of the tiered Rs 5,000 to Rs 25,000 fake PM Scholarship SMS scam, still recycled every admission season.</li>
                    <li><Source href="https://theprint.in/india/education/govts-minority-scholarship-scheme-frozen-3-yrs-as-probe-into-fraud-meanders-students-pay-price/2877988/">ThePrint, Govt&apos;s Minority Scholarship Scheme Frozen 3 Years as Probe Into Fraud Meanders</Source>: the NCAER evaluation finding Rs 144.33 crore lost across 830 fake or partially fake institutions of 1,572 assessed, NSP flagging 6,055 suspicious institutes with 609 confirmed fake, and 193 FIRs recovering only Rs 29 lakh.</li>
                    <li><Source href="https://the420.in/uttarakhand-sit-minority-scholarship-fraud-investigation/">The420.in, Uttarakhand Scholarship Scam, Digital Verification Probe in Rs 500 Crore Fraud</Source>: the Uttarakhand SIT investigation into suspected minority scholarship fraud exceeding Rs 500 crore via fake admissions and fabricated attendance records.</li>
                    <li><Source href="https://the420.in/kerala-loan-app-scam-rs70-crore-students-homemakers-hit/">The420.in, Kerala Loan App Scam, Students and Homemakers Worst Hit as Rs 70 Crore Fraud Exposed</Source>: the Kerala instant loan app network defrauding students, homemakers, and private employees of an estimated Rs 70 crore over three years.</li>
                    <li><Source href="https://inc42.com/buzz/geeklurn-accused-defrauding-2000-students-inr-18-cr-ceo-arrested/">Inc42, Bengaluru-Based GeekLurn Accused of Defrauding 2,000 Students With INR 18 Cr, CEO Arrested</Source>: the June 2023 arrest of the GeekLurn CEO over an alleged education loan fraud affecting nearly 2,000 students.</li>
                    <li><Source href="https://aicte-india.org/content/notice-regarding-receiving-fake-and-fraud-call-aicte">AICTE, Notice Regarding Receiving Fake and Fraud Call from AICTE</Source>: AICTE&apos;s official warning that it uses only its own domain for communication, alongside its December 2024 caution notice on edtech companies misusing the AICTE logo to charge students fees.</li>
                    <li><Source href="https://news.careers360.com/ugc-warns-students-about-3-self-styled-fake-institutions-delhi-maharashtra-karnataka-degree-not-valid-aicte-act">Careers360, UGC Warns Students About 3 Self-Styled Fake Institutions</Source>: UGC&apos;s October 2025 list of 22 fake universities and its 17 December 2025 notice naming three further unrecognised institutions in Delhi, Maharashtra, and Karnataka.</li>
                    <li><Source href="https://www.deccanherald.com/india/maharashtra/coaching-institute-dupes-jee-students-of-rs-3-crore-in-thane-city-8-officials-booked-3344911">Deccan Herald, Coaching Institute Dupes JEE Students of Rs 3 Crore in Thane City</Source>: the Thane coaching institute fraud affecting roughly 80 identified JEE aspirants who paid fees before the institute shut down.</li>
                    <li><Source href="https://www.buddy4study.com/article/national-scholarship-portal">Buddy4Study, National Scholarship Portal (NSP) 2026</Source>: NSP disbursement data showing over 2 crore students benefited and Rs 8,000 crore disbursed in FY 2024-25 across 140-plus schemes, a 95 percent rise in applications since 2023.</li>
                    <li><Source href="https://scholarships.gov.in">National Scholarship Portal</Source>: the official Government of India scholarship application and verification portal.</li>
                    <li><Source href="https://www.vidyalakshmi.co.in">Vidya Lakshmi Portal</Source>: the official Government of India education loan and PM Vidyalaxmi scheme portal.</li>
                    <li><Source href="https://cybercrime.gov.in">National Cybercrime Reporting Portal</Source>: the official complaint portal and India&apos;s national cybercrime helpline, 1930.</li>
                </ul>

                <div className="not-prose mt-10 rounded-2xl bg-indigo-600 p-7 text-white">
                    <h2 className="text-2xl font-extrabold">Verify before you pay a single rupee</h2>
                    <p className="mt-2 text-sm leading-6 text-indigo-100">Every fake scholarship and loan scam in this guide starts with one link or one call. Check a suspicious website, phone number, or UPI ID on RakshaAI before you click, apply, or pay.</p>
                    <Link href="/website-safety-checker" className="mt-5 inline-flex rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-700 hover:bg-indigo-50">Check for free</Link>
                </div>
            </BlogLayout>
        </>
    )
}
