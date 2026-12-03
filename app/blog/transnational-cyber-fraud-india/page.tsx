import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import BlogLayout from '@/components/BlogLayout'
import SidebarTransnationalFraud from '@/components/blog/SidebarTransnationalFraud'
import { blogPostingSchema, breadcrumbListSchema, faqPageSchema, itemListSchema, jsonLd, personSchema } from '@/lib/seo/schema'

const title = 'Transnational Cyber Fraud India: How Southeast Asian Scam Compounds Target You'
const description = 'More than half the cyber fraud aimed at Indians in 2025 was run out of scam compounds in Cambodia, Myanmar and Laos, staffed in part by trafficked Indians. Here is how the model works and how to protect yourself.'
const url = 'https://rakshaai.co/blog/transnational-cyber-fraud-india'
const image = '/blog/blog59/transnational-cyber-fraud-india-hero.jpg'
const publishedAt = '2026-09-01T00:00:00.000Z'

export const metadata: Metadata = {
    title: { absolute: 'How Southeast Asian Scam Compounds Are Targeting India in 2026 | RakshaAI' },
    description: 'MHA and I4C assessments place over half of the cyber fraud targeting Indians in 2025 inside scam compounds in Cambodia, Myanmar and Laos. How they recruit, how they operate, and how to protect yourself.',
    keywords: ['transnational cyber fraud India 2026', 'Cambodia scam compound India', 'Myanmar scam India', 'overseas cyber fraud India 2026', 'fake job Cambodia India', 'scam compound Southeast Asia India', 'MHA I4C transnational fraud India', 'Indian trafficking cyber scam', 'cyber slavery India'],
    authors: [
        { name: 'Rabinarayan Pradhan', url: 'https://rakshaai.co/author/rabinarayan-pradhan' },
        { name: 'RakshaAI Threat Intelligence Team', url: 'https://rakshaai.co' },
    ],
    alternates: { canonical: url },
    robots: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
    openGraph: {
        title: 'Over Half of India\'s Cyber Fraud Now Comes From Cambodia, Myanmar and Laos',
        description: 'Cambodian police walked reporters through a compound in Kampot containing a fake Indian police station, a CBI emblem and Greater Mumbai Police posters. This is where the digital arrest call comes from.',
        url,
        type: 'article',
        siteName: 'RakshaAI',
        locale: 'en_IN',
        publishedTime: publishedAt,
        modifiedTime: publishedAt,
        authors: ['RakshaAI Threat Intelligence Team', 'Rabinarayan Pradhan'],
        tags: ['Transnational Cyber Fraud India', 'Scam Compound Southeast Asia', 'Cyber Slavery India', 'Digital Arrest India', 'September 2026'],
        images: [{ url: image, width: 1200, height: 630, alt: 'Transnational cyber fraud India 2026, Southeast Asian scam compound Cambodia Myanmar Laos' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'The Officer Fake Arresting You on Video Call Is Sitting in a Compound in Cambodia',
        description: 'Over half of India\'s cyber fraud is run from Southeast Asian compounds, some of it by trafficked Indians. How they recruit, operate, and use your breached data.',
        images: [image],
    },
}

const faqs = [
    { question: 'How much of India\'s cyber fraud originates from abroad?', answer: 'Ministry of Home Affairs and I4C assessments reported through 2025 and 2026 place more than half of the cyber fraud targeting Indians inside scam compounds in Southeast Asia, principally Cambodia, Myanmar and Laos, with Vietnam and Thailand also featuring. A narrower I4C figure cited for digital arrest fraud specifically puts nearly 46 percent of those operations in the same three countries. Indian intelligence assessments referenced in policy briefings identified roughly 45 scam centres in Cambodia, five in Laos and one in Myanmar as active against Indian targets. The financial scale on the Indian side is in the same order. MHA data showed cyber fraud losses of about Rs 22,495 crore in 2025 against roughly 2.81 million reported cases, up from about 2.26 million cases the year before, and the National Human Rights Commission has cited a six year cumulative loss figure of Rs 52,976 crore. These operations are industrialised. Digital arrest calls, fake investment platforms, romance approaches and task scams all come off the same floors.' },
    { question: 'What is a scam compound in Southeast Asia and how does it target India?', answer: 'A scam compound is a large, guarded facility, often a converted casino, hotel or purpose built office park, usually sited near a border where law enforcement is weak or absent. Cambodia, Myanmar and Laos host the largest concentrations. KK Park in Myanmar, raided by the Myanmar military on 21 October 2025, runs to roughly 250 buildings. Inside, workers sit at rows of computers running fraud shifts against foreign targets under quotas. The India facing floors use Indian language scripts, Indian SIM cards and Indian personal data bought from breach markets, which is what makes the calls convincing. In February 2026 Cambodian authorities took reporters through a compound in Kampot that contained a fake Indian police station set built for video calls, boards carrying the Central Bureau of Investigation emblem, Greater Mumbai Police posters and portraits of Mahatma Gandhi and B R Ambedkar, all props for defrauding Indians through digital arrest scripts. Many of the workers on those floors were themselves trafficked and are working under threat.' },
    { question: 'Are Indians being trafficked into scam compounds?', answer: 'Yes, and the numbers are now on the parliamentary record. In December 2025 the government told Parliament that more than 6,700 Indians had been rescued from fake job rackets in Cambodia, Myanmar and Lao PDR, and that 16,127 complaints had been received from Indian nationals abroad between 1 January 2024 and 30 November 2025. A separate figure put at 6,998 covers Indian nationals rescued between 2022 and 2025. The pattern documented by the NIA and the CBI is consistent. IT literate young Indians answer social media advertisements for data entry or customer support work in Thailand, Cambodia, Laos or Dubai, are moved onward across a land border, have their passports seized on arrival, and are then forced to run fraud against other Indians. The NIA chargesheet filed in May 2026 in a Cambodia linked case records a rate of 2,000 to 3,000 US dollars paid per youth sold to a fake company, and describes electric shocks, forced confinement and denial of food and water for those who refused to work. If you or someone you know has received such an offer, report it to the MEA through madad.gov.in or call the MEA 24x7 helpline on 1800 118 797.' },
    { question: 'Why do scam callers from abroad know my personal details?', answer: 'Because your details were sold before the call was made. Indian identity data, PAN and Aadhaar numbers, mobile numbers, addresses, bank and employer details, circulates in bulk on dark web marketplaces and Telegram channels, sourced from breaches at utilities, lenders, brokers and app developers. A compound worker opens a spreadsheet, and the person on the other end hears their own PAN read back to them and concludes the caller must be official. That inference is the entire trick. Knowing your real details proves only that someone bought a database. No genuine Indian police officer, tax officer or bank official establishes their identity by reciting your data at you over an unsolicited call. Treat a caller who recites correct personal details and then asks for money, an OTP or a screen share as more dangerous, not more credible.' },
    { question: 'What is India doing to shut down these cross border scam operations?', answer: 'Several things at once, with uneven results. On repatriation, the MEA and the Indian Air Force brought roughly 1,500 Indians home via Thailand from Myanmar scam centres in the year to late 2025, including 270 flown into Hindon Air Base in early November 2025 and 125 more on 20 November 2025. On prosecution, the NIA chargesheeted five accused in a Cambodia linked trafficking case in May 2026 and raided further locations in Bihar, Uttar Pradesh and Delhi in July 2026, while the CBI has run searches under Operation Chakra V across Delhi NCR, Haryana, Rajasthan, Gujarat, Kerala and West Bengal. On infrastructure, I4C and MHA have blocked 83,668 WhatsApp accounts, 3,962 Skype IDs, about 7.81 lakh SIM cards and more than 2 lakh IMEI numbers linked to these operations, and in 2025 alone 1.2 million SIM cards were deactivated, 1.33 million mule accounts frozen and Rs 5,489 crore recovered. Host countries have moved too, with Myanmar\'s military clearing KK Park in October 2025 and Cambodia sealing around 190 locations by February 2026. The weak link is domestic follow through. Of roughly 2.81 million complaints in 2025, only 55,484 became FIRs, under two percent.' },
    { question: 'Is a digital arrest call from abroad different from a local one?', answer: 'Operationally yes, practically no. A compound run call has better production values, since it is delivered from a built set with a uniform, a backdrop and a fake police station, on a script tested across thousands of calls, often with a supervisor listening. It may also route through an Indian number, because Indian SIM cards are trafficked into these compounds precisely so the caller ID looks domestic. None of that changes what you do. There is no provision in Indian law for arrest, custody or interrogation over a video call. No agency freezes your money into a verification account. The defence is identical whether the caller is in Jamtara or Myawaddy: end the call, do not transfer anything, do not stay on video, call 1930, and file at cybercrime.gov.in. Our digital arrest guide covers the script line by line.' },
    { question: 'How do I check whether an overseas job offer is genuine?', answer: 'Start at emigrate.gov.in, the Ministry of External Affairs emigration portal, and confirm that the recruiting agent holds a valid registration certificate and that the foreign employer is registered. A genuine overseas employer produces a written contract with a named company, a registered address, a defined role and a visa appropriate to employment. Three signals should end the conversation on their own. First, an entire hiring process conducted on WhatsApp or Telegram with no video interview, no company email domain and no office. Second, travel on a tourist visa or a visa on arrival for what is described as a salaried job, which is the mechanism used to move victims across the Thai and Cambodian borders. Third, any request that you pay the agent, or that you fly first and sign later. Before departure, leave a copy of the passport, ticket, offer letter and agent details with two people at home and agree a daily check in. Our job scam guide covers the domestic versions of the same pitch.' },
]

const compoundStages = [
    { name: 'Recruit', description: 'A social media or Telegram advertisement offers data entry or customer support work in Thailand, Cambodia, Laos or Dubai at a salary well above the Indian market rate, placed by a sub agent or travel agent operating inside India.' },
    { name: 'Move', description: 'The victim flies out on a tourist visa or a visa on arrival, is received by a handler, and is driven across a land border into a jurisdiction where the Indian mission has limited reach.' },
    { name: 'Trap', description: 'The passport is confiscated on arrival, a debt is declared for travel and accommodation, and the victim is placed inside a guarded compound. Refusal is met with confinement, beatings or electric shocks on the record of NIA investigations.' },
    { name: 'Operate', description: 'The worker is assigned a script, a target country and a daily quota, and runs digital arrest, investment, romance or task fraud in Indian languages against Indian victims, using Indian SIM cards and purchased identity data.' },
    { name: 'Collect', description: 'Victim money lands in Indian mule accounts and shell company accounts, is fragmented across hundreds of beneficiaries, and is pulled out through cash withdrawals, payment gateways and bulk note deposits.' },
    { name: 'Launder', description: 'The proceeds are converted into stablecoins and layered through wallets and underground banking channels across multiple jurisdictions, which is where the Indian trail usually goes cold.' },
]

const protectSteps = [
    { name: 'Verify any overseas job offer at emigrate.gov.in before accepting', description: 'The MEA emigration portal is where you confirm that a recruiting agent is registered and that the foreign employer exists. An unregistered agent is the single strongest predictor of a trafficking route.' },
    { name: 'Never travel abroad for a job offered entirely over WhatsApp or Telegram', description: 'No video interview, no company email domain, no office address and no written contract means there is no employer. A tourist visa for a salaried job is trafficking paperwork, not a shortcut.' },
    { name: 'Recognise the shape of the script rather than the accent of the caller', description: 'Urgency plus authority plus secrecy is a scam in every language and from every country code. The compound calls are better produced than local ones, which makes the shape more useful than the polish.' },
    { name: 'Treat correct personal details as proof of a data breach, not of legitimacy', description: 'These operations buy Indian PAN, Aadhaar, phone and address data in bulk. A caller reciting your real details has told you only that someone sold your record.' },
    { name: 'Remember that digital arrest, investment fraud and romance scams share one factory', description: 'The same compounds run all of them off the same floors. If you can recognise one pattern you can recognise the rest, because they are variations of a single trust and pressure sequence.' },
    { name: 'Check any unknown number before you engage with it', description: 'Compound linked numbers are increasingly reported and flagged. Checking a number at rakshaai.co before you call back costs nothing and breaks the urgency the script depends on.' },
    { name: 'If you suspect a cross border scam, call 1930 and report to the MEA as well', description: 'Call 1930 and file at cybercrime.gov.in for the money. If a person is involved, file a distress report at madad.gov.in or call the MEA 24x7 helpline on 1800 118 797 for the person.' },
]

const rescueSteps = [
    { name: 'Call the MEA 24x7 helpline immediately on 1800 118 797', description: 'Toll free from India. The Overseas Workers Resource Centre helpline on 1800 11 3090 is the second route. Say clearly that the person is held in a scam compound and cannot leave.' },
    { name: 'File a distress report at madad.gov.in', description: 'MADAD is the MEA consular grievance system that routes the case to the Indian mission with jurisdiction. Register it in the family member\'s name and keep the reference number.' },
    { name: 'Contact the Indian mission in the country directly', description: 'The embassies in Phnom Penh, Yangon, Vientiane and Bangkok have run repatriations from these compounds and publish emergency numbers. Send the passport copy and the last known location.' },
    { name: 'File an FIR at the local police station as trafficking, not as a job dispute', description: 'Insist that it is recorded as human trafficking for cyber crime. The relevant provisions are BNS Section 143 on trafficking of persons with BNS Section 146 on bonded labour, alongside the Emigration Act where an unregistered agent was involved.' },
    { name: 'Save every trace before you report', description: 'The agent\'s phone number and chats, the advertisement, the offer letter, the ticket, the passport copy, the last known location and any photograph of the building. Investigators build the network from the agent, not from the compound.' },
    { name: 'Report the recruiting agent separately', description: 'File at cybercrime.gov.in and with the state police cyber cell naming the agent. The CBI and NIA cases that have produced arrests were built on the India side of the chain, which is the side Indian agencies can actually reach.' },
]

const schemas = [
    blogPostingSchema({
        headline: 'Transnational Cyber Fraud India 2026: How Southeast Asian Scam Compounds Target You',
        description: 'Over half of the cyber fraud targeting Indians originates from compounds in Cambodia, Myanmar and Laos. How they recruit Indian workers, run scripts against Indian victims, and launder money across borders.',
        url: '/blog/transnational-cyber-fraud-india',
        image,
        datePublished: publishedAt,
        dateModified: publishedAt,
        author: personSchema({ name: 'Rabinarayan Pradhan', jobTitle: 'Cybersecurity Writer', url: '/author/rabinarayan-pradhan', image: '/authors/rabinarayan-pradhan.jpeg', sameAs: ['https://www.linkedin.com/in/rabinarayan-pradhan-14ab9422b/'] }),
        section: 'Cybercrime India',
        keywords: ['transnational cyber fraud India 2026', 'Cambodia scam compound India', 'Myanmar scam India', 'overseas cyber fraud India 2026', 'fake job Cambodia India', 'scam compound Southeast Asia India', 'MHA I4C transnational fraud India', 'Indian trafficking cyber scam'],
        wordCount: 3200,
    }),
    itemListSchema({
        name: 'How a Southeast Asian scam compound operates against India',
        description: 'The six stage model behind transnational cyber fraud targeting India, from recruitment through a fake overseas job to laundering the proceeds through crypto.',
        url: '/blog/transnational-cyber-fraud-india#compound-model',
        items: compoundStages,
    }),
    itemListSchema({
        name: 'How to protect yourself from cross border scam operations targeting India',
        description: 'Seven defences against transnational cyber fraud, covering overseas job verification at emigrate.gov.in, script recognition, breached data, number checks and the reporting route.',
        url: '/blog/transnational-cyber-fraud-india#how-to-protect',
        items: protectSteps,
    }),
    itemListSchema({
        name: 'What to do if someone you know was recruited into an overseas scam compound',
        description: 'The response sequence for a suspected cyber slavery case, from the MEA 24x7 helpline and the MADAD portal through the Indian mission, the trafficking FIR and the agent complaint.',
        url: '/blog/transnational-cyber-fraud-india#someone-recruited',
        items: rescueSteps,
    }),
    faqPageSchema(faqs),
    breadcrumbListSchema([
        { name: 'Home', url: '/' },
        { name: 'Blog', url: '/blog' },
        { name: 'Transnational Cyber Fraud India', url: '/blog/transnational-cyber-fraud-india' },
    ]),
]

function Source({ href, children }: { href: string; children: ReactNode }) {
    return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

function CaseCard({ label, headline, meta }: { label: string; headline: string; meta: string[] }) {
    return (
        <div className="not-prose my-7 overflow-hidden rounded-2xl border-2 border-red-200 dark:border-red-900">
            <div className="flex flex-col gap-1 bg-gradient-to-r from-red-700 to-slate-900 px-5 py-4 text-white sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-red-200">{label}</p>
                <p className="text-base font-extrabold leading-tight sm:text-right">{headline}</p>
            </div>
            <dl className="grid grid-cols-1 gap-x-6 gap-y-2 bg-red-50 px-5 py-4 sm:grid-cols-2 dark:bg-red-950/30">
                {meta.map((row) => {
                    const [key, ...rest] = row.split(': ')
                    return (
                        <div key={row} className="flex gap-2 text-xs">
                            <dt className="min-w-[86px] font-bold uppercase tracking-wide text-red-700 dark:text-red-400">{key}</dt>
                            <dd className="text-gray-800 dark:text-gray-200">{rest.join(': ')}</dd>
                        </div>
                    )
                })}
            </dl>
        </div>
    )
}

const stageColors = [
    'from-sky-600 to-sky-800',
    'from-cyan-600 to-teal-800',
    'from-amber-600 to-orange-800',
    'from-red-600 to-red-800',
    'from-rose-700 to-rose-900',
    'from-purple-700 to-slate-900',
]

export default function TransnationalCyberFraudIndiaPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />
            <BlogLayout title={title} description="More than half the cyber fraud aimed at Indians is now run from fortified compounds in Cambodia, Myanmar and Laos, partly by trafficked Indians. Here is the model, the money trail, and how to protect yourself and your family." publishedAt={publishedAt} lastUpdated={publishedAt} readTime="13 min" author="Rabinarayan Pradhan" authorUrl="/author/rabinarayan-pradhan" primaryTool={{ label: 'Check an unknown caller number before you call it back', href: '/phone-number-checker' }} tags={['Transnational Cyber Fraud India', 'Scam Compound Southeast Asia', 'Cyber Slavery India', 'Digital Arrest India']} slug="transnational-cyber-fraud-india" sidebar={<SidebarTransnationalFraud title={title} description={description} />}>
                <div className="not-prose mb-10 overflow-hidden rounded-2xl shadow-lg">
                    <Image src={image} alt="Transnational cyber fraud India 2026, Southeast Asian scam compound Cambodia Myanmar Laos" width={1200} height={630} className="w-full object-cover" priority />
                </div>

                <p>In February 2026, Cambodian officials walked a group of reporters through a raided compound in Kampot province. Inside they found rows of computer stations, desks covered in printed instructions for scamming victims, and studio booths built for phone calls. In one room there was a fake Indian police station. Boards carried the emblem of the Central Bureau of Investigation. Posters of the Greater Mumbai Police were fixed to the walls. Portraits of Mahatma Gandhi and B R Ambedkar hung behind the desk, positioned so they would sit in frame on a video call.</p>
                <p>That room is the answer to a question thousands of Indian families have asked after losing money. The officer looked real, the office looked real, the seal looked real. It was a set, built four thousand kilometres away, by people whose full time job is defrauding Indians.</p>
                <p><strong>Overseas cyber fraud India 2026</strong> is no longer a fringe category. Ministry of Home Affairs and I4C assessments now place more than half of the cyber fraud targeting Indians inside high security compounds in Cambodia, Myanmar and Laos, with Vietnam and Thailand also in the picture. This guide covers the scale, the compound model stage by stage, the recruitment pipeline that pulls Indian youth into those buildings, the money trail out, and the two defences that matter most: verifying an overseas job before anyone flies, and recognising the script before you transfer anything.</p>

                <div className="not-prose my-8 rounded-2xl border-2 border-red-200 bg-red-50 p-6 dark:border-red-800 dark:bg-red-950/40">
                    <p className="mb-3 text-xs font-bold uppercase tracking-widest text-red-700 dark:text-red-400">The 60 second version</p>
                    <ol className="list-none space-y-2.5">
                        {[
                            'More than half of India\'s cyber fraud in 2025 was run from compounds in Cambodia, Myanmar and Laos',
                            'The same buildings run digital arrest, investment fraud, romance scams and task scams',
                            'Many of the workers are trafficked Indians, recruited with fake data entry jobs in Thailand or Dubai',
                            'They know your PAN and address because Indian breach data is bought in bulk, not because they are officials',
                            'Verify any overseas job at emigrate.gov.in before anyone books a ticket',
                            'If money has moved, call 1930 the same hour and file at cybercrime.gov.in',
                            'If a person is trapped, call the MEA on 1800 118 797 and file at madad.gov.in',
                        ].map((step, i) => (
                            <li key={step} className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-red-600 text-[11px] font-bold text-white">{i + 1}</span>
                                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{step}</span>
                            </li>
                        ))}
                    </ol>
                </div>

                <h2 id="the-scale">The Scale, Over Half of Indian Cyber Fraud Now Originates Abroad</h2>
                <p>The <strong>MHA I4C transnational fraud India</strong> picture has changed shape in two years. Cyber fraud used to be described in India as a problem of specific domestic districts, and that framing produced a whole genre of reporting about Jamtara and Mewat. It is now, in volume terms, largely a foreign run industry aimed at India from outside it.</p>
                <p>Ministry of Home Affairs assessments reported through 2025 and 2026 place more than half of the cyber frauds targeting Indians in 2025 inside high security compounds in Cambodia, Myanmar, Laos, Vietnam and Thailand, operated under handlers with Chinese syndicate links. A narrower I4C figure, cited specifically for digital arrest fraud, puts nearly 46 percent of those operations in Cambodia, Myanmar and Laos alone. Indian intelligence assessments referenced in policy briefings identified roughly 45 scam centres in Cambodia, five in Laos and one in Myanmar as active against Indian targets.</p>
                <p>The Indian loss side matches. MHA figures put cyber fraud losses at about Rs 22,495 crore in 2025 across roughly 2.81 million reported cases, up from about 2.26 million cases in 2024, a rise of around 24 percent. The National Human Rights Commission has cited a six year cumulative figure of Rs 52,976 crore. Set against that, the enforcement conversion is the number that should worry you most: of roughly 2.81 million complaints in 2025, only 55,484 became FIRs, under two percent.</p>
                <p>Zoom out one level and the regional total dwarfs the Indian one. A United Nations Office on Drugs and Crime report released in July 2026 estimated that victims across East Asia, Southeast Asia, Australia and New Zealand lost between 88.3 billion and 114.1 billion US dollars to transnational online scams in 2025, at least three times the 18 to 37 billion dollar range estimated for 2023. UNODC described organised crime in the region as moving away from fragmented local syndicates and towards an integrated, transnational and technologically sophisticated criminal economy. India is one of the largest single victim pools inside that economy.</p>

                <CaseCard
                    label="Documented case, February 2026"
                    headline="A fake Indian police station inside a Cambodian compound"
                    meta={[
                        'Location: Kampot province, Cambodia',
                        'Found inside: CBI emblem boards, Greater Mumbai Police posters, Gandhi and Ambedkar portraits',
                        'Purpose: video call sets for digital arrest scripts aimed at Indian victims',
                        'Crackdown scale: about 190 locations sealed, 173 arrested, roughly 11,000 workers deported',
                        'Also recovered: printed scripts instructing workers on how to defraud Thai victims',
                        'Reported by: Reuters and Indian outlets during a supervised media visit',
                    ]}
                />

                <h2 id="compound-model">How the Scam Compound Model Works</h2>
                <p>A <strong>scam compound Southeast Asia India</strong> operation is not a gang. It is a factory with a hiring pipeline, a supply chain, shift supervisors, performance quotas and a treasury function. Understanding it as a business is what makes the defences obvious, because every stage has a point where an outsider can break the chain.</p>
                <p>The model runs in six stages. The first three build the workforce. The last three extract and move the money.</p>

                <div className="not-prose my-8 overflow-hidden rounded-2xl border-2 border-slate-200 bg-slate-900 p-5 dark:border-slate-700 sm:p-7">
                    <p className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-red-400">How a compound operates against India</p>
                    <p className="mb-6 text-sm text-slate-300">Recruitment to laundering, the six stages behind transnational cyber fraud targeting India</p>
                    <ol className="space-y-3">
                        {compoundStages.map((stage, i) => (
                            <li key={stage.name} className={`rounded-xl bg-gradient-to-r ${stageColors[i]} p-4 text-white`}>
                                <p className="mb-1 flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide">
                                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/25 text-[11px]">{i + 1}</span>
                                    {stage.name}
                                </p>
                                <p className="text-xs leading-relaxed text-white/90">{stage.description}</p>
                            </li>
                        ))}
                    </ol>
                </div>

                <h3 id="recruitment-trap">The Recruitment Trap, Fake Jobs in Thailand, Cambodia and Dubai</h3>
                <p>The <strong>fake job Cambodia India</strong> pitch is deliberately unremarkable. An advertisement appears on Facebook, Instagram or Telegram, or comes through a sub agent or travel agent operating inside India, offering data entry, customer support or a back office role in Thailand, Cambodia, Laos or Dubai. The salary is well above the Indian market rate for the same work but not absurd. The employer sounds like a BPO. The process is fast, friendly and entirely on chat.</p>
                <p>The target profile is specific. These operations want English speaking, computer literate young Indians, which is why the MEA has repeatedly warned that IT skilled graduates are the group being duped in the name of lucrative data entry jobs in Thailand, through social media advertisements and through Dubai based and India based agents. The skill that makes someone employable in an Indian BPO is the same skill the compound is buying.</p>
                <p>Travel is where the trap closes. The victim flies out on a tourist visa or a visa on arrival, is received by a handler, and is then driven across a land border into Myanmar, Cambodia or Laos, into a jurisdiction where the Indian mission has limited reach and local enforcement is compromised or absent. Nothing about that journey looks like employment paperwork, and that is precisely the point at which a family member reading this guide could have stopped it.</p>

                <CaseCard
                    label="Chargesheeted case, May 2026"
                    headline="NIA names five in a Cambodia cyber slavery trafficking network"
                    meta={[
                        'Alleged kingpin: Anand Kumar Singh alias Munna Singh, absconding',
                        'Co-accused: Abhay Nath Dubey, Abhiranjan Kumar, Rohit Yadav, Prahlad Kumar Singh',
                        'Rate: 2,000 to 3,000 US dollars charged per youth sold to a fake company',
                        'Method: recruitment through sub agents and travel agents inside India',
                        'On arrival: passports seized, victims forced to work for scam companies',
                        'Punishment for refusal: electric shocks, forced confinement, denial of food and water',
                        'Arrests: three accused held in February 2026 on arrival in Delhi from Cambodia',
                        'Follow up: NIA raided six locations in Bihar, Uttar Pradesh and Delhi in July 2026',
                    ]}
                />

                <h3 id="inside-the-compound">Inside the Compound, Forced to Run Scams Under Threat</h3>
                <p>The compounds are large. KK Park in Myanmar, on the Thai border near Myawaddy, runs to roughly 250 buildings including warehouses and call centres, and has been used for illegal gambling, fake investment and romance fraud. When the Myanmar military cleared it on 21 October 2025 it detained 2,198 people, among them 445 women, 1,645 men and 98 security guards, and seized 30 Starlink satellite terminals. That figure understates the connectivity: satellite imagery and drone photography had shown close to 80 dishes on the roof of a single building, and SpaceX separately disabled more than 2,500 Starlink devices tied to scam operations in Myanmar in October 2025.</p>
                <p>What life inside looks like is now documented from multiple directions. Rescued workers describe passport confiscation on arrival, a manufactured debt for travel and accommodation, 14 hour shifts, quotas, and punishment cells. The NIA case record describes electric shocks, confinement and withholding of food and water. Investigators have also documented cases in which trafficked Indians were forced to call their own families in India to demand ransom money for their release, which turns the victim into another revenue line.</p>
                <p><strong>Indian trafficking cyber scam</strong> cases therefore produce a genuinely difficult category of person: someone who is simultaneously a trafficking victim and, on paper, a participant in fraud against other Indians. The Indian state has largely treated them as victims for repatriation purposes, which is the correct call, and the prosecutions have concentrated on the recruiters and the money handlers on the India side of the chain.</p>

                <h3 id="the-scripts">The Scripts They Use, Why These Calls Sound So Convincing</h3>
                <p>Three things make a compound call more convincing than a local one, and none of them is intelligence.</p>
                <p>The first is production. The caller is working from a built set, in uniform, with a backdrop, on a script refined across thousands of attempts, often with a supervisor listening in. The Kampot compound had studio booths for calls and a fake Indian police station. This is theatre with a budget.</p>
                <p>The second is data. Indian identity data circulates in bulk on dark web markets and Telegram channels, sourced from breaches at utilities, lenders, brokers and app developers. The worker opens a record, reads your name, PAN and address back to you, and you conclude that only an official could know that. Our <Link href="/blog/dark-web-india">dark web India guide</Link> covers how those markets are priced and structured, and the <Link href="/blog/pan-card-fraud-india">PAN card fraud guide</Link> covers what happens to those documents afterwards.</p>
                <p>The third is infrastructure. Indian SIM cards are trafficked into these compounds so that caller ID reads as a domestic number, which is why India deactivated 1.2 million SIM cards in 2025 and why I4C and MHA have blocked about 7.81 lakh SIM cards, more than 2 lakh IMEI numbers, 83,668 WhatsApp accounts and 3,962 Skype IDs tied to these operations. The Skype blocks in particular were aimed squarely at digital arrest video call fraud.</p>
                <p>Underneath the production values, the scripts are simple and there are only a few of them.</p>

                <div className="not-prose my-8 overflow-hidden rounded-2xl shadow-md">
                    <Image src="/blog/blog59/recognize-scam-compound-scripts-india.jpg" alt="How to recognize scam compound scripts India, digital arrest investment romance common patterns" width={800} height={1200} className="mx-auto h-auto w-full max-w-md" />
                </div>

                <p>The <Link href="/blog/digital-arrest-scam-india">digital arrest script</Link> runs on fear, urgency, authority, isolation and secrecy. A parcel with contraband, a SIM registered in your name, a money laundering case, and then a video call from a fake police station where you are told not to hang up and not to tell your family. The <Link href="/blog/crypto-investment-scam-india-2026">investment fraud script</Link> runs on trust building, small wins that are allowed to withdraw, a large deposit, and then a blocked withdrawal with a tax or fee demanded to release it. The <Link href="/blog/romance-scam-india">romance script</Link> runs on warmth, sustained attention, a manufactured crisis, a money request and disappearance, and it very often converts into the investment script halfway through. The <Link href="/blog/telegram-task-scam-india">task scam script</Link> pays you small amounts for trivial work to establish that payouts are real, then requires a deposit you never see again.</p>
                <p>All four run out of the same buildings. That is the practical point of this article. If you learn the shape of one, you can recognise all four, and the caller&apos;s country code stops being relevant.</p>

                <h3 id="money-trail">The Money Trail, Mule Accounts, Crypto and Cross Border Laundering</h3>
                <p>Money does not leave India in a suitcase. It leaves through Indian bank accounts opened in the names of Indians, which is why the <Link href="/blog/mule-account-scam-india">mule account economy</Link> is inseparable from transnational fraud. The Enforcement Directorate case that unfolded through August 2026 shows the full architecture better than any description.</p>

                <CaseCard
                    label="ED investigation, August 2026"
                    headline="One Rs 2.60 crore digital arrest leads to a Rs 27,850 crore money trail"
                    meta={[
                        'Origin: a Goa resident defrauded of Rs 2.60 crore between 21 May and 2 June 2025',
                        'Method: digital arrest, held under surveillance on video call',
                        'Money traced: Rs 27,850 crore moved through interconnected entities',
                        'Cash deposits: Rs 2,904 crore, including Rs 584.70 crore via 61,448 bulk note transactions',
                        'Accounts: more than 400 beneficiary accounts used as a common pool for layering',
                        'Fronts: commodity trading, travel and forex firms holding RBI money changer licences',
                        'Proxy directors: drivers, employees and tenement residents used as paper directors',
                        'Linked complaints: 163 FIRs across 20 states and union territories, 330 victims, Rs 417.49 crore reported losses',
                        'Arrests: two accused held on 23 August 2026 under the PMLA',
                        'Seized: Rs 3.25 crore in cash and more than Rs 30 crore in frozen balances',
                    ]}
                />

                <p>Read that case as a diagram. A single victim in Goa loses Rs 2.60 crore. Following that money leads to a pool of more than 400 accounts, licensed forex and travel companies used as fronts, proxy directors recruited from the poorest available pool, bulk cash deposits at note acceptance machines in fragments small enough to avoid attention, and eventually to 163 FIRs across 20 states. The compound in Cambodia or Myanmar generates the fraud. The laundering layer is Indian, licensed, and sitting in Indian cities.</p>
                <p>From there, the standard route is conversion into stablecoins and layering through wallets and underground banking channels across several jurisdictions, which is where the trail usually goes cold for Indian investigators. UNODC has documented the same underground banking and illicit marketplace layer as the connective tissue of the entire regional criminal economy.</p>
                <p>This is also why the golden hour matters so much. In 2025 India froze 1.33 million mule accounts and recovered Rs 5,489 crore, and almost all successful recovery happens in the window before the money is fragmented and converted. Our <Link href="/blog/recover-money-online-fraud-india">recovery guide</Link> sets out what to do in the first hour.</p>

                <h2 id="who-is-recruited">Who Is Being Recruited Into These Operations</h2>
                <p>The numbers are on the parliamentary record. In December 2025 the government told Parliament that more than 6,700 Indians had been rescued from fake job rackets in Cambodia, Myanmar and Lao PDR, and that 16,127 complaints had been received from Indian nationals abroad between 1 January 2024 and 30 November 2025. A separate figure of 6,998 covers Indian nationals rescued between 2022 and 2025.</p>
                <p>The profile that emerges from those cases is consistent and, for most Indian families, uncomfortably familiar. English speaking. Between roughly 20 and 35. Computer literate, often with an IT or commerce background. Under financial pressure or facing a slow domestic job market. Recruited through a social media advertisement or a local agent, sometimes a relative or an acquaintance, which is what makes the offer credible enough to act on.</p>
                <p>Individual cases show the geographic spread. Three young men from Belagavi in Karnataka were rescued from cyber slavery in Cambodia. Three hundred and sixty Indians were freed from compounds in Sihanoukville after being tricked into travelling there, with their passports confiscated on arrival and their days spent running fraud against people in India. The CBI has conducted searches connected to this trafficking chain across Delhi NCR, Haryana, Rajasthan, Gujarat, Kerala and West Bengal, and at locations in Mumbai, Delhi, Lucknow, Kashipur, Gonda and Saharanpur. This is not a regional problem inside India any more than it is a regional problem outside it.</p>
                <p>One consequence deserves stating plainly. The person who calls your parent pretending to be a CBI officer may themselves be a twenty four year old from Uttar Pradesh who answered a data entry advertisement, had his passport taken, and is being beaten for missing a quota. That does not make the fraud less real or the loss less painful. It does explain why the enforcement answer cannot only be to arrest callers, and why the useful defences for you sit at the two ends of the chain: verify the job before someone flies, and recognise the script before you transfer.</p>

                <h2 id="how-to-protect">How to Protect Yourself From Cross Border Scams</h2>
                <p>How to protect yourself from cross border scam operations targeting India:</p>
                <ol>
                    <li>Verify any overseas job offer at <Source href="https://emigrate.gov.in">emigrate.gov.in</Source> before accepting, which is the MEA official emigration portal for checking registered recruiting agents and employers</li>
                    <li>Never travel abroad for a job that was offered entirely over WhatsApp or Telegram with no video interview, no company domain and no written contract</li>
                    <li>Recognise the scripts, because urgency plus authority plus secrecy is always a scam regardless of the caller&apos;s accent or country code</li>
                    <li>These operations use your real data from Indian breaches, so personal details recited by a caller do not prove legitimacy and should raise suspicion rather than lower it</li>
                    <li>Digital arrest scripts, investment fraud, romance scams and task scams all originate from the same compounds, so learning one pattern protects you against all four</li>
                    <li>Check any unknown number at <Link href="/phone-number-checker">rakshaai.co</Link> before you call back, because compound linked numbers are increasingly flagged in the database</li>
                    <li>If you suspect a cross border scam, call 1930 and file at <Source href="https://cybercrime.gov.in">cybercrime.gov.in</Source> for the money, and report to the MEA at <Source href="https://madad.gov.in">madad.gov.in</Source> if a person is involved</li>
                </ol>
                <p>The scam script is the same whether it comes from Jamtara or Cambodia. Recognise the pattern and the location stops mattering.</p>
                <p>Two of those deserve expansion. On the job side, the single strongest predictor of a trafficking route is an unregistered recruiting agent, and eMigrate is where that is checked in two minutes. Add three refusals to it: refuse a tourist visa or a visa on arrival for a salaried role, refuse to pay an agent, and refuse to fly before a written contract naming a registered company with a physical address. Before departure, leave the passport copy, ticket, offer letter and agent number with two people at home, and agree a daily check in message with a code word that means something has gone wrong.</p>
                <p>On the call side, the defence is behavioural rather than technical. No Indian agency conducts arrest, custody or interrogation over a video call. No agency asks you to move money to a verification account. No bank asks for an OTP. If a caller demands secrecy from your own family, that instruction alone identifies the call. Our <Link href="/blog/cyber-fraud-hotspots-india">cyber fraud hotspots guide</Link> covers the domestic side of the same industry, and the <Link href="/blog/job-scam-india">job scam guide</Link> covers the offers that never involve a flight at all.</p>

                <h2 id="someone-recruited">If Someone You Know Was Recruited Into a Scam Compound</h2>
                <p>Act on the same day you suspect it. Repatriation from these compounds has worked repeatedly, but it works through consular channels that need a documented case, and the practical difference between a case opened this week and one opened next month is significant.</p>

                <div className="not-prose my-8 overflow-hidden rounded-2xl shadow-md">
                    <Image src="/blog/blog59/scam-compound-recruitment-emergency-steps-india.jpg" alt="What to do if someone recruited into scam compound Southeast Asia India, MEA helpline emergency steps" width={900} height={600} className="mx-auto h-auto w-full max-w-2xl" />
                </div>

                <div className="not-prose my-8 rounded-2xl border-2 border-red-300 bg-white p-6 dark:border-red-800 dark:bg-gray-800">
                    <p className="mb-4 text-xs font-bold uppercase tracking-widest text-red-700 dark:text-red-400">The reporting sequence, in order</p>
                    <ol className="list-none space-y-4">
                        {rescueSteps.map((step, i) => (
                            <li key={step.name} className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">{i + 1}</span>
                                <div>
                                    <p className="text-sm font-extrabold text-gray-900 dark:text-white">{step.name}</p>
                                    <p className="mt-0.5 text-xs leading-relaxed text-gray-600 dark:text-gray-300">{step.description}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>

                <p>Two points on framing. First, insist that the police record it as trafficking for cyber crime rather than as a job dispute or a missing person case, because the classification determines which agency picks it up and whether it can reach the NIA or the CBI. Second, do not let the family pay a release demand quietly. Trafficked workers are routinely forced to call home and ask for ransom money, the payment rarely secures release, and it funds the operation while destroying the evidence trail. Report it instead.</p>
                <p>It is also worth knowing that this route works. The MEA and the Indian Air Force brought roughly 1,500 Indians home via Thailand from Myanmar scam centres in the year to late 2025, including 270 people, among them 26 women, flown into Hindon Air Base in early November 2025, and a further 125 repatriated on 20 November 2025. Those flights happened because cases were registered and missions were pushed.</p>

                <h2 id="indias-response">India&apos;s Response, MHA, MEA and International Cooperation</h2>
                <p>India&apos;s response operates on four tracks, and it is worth being honest about which ones are working.</p>
                <p>Repatriation is the strongest. The MEA, the missions in Bangkok, Yangon, Phnom Penh and Vientiane, and the Indian Air Force have moved thousands of Indians out of these compounds, with 6,700 plus rescued from Cambodia, Myanmar and Lao PDR on the December 2025 parliamentary record. Indian missions have also issued repeated advisories warning job seekers to verify recruiting agents and companies before accepting overseas employment.</p>
                <p>Prosecution of the India side is improving. The NIA chargesheeted five accused in a Cambodia linked cyber slavery case in May 2026 and raided further locations in Bihar, Uttar Pradesh and Delhi in July 2026. The CBI has run searches under Operation Chakra V across six states in a transnational digital arrest fraud probe, arrested agents including one in Hisar and one in Lucknow, and used cryptocurrency transaction tracing to map the trafficking network. The ED has attacked the laundering layer under the PMLA, as the Rs 27,850 crore trail above shows.</p>
                <p>Infrastructure disruption is substantial in volume. I4C and MHA have blocked 83,668 WhatsApp accounts, 3,962 Skype IDs, about 7.81 lakh SIM cards and more than 2 lakh IMEI numbers linked to these operations. In 2025, 1.2 million SIM cards were deactivated, 1.33 million mule accounts frozen and Rs 5,489 crore recovered. I4C also worked with Microsoft on Skype identities used in digital arrest operations. Host country action has helped: Myanmar&apos;s military cleared KK Park in October 2025, and Cambodia had sealed around 190 locations, arrested 173 people and deported roughly 11,000 workers by February 2026.</p>
                <p>Domestic follow through is the weak track, and the figure that shows it is the FIR conversion rate. Roughly 2.81 million complaints in 2025 produced 55,484 FIRs, under two percent. For a victim, the operational lesson is not to rely on the complaint alone. File at cybercrime.gov.in, save the acknowledgement number, and then follow it into an FIR at your local cyber cell, because the acknowledgement is what every bank and every later dispute hangs on. Our <Link href="/blog/cyber-law-india-victim-rights">victim rights guide</Link> covers what banks and police are obliged to do once you file.</p>

                <div className="not-prose my-10 rounded-2xl bg-gradient-to-br from-slate-950 to-red-950 p-7 text-white">
                    <h2 id="instagram-reel-script" className="text-2xl font-extrabold">30 Second Instagram Reel Script</h2>
                    <p className="mt-2 text-sm text-red-100">Format: open on the fake police station, reveal the location, show the four scripts, land on the two defences. Shoot vertical 9:16, burn in Hindi and English captions for sound off viewers.</p>
                    <div className="mt-6 space-y-4 text-sm leading-6">
                        <div><strong className="text-red-300">0 to 5 seconds, hook:</strong> Tight shot of a video call, a man in police uniform, a CBI board behind him. Camera pulls back to reveal a plywood set inside a warehouse. Voice: &quot;Ye CBI officer nahi hai. Aur ye police station bhi nahi hai. Ye Cambodia ke ek godown mein banaya gaya set hai.&quot;</div>
                        <div><strong className="text-red-300">5 to 12 seconds, the scale:</strong> Map graphic, red arrows flowing from Cambodia, Myanmar and Laos into Delhi, Mumbai, Bengaluru and Hyderabad. Voice: &quot;2025 mein Indians ko target karne wale aadhe se zyada cyber fraud India ke bahar se aaye. Cambodia, Myanmar aur Laos ke compounds se.&quot;</div>
                        <div><strong className="text-red-300">12 to 19 seconds, the twist:</strong> Cut to a passport being taken from a hand, then a young man at a computer under a fluorescent light. Voice: &quot;Aur call karne wala? Aksar wo bhi ek Indian hi hai. Data entry ki job ke naam par bahar bulaya gaya, passport chheen liya gaya, aur ab zabardasti scam karwaya ja raha hai.&quot;</div>
                        <div><strong className="text-red-300">19 to 26 seconds, the pattern:</strong> Four cards flash on screen, digital arrest, investment, romance, task scam. Voice: &quot;Chaaron scripts ek hi building se chalti hain. Dar, jaldbaazi, aur ye baat kisi ko mat batana. Ye teen cheezein saath dikhe, samajh jao scam hai. Accent se koi farak nahi padta.&quot;</div>
                        <div><strong className="text-red-300">26 to 30 seconds, CTA:</strong> Black screen, two lines of text, then the RakshaAI logo. Voice: &quot;Bahar job mil rahi hai? Pehle emigrate.gov.in par check karo. Aur agar paisa chala gaya hai, turant 1930 par call karo. RakshaAI. Pattern pehchano, scam pehchano.&quot;</div>
                    </div>
                    <p className="mt-5 text-xs text-red-200"><strong>On-screen caption:</strong> Over half of India&apos;s cyber fraud in 2025 came from scam compounds in Cambodia, Myanmar and Laos. Many of the callers are trafficked Indians. Verify every overseas job at emigrate.gov.in before anyone flies. If money has moved, call 1930 today. If a person is trapped, call the MEA on 1800 118 797 and file at madad.gov.in.</p>
                </div>

                <h2 id="frequently-asked-questions">Frequently Asked Questions</h2>
                {faqs.map((faq) => <div key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}

                <h2 id="sources-and-credits">Sources and Credits</h2>
                <ul>
                    <li><Source href="https://www.unodc.org/unodc/en/press/releases/2026/July/new-unodc-report-reveals-scale-of-south-east-asias-ever-more-interconnected-criminal-economy.html">United Nations Office on Drugs and Crime, July 2026, New UNODC Report Reveals Scale of South East Asia&apos;s Ever More Interconnected Criminal Economy</Source>: the estimate that victims across East Asia, Southeast Asia, Australia and New Zealand lost between 88.3 billion and 114.1 billion US dollars to transnational online scams in 2025, at least three times the 2023 range, and the finding that regional syndicates are consolidating into an integrated transnational criminal economy built on underground banking and illicit online marketplaces.</li>
                    <li><Source href="https://www.orfonline.org/expert-speak/digital-arrest-scams-and-the-limits-of-domestic-enforcement">Observer Research Foundation, Digital Arrest Scams and the Limits of Domestic Enforcement</Source>: the I4C figure that nearly 46 percent of digital arrest operations originate in Cambodia, Myanmar and Laos, the 2025 loss figure of Rs 22,495 crore, the NHRC six year cumulative figure of Rs 52,976 crore, the 55,484 FIRs against roughly 2.81 million complaints, the 2025 enforcement totals of 1.2 million SIM cards deactivated, 1.33 million mule accounts frozen and Rs 5,489 crore recovered, and the blocking totals of 83,668 WhatsApp accounts, 3,962 Skype IDs, about 7.81 lakh SIM cards and more than 2 lakh IMEI numbers.</li>
                    <li><Source href="https://www.drishtiias.com/daily-updates/daily-news-analysis/rising-cyber-frauds-in-india">Drishti IAS, Rising Cyber Frauds in India</Source>: the assessment that over 50 percent of cyber frauds targeting Indians in 2025 originated from Southeast Asian countries including Cambodia, Myanmar, Vietnam, Laos and Thailand, operated from high security compounds under Chinese linked handlers, and the intelligence count of 45 scam centres in Cambodia, five in Laos and one in Myanmar.</li>
                    <li><Source href="https://www.insightsonindia.com/2026/02/21/cybercrime-in-india/">Insights on India, Cybercrime in India 2025, 24 Percent Spike and Rs 22,495 Crore Lost</Source>: the MHA reported rise in cybercrime cases from about 2.26 million in 2024 to about 2.81 million in 2025 and the associated loss figure.</li>
                    <li><Source href="https://www.business-standard.com/india-news/cambodia-digital-arrest-scam-centre-india-cyber-crime-fraud-cases-126021201510_1.html">Business Standard, Cambodia Crackdown Exposes Digital Arrest Scam Centre Targeting Indians</Source>: the February 2026 media visit to the raided Kampot compound, the fake Indian police station, the CBI emblem boards, the Greater Mumbai Police posters, the portraits of Mahatma Gandhi and B R Ambedkar, the studio booths for calls and the printed scam instructions found on the desks.</li>
                    <li><Source href="https://www.newsonair.gov.in/cambodia-govt-comes-down-heavily-on-200-suspected-scam-centres/">All India Radio News, Cambodia Government Comes Down Heavily on 200 Suspected Scam Centres</Source> and <Source href="https://www.tbsnews.net/worldbiz/asia/cambodia-says-it-has-closed-almost-200-scam-centers-fraud-crackdown-1358151">The Business Standard, Cambodia Says It Has Closed Almost 200 Scam Centers in Fraud Crackdown</Source>: the February 2026 statement by Chhay Sinarith, head of the Commission for Combating Online Scams, that 190 locations had been sealed, 173 people arrested and about 11,000 workers deported since the campaign began in late 2025.</li>
                    <li><Source href="https://www.aljazeera.com/news/2025/10/21/myanmar-military-arrests-more-than-2000-people-at-infamous-scam-centre">Al Jazeera, Myanmar Military Arrests More Than 2,000 People at Infamous Scam Centre</Source>: the 21 October 2025 clearing of KK Park, the 2,198 people detained including 445 women, 1,645 men and 98 security guards, and the seizure of 30 Starlink satellite terminals.</li>
                    <li><Source href="https://www.cnn.com/2025/10/23/asia/myanmar-starlink-scam-centers-spacex-intl-hnk">CNN, SpaceX Disables Thousands of Starlink Devices Being Used by Myanmar Scam Centers</Source>: the disabling of more than 2,500 Starlink devices tied to Myanmar scam operations in October 2025, and the satellite and drone imagery showing close to 80 dishes on the roof of a single KK Park building.</li>
                    <li><Source href="https://en.wikipedia.org/wiki/KK_Park">KK Park, background reference</Source>: the roughly 250 buildings on the site, the mix of warehouses and call centres, and the use of the compound for illegal gambling, fake investment and romance fraud.</li>
                    <li><Source href="https://www.business-standard.com/immigration/over-6-700-indians-rescued-from-fake-job-rackets-in-southeast-asia-centre-125121200152_1.html">Business Standard, Over 6,700 Indians Rescued From Fake Job Rackets in Southeast Asia</Source> and <Source href="https://www.etvbharat.com/en/bharat/over-6700-duped-by-fake-job-firms-rescued-from-cambodia-myanmar-and-lao-pdr-centre-enn25121106817">ETV Bharat, Over 6,700 Duped by Fake Job Firms Rescued From Cambodia, Myanmar and Lao PDR</Source>: the December 2025 parliamentary statement on Indians rescued from Cambodia, Myanmar and Lao PDR, and the 16,127 complaints received from Indian nationals abroad between 1 January 2024 and 30 November 2025.</li>
                    <li><Source href="https://the420.in/indian-citizens-rescued-southeast-asia-cybercrime-centres-cambodia-laos-myanmar/">The420.in, Over 6,700 Indians Rescued From Cybercrime Scam Centres in Cambodia, Laos and Myanmar</Source>: the MEA account of IT skilled youth duped with lucrative data entry jobs in Thailand through social media advertisements and Dubai based and India based agents, and the physical punishments including torture and electrocution reported by those who refused to comply.</li>
                    <li><Source href="https://www.oquilia.com/news/nia-chargesheets-five-cambodia-cyber-slavery-trafficking">NIA chargesheets five in the Cambodia cyber slavery trafficking case, May 2026</Source>: the naming of absconding alleged kingpin Anand Kumar Singh alias Munna Singh with co-accused Abhay Nath Dubey, Abhiranjan Kumar, Rohit Yadav and Prahlad Kumar Singh, the 2,000 to 3,000 US dollars charged per youth sold to a fake company, the seizure of passports on arrival, and the electric shocks, forced confinement and denial of food and water used against those who resisted.</li>
                    <li><Source href="https://www.aninews.in/news/national/general-news/nia-raids-six-places-in-bihar-up-delhi-in-cambodia-linked-human-trafficking-cyber-slavery-case20260707222528/">ANI, NIA Raids Six Places in Bihar, UP and Delhi in Cambodia Linked Human Trafficking and Cyber Slavery Case</Source>: the July 2026 searches continuing the same investigation.</li>
                    <li><Source href="https://www.newsonair.gov.in/cbi-conducts-raids-across-six-states-in-transnational-cyber-fraud-probe">All India Radio News, CBI Conducts Raids Across Six States in Transnational Cyber Fraud Probe</Source>: the Operation Chakra V searches at nearly 40 locations across Delhi NCR, Haryana, Rajasthan, Gujarat, Kerala and West Bengal in a transnational cyber enabled digital arrest fraud case.</li>
                    <li><Source href="https://moneylife.in/article/cbi-busts-cyber-slavery-trafficking-network-sending-indians-to-myanmar-cambodia-scam-compounds/80404.html">Moneylife, CBI Busts Cyber Slavery Trafficking Network Sending Indians to Myanmar and Cambodia Scam Compounds</Source> and <Source href="https://www.moneylife.in/article/cbi-arrests-hisar-agent-in-cyber-slavery-network-trafficking-indians-to-myanmar-cambodia-scam-compounds/81410.html">Moneylife, CBI Arrests Hisar Agent in Cyber Slavery Network</Source>: the coordinated searches at nine locations including Mumbai, Delhi, Lucknow, Kashipur, Gonda and Saharanpur, the arrests of recruiting agents, the cryptocurrency transaction tracing used to map the network, and the accounts of victims forced to ask their families in India for money to secure release.</li>
                    <li><Source href="https://www.moneylife.in/article/260-crore-digital-arrest-fraud-leads-ed-to-27850-crore-money-trail-linked-to-163-firs-across-india/81463.html">Moneylife, Rs 2.60 Crore Digital Arrest Fraud Leads ED to Rs 27,850 Crore Money Trail Linked to 163 FIRs Across India</Source>: the Goa victim defrauded of Rs 2.60 crore between 21 May and 2 June 2025, the Rs 27,850 crore traced through interconnected entities, the Rs 2,904 crore in cash deposits including Rs 584.70 crore across 61,448 bulk note transactions, the more than 400 beneficiary accounts, the commodity trading, travel and forex companies holding RBI money changer licences, the proxy directors drawn from drivers and employees, the 163 FIRs across 20 states and union territories with 330 complaints and Rs 417.49 crore in reported losses, the arrests of Fahim Moin Hussain Sayed and Naim Mueen Sayyed on 23 August 2026 under the PMLA, and the Rs 3.25 crore in cash seized with more than Rs 30 crore frozen.</li>
                    <li><Source href="https://www.tribuneindia.com/news/india/283-indians-rescued-from-myanmar-job-scam-repatriated-to-india">The Tribune, Indians Rescued From Myanmar Job Scam Repatriated to India</Source> and <Source href="https://www.malaymail.com/amp/news/world/2025/10/29/india-to-repatriate-500-nationals-fleeing-myanmars-cyber-scam-hub-says-thai-pm/196399">Malay Mail, India to Repatriate Nationals Fleeing Myanmar&apos;s Cyber Scam Hub</Source>: the November 2025 Indian Air Force flights carrying 270 Indians including 26 women from Myawaddy into Hindon Air Base, the further 125 repatriated on 20 November 2025, and the running total of roughly 1,500 Indians returned via Thailand since March 2025.</li>
                    <li><Source href="https://therecord.media/india-rescued-cambodia-scam-centers-citizens">The Record, India Says It Has Rescued Citizens From Cambodian Cyber Slavery</Source> and <Source href="https://www.business-humanrights.org/en/latest-news/cambodia-360-indians-rescued-from-scam-compounds-after-being-lured-and-forced-to-use-social-media-apps-to-scam-victims/">Business and Human Rights Resource Centre, 360 Indians Rescued From Cambodian Scam Compounds</Source>: the Sihanoukville rescues, the confiscation of passports on arrival, and the forcing of rescued workers to run scams against people in India.</li>
                    <li><Source href="https://www.deccanherald.com/india/karnataka/3-belagavi-youth-forced-into-cyber-slavery-in-cambodia-rescued-3862439">Deccan Herald, Three Belagavi Youth Forced Into Cyber Slavery in Cambodia Rescued</Source>: an individual Indian case showing the recruitment to rescue arc.</li>
                    <li><Source href="https://theconversation.com/inside-southeast-asias-scam-compounds-a-trafficked-worker-tells-of-fraud-coercion-and-torture-280311">The Conversation, Inside Southeast Asia&apos;s Scam Compounds, a Trafficked Worker Tells of Fraud, Coercion and Torture</Source>: first hand interview material from rescued workers in Phnom Penh describing 14 hour workdays, electric shocks and dark room confinement, and compounds tipped off before raids.</li>
                    <li><Source href="https://www.mea.gov.in/consular-complaints-and-grievances">Ministry of External Affairs, Consular Complaints and Grievances</Source>: the MADAD consular grievance system at madad.gov.in, the MEA 24x7 helpline on 1800 118 797, and the Overseas Workers Resource Centre toll free helpline on 1800 11 3090.</li>
                    <li><Source href="https://emigrate.gov.in">eMigrate, Ministry of External Affairs</Source>: the official portal for verifying registered recruiting agents and foreign employers before accepting an overseas job offer.</li>
                    <li><Source href="https://cybercrime.gov.in">National Cybercrime Reporting Portal</Source>: the official complaint route for online financial fraud and identity theft, and India&apos;s national cybercrime helpline, 1930.</li>
                </ul>
                <p className="text-sm text-gray-500 dark:text-gray-400">Figures in this article are drawn from Ministry of Home Affairs and I4C data reported through 2025 and 2026, Ministry of External Affairs parliamentary statements, NIA, CBI and Enforcement Directorate case records, and the July 2026 UNODC regional assessment. Where estimates differ between sources, the article states the source alongside the number. Cases involving accused persons are reported at the stage they have reached, and naming an accused is not a finding of guilt.</p>
            </BlogLayout>
        </>
    )
}
