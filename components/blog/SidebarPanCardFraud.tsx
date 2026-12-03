'use client'

import Link from 'next/link'
import { CreditCard, ExternalLink, Phone, Share2, ShieldAlert } from 'lucide-react'

interface Props { title: string; description: string }

export default function SidebarPanCardFraud({ title, description }: Props) {
    const share = async () => {
        if (typeof window === 'undefined') return
        if (navigator.share) {
            try { await navigator.share({ title, text: description, url: window.location.href }) } catch { /* Share dismissed. */ }
        } else {
            await navigator.clipboard.writeText(window.location.href)
        }
    }

    const sections = [
        ['Why PAN is India’s most stolen document', '#why-pan-is-stolen'],
        ['The 6 ways stolen PAN is misused', '#six-misuse-types'],
        ['Misuse 1: Fake loan applications', '#misuse-1-fake-loans'],
        ['Misuse 2: Fake ITR and refund fraud', '#misuse-2-fake-itr'],
        ['Misuse 3: Fake company and LLP', '#misuse-3-fake-company'],
        ['Misuse 4: SIM registration', '#misuse-4-sim-cards'],
        ['Misuse 5: Dark web sale', '#misuse-5-dark-web'],
        ['Misuse 6: KYC bypass', '#misuse-6-kyc-bypass'],
        ['How to check if your PAN is misused', '#how-to-check'],
        ['How to protect your PAN', '#how-to-protect'],
        ['What to do if your PAN was misused', '#already-misused'],
        ['What Indian law gives you', '#what-the-law-says'],
        ['30 second Reel script', '#instagram-reel-script'],
        ['Frequently asked questions', '#frequently-asked-questions'],
        ['Sources and credits', '#sources-and-credits'],
    ]

    const freeChecks = [
        ['CIBIL report', 'cibil.com, look for loans you never took'],
        ['ITR history', 'incometax.gov.in, View Filed Returns'],
        ['Companies', 'mca.gov.in, View Signatory Details'],
        ['SIM cards', 'sancharsaathi.gov.in, TAFCOP'],
        ['Form 26AS', 'incometax.gov.in, every TDS credit on your PAN'],
    ]

    return (
        <aside className="space-y-5">
            <div className="overflow-hidden rounded-2xl border-2 border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950/30">
                <div className="flex items-center gap-2 bg-gradient-to-r from-amber-700 to-slate-900 px-4 py-3 text-white">
                    <ShieldAlert className="h-4 w-4" /><p className="text-xs font-bold uppercase tracking-wider">27 percent of the world&apos;s document fraud</p>
                </div>
                <p className="p-4 text-xs leading-relaxed text-gray-700 dark:text-gray-200">India&apos;s tax ID was the single most targeted identity document on earth in 2024, hit in 27 percent of all document fraud attempts, ahead of Pakistan at 18 percent and Bangladesh at 15 percent. Your PAN is not just a tax number. It is the key that opens loans, companies, SIM cards and bank accounts in your name.</p>
            </div>

            <nav className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800" aria-label="Article contents">
                <p className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">On this page</p>
                <ol className="space-y-3">
                    {sections.map(([label, href], index) => <li key={href}><a href={href} className="flex gap-2 text-xs text-gray-600 hover:text-amber-700 dark:text-gray-300 dark:hover:text-amber-400"><span className="font-bold text-amber-600">{index + 1}</span><span>{label}</span></a></li>)}
                </ol>
            </nav>

            <div className="rounded-2xl border-2 border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><CreditCard className="h-4 w-4" />The 10 minute free check</p>
                <ul className="space-y-2.5">
                    {freeChecks.map(([step, how]) => (
                        <li key={step} className="border-b border-dashed border-gray-200 pb-2 last:border-0 last:pb-0 dark:border-gray-700">
                            <p className="text-sm font-extrabold text-amber-600 dark:text-amber-400">{step}</p>
                            <p className="text-[11px] text-gray-600 dark:text-gray-300">{how}</p>
                        </li>
                    ))}
                </ul>
                <p className="mt-3 text-[11px] font-semibold text-gray-600 dark:text-gray-300">Every one of these is free. Most PAN misuse victims in India found out from a tax notice years later, not from a check they could have run in ten minutes.</p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><ExternalLink className="h-4 w-4" />Check and report</p>
                <div className="space-y-3">
                    {[
                        ['CIBIL credit report', 'https://www.cibil.com'],
                        ['Income Tax e-Filing portal', 'https://www.incometax.gov.in'],
                        ['MCA, companies in your name', 'https://www.mca.gov.in'],
                        ['Sanchar Saathi TAFCOP, SIMs on your ID', 'https://sancharsaathi.gov.in'],
                        ['File a cybercrime complaint', 'https://cybercrime.gov.in'],
                    ].map(([label, href]) => <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="flex gap-2 text-xs text-amber-700 hover:text-amber-900 dark:text-amber-400"><ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />{label}</a>)}
                </div>
                <p className="mt-3 text-[11px] text-gray-500 dark:text-gray-400">A credit bureau that does not resolve your dispute within 30 days owes you Rs 100 for every extra day under the RBI framework. Quote the circular when you file.</p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-2 flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white"><Share2 className="h-4 w-4" />Send this to anyone who has ever photocopied their PAN</p>
                <p className="mb-4 text-xs text-gray-500 dark:text-gray-400">A shopkeeper in Bulandshahr got a Rs 141 crore tax notice. A cobbler in Balotra got Rs 6.79 crore. A student in Gwalior got Rs 46 crore. None of them ran a company. All of them had handed over a PAN copy.</p>
                <div className="grid grid-cols-2 gap-2">
                    <a href={`https://wa.me/?text=${encodeURIComponent(`${title} https://rakshaai.co/blog/pan-card-fraud-india`)}`} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-green-500 px-3 py-2 text-center text-xs font-semibold text-white hover:bg-green-600">WhatsApp</a>
                    <button onClick={share} className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200">Share</button>
                </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-amber-800 to-slate-950 p-5 text-white">
                <p className="mb-2 text-sm font-bold">Found a loan you never took?</p>
                <p className="mb-4 text-xs text-amber-100">File at cybercrime.gov.in first, then raise the CIBIL dispute quoting the acknowledgement number. If money has already moved out of an account in your name, call 1930 the same hour.</p>
                <a href="tel:1930" className="mb-2 flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-bold text-amber-800"><Phone className="h-3.5 w-3.5" />Call 1930</a>
                <Link href="/blog/recover-money-online-fraud-india" className="block text-center text-xs font-semibold text-white underline">Open the fraud recovery guide</Link>
            </div>
        </aside>
    )
}
