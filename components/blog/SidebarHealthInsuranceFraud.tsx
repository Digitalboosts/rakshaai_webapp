'use client'

import Link from 'next/link'
import { BadgeIndianRupee, ExternalLink, HeartPulse, Phone, ShieldAlert, Share2, Stethoscope } from 'lucide-react'

interface Props { title: string; description: string }

export default function SidebarHealthInsuranceFraud({ title, description }: Props) {
    const share = async () => {
        if (typeof window === 'undefined') return
        if (navigator.share) {
            try { await navigator.share({ title, text: description, url: window.location.href }) } catch { /* Share dismissed. */ }
        } else {
            await navigator.clipboard.writeText(window.location.href)
        }
    }

    const sections = [
        ['Why health cover is a prime fraud target', '#why-prime-target'],
        ['The 6 health insurance fraud types', '#six-fraud-types'],
        ['Fake policy, no real coverage', '#fraud-1-fake-policy'],
        ['Fake cashless network listings', '#fraud-2-fake-cashless-network'],
        ['Ghost claim fraud', '#fraud-3-ghost-claims'],
        ['Mediclaim renewal scam call', '#fraud-4-renewal-scam'],
        ['Inflated hospital bills', '#fraud-5-inflated-bills'],
        ['Port policy fraud', '#fraud-6-port-policy-fraud'],
        ['How to verify your policy is genuine', '#how-to-verify'],
        ['How to check the cashless network', '#check-cashless-network'],
        ['If your claim is wrongly rejected', '#claim-wrongly-rejected'],
        ['30 second Reel script', '#instagram-reel-script'],
        ['Frequently asked questions', '#frequently-asked-questions'],
        ['Sources and credits', '#sources-and-credits'],
    ]

    const fraudFormats = [
        ['Fake policy', 'Premium paid to a fake agent, no cover ever existed'],
        ['Fake cashless network', 'Hospital listed as networked, insurer has no such tie up'],
        ['Ghost claims', 'Admissions and bills created for treatment never given'],
        ['Renewal scam call', 'Fake agent collects the renewal premium and vanishes'],
        ['Inflated bills', 'Upcoding and padded line items inside a genuine admission'],
        ['Port policy fraud', 'Benefits and waiting period credits misrepresented at porting'],
    ]

    const keyNumbers = [
        ['Health claims processed in FY25', '3.26 crore'],
        ['Settled', 'about 87 percent'],
        ['Repudiated', 'about 8 percent'],
        ['Bima Bharosa grievances FY25', '2,57,790'],
        ['Annual leakage to fraud and abuse', 'about Rs 10,000 crore'],
    ]

    const rights = [
        ['Cashless authorisation', 'Within 1 hour of the hospital request'],
        ['Discharge authorisation', 'Within 3 hours, delay costs fall on the insurer'],
        ['Moratorium', 'After 60 months of continuous cover, only proven fraud can defeat a claim'],
        ['Free look period', '30 days to cancel a new policy and get a refund'],
        ['Rejection letter', 'Must cite the exact policy clause, not a generic reason'],
    ]

    return (
        <aside className="space-y-5">
            <div className="overflow-hidden rounded-2xl border-2 border-blue-300 bg-blue-50 dark:border-blue-900 dark:bg-blue-950/30">
                <div className="flex items-center gap-2 bg-gradient-to-r from-blue-700 to-teal-700 px-4 py-3 text-white">
                    <HeartPulse className="h-4 w-4" /><p className="text-xs font-bold uppercase tracking-wider">Verify before you need to claim</p>
                </div>
                <p className="p-4 text-xs leading-relaxed text-gray-700 dark:text-gray-200">Insurers processed 3.26 crore health claims in FY25 and roughly 8 percent were repudiated, which is about one claim in twelve. A fake policy does not announce itself. It stays silent until the hospital desk cannot find it, and by then the family is already inside the emergency.</p>
            </div>

            <nav className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800" aria-label="Article contents">
                <p className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">On this page</p>
                <ol className="space-y-3">
                    {sections.map(([label, href], index) => <li key={href}><a href={href} className="flex gap-2 text-xs text-gray-600 hover:text-blue-700 dark:text-gray-300 dark:hover:text-teal-400"><span className="font-bold text-blue-600">{index + 1}</span><span>{label}</span></a></li>)}
                </ol>
            </nav>

            <div className="rounded-2xl border-2 border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><ShieldAlert className="h-4 w-4" />The six fraud formats</p>
                <ul className="space-y-2.5">
                    {fraudFormats.map(([name, pattern]) => (
                        <li key={name} className="border-b border-dashed border-gray-200 pb-2 last:border-0 last:pb-0 dark:border-gray-700">
                            <p className="text-sm font-extrabold text-blue-700 dark:text-teal-400">{name}</p>
                            <p className="text-[11px] text-gray-600 dark:text-gray-300">{pattern}</p>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="rounded-2xl border-2 border-blue-200 bg-white p-5 dark:border-blue-900 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><BadgeIndianRupee className="h-4 w-4" />The numbers behind it</p>
                <ul className="space-y-2">
                    {keyNumbers.map(([label, value]) => (
                        <li key={label} className="flex items-baseline justify-between gap-3 border-b border-dashed border-gray-200 pb-2 last:border-0 last:pb-0 dark:border-gray-700">
                            <span className="text-xs font-semibold text-gray-800 dark:text-gray-100">{label}</span>
                            <span className="shrink-0 text-[11px] font-bold text-blue-700 dark:text-teal-400">{value}</span>
                        </li>
                    ))}
                </ul>
                <p className="mt-3 text-[11px] text-gray-600 dark:text-gray-300">IRDAI Annual Report 2024-25, and the BCG and Medi Assist study on fraud, waste and abuse in Indian health insurance.</p>
            </div>

            <div className="rounded-2xl border-2 border-teal-200 bg-white p-5 dark:border-teal-900 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><Stethoscope className="h-4 w-4" />Your rights, IRDAI 2024 master circular</p>
                <ul className="space-y-2.5">
                    {rights.map(([name, detail]) => (
                        <li key={name} className="border-b border-dashed border-gray-200 pb-2 last:border-0 last:pb-0 dark:border-gray-700">
                            <p className="text-sm font-bold text-gray-900 dark:text-white">{name}</p>
                            <p className="text-[11px] text-gray-600 dark:text-gray-300">{detail}</p>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="rounded-2xl border-2 border-blue-200 bg-white p-5 dark:border-blue-900 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><ShieldAlert className="h-4 w-4" />Before you pay a premium</p>
                <ul className="space-y-2 text-xs text-gray-700 dark:text-gray-200">
                    <li>Search the policy number inside the insurer official app or website yourself</li>
                    <li>Verify the agent licence number at irdai.gov.in before any money moves</li>
                    <li>Pay only through the insurer official payment gateway, never cash and never a personal UPI ID</li>
                    <li>Expect the policy document by email within 24 to 72 hours of purchase</li>
                    <li>Check the network hospital list in the insurer app, not in a list an agent sends you</li>
                    <li>Read the Customer Information Sheet for exclusions, sub limits and co payment</li>
                </ul>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><ExternalLink className="h-4 w-4" />Verify and report</p>
                <div className="space-y-3">
                    {[
                        ['Check an agent number at RakshaAI', '/phone-number-checker'],
                        ['IRDAI, registers and agent search', 'https://irdai.gov.in'],
                        ['Bima Bharosa, file a grievance', 'https://bimabharosa.irdai.gov.in'],
                        ['File a cybercrime complaint', 'https://cybercrime.gov.in'],
                        ['National Consumer Helpline, 1915', 'https://consumerhelpline.gov.in'],
                    ].map(([label, href]) => href.startsWith('/')
                        ? <Link key={href} href={href} className="flex gap-2 text-xs text-blue-700 hover:text-blue-900 dark:text-teal-400"><ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />{label}</Link>
                        : <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="flex gap-2 text-xs text-blue-700 hover:text-blue-900 dark:text-teal-400"><ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />{label}</a>
                    )}
                </div>
                <p className="mt-3 text-[11px] text-gray-500 dark:text-gray-400">IRDAI Bima Bharosa grievance call centre: 155255 or 1800 4254 732. Cybercrime helpline: 1930. All toll free from India.</p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-2 flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white"><Share2 className="h-4 w-4" />Send this to anyone with health cover</p>
                <p className="mb-4 text-xs text-gray-500 dark:text-gray-400">Gurugram police found about 60 fabricated claim files linked to roughly 25 insurers inside a single hospital in February 2026. Nobody checks a policy on the day they need it. Share this while nobody is ill.</p>
                <div className="grid grid-cols-2 gap-2">
                    <a href={`https://wa.me/?text=${encodeURIComponent(`${title} https://rakshaai.co/blog/health-insurance-fraud-india`)}`} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-green-500 px-3 py-2 text-center text-xs font-semibold text-white hover:bg-green-600">WhatsApp</a>
                    <button onClick={share} className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200">Share</button>
                </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-blue-800 to-teal-900 p-5 text-white">
                <p className="mb-2 text-sm font-bold">Paid a premium to an agent who has gone quiet?</p>
                <p className="mb-4 text-xs text-blue-100">Call the insurer official customer care first and ask whether the policy number exists. If it does not, file at bimabharosa.irdai.gov.in and at cybercrime.gov.in the same day. If the money moved by UPI, call 1930 inside the first hour.</p>
                <a href="tel:1930" className="mb-2 flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-bold text-blue-800"><Phone className="h-3.5 w-3.5" />Call 1930</a>
                <Link href="/blog/got-scammed-online-india-what-to-do" className="block text-center text-xs font-semibold text-white underline">Open the first 30 minutes guide</Link>
            </div>
        </aside>
    )
}
