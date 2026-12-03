'use client'

import Link from 'next/link'
import { ExternalLink, Globe2, Phone, Plane, Share2, ShieldAlert } from 'lucide-react'

interface Props { title: string; description: string }

export default function SidebarTransnationalFraud({ title, description }: Props) {
    const share = async () => {
        if (typeof window === 'undefined') return
        if (navigator.share) {
            try { await navigator.share({ title, text: description, url: window.location.href }) } catch { /* Share dismissed. */ }
        } else {
            await navigator.clipboard.writeText(window.location.href)
        }
    }

    const sections = [
        ['The scale, over half of India’s cyber fraud is now foreign run', '#the-scale'],
        ['How the scam compound model works', '#compound-model'],
        ['The recruitment trap, fake jobs abroad', '#recruitment-trap'],
        ['Inside the compound, forced to run scams', '#inside-the-compound'],
        ['The scripts they use', '#the-scripts'],
        ['The money trail, mule accounts to crypto', '#money-trail'],
        ['Who is being recruited', '#who-is-recruited'],
        ['How to protect yourself', '#how-to-protect'],
        ['If someone you know was recruited', '#someone-recruited'],
        ['India’s response, MHA, MEA and Interpol', '#indias-response'],
        ['30 second Reel script', '#instagram-reel-script'],
        ['Frequently asked questions', '#frequently-asked-questions'],
        ['Sources and credits', '#sources-and-credits'],
    ]

    const scripts = [
        ['Digital arrest', 'Fear, urgency, authority, isolation, secrecy'],
        ['Investment fraud', 'Trust, small wins, large deposit, blocked withdrawal'],
        ['Romance scam', 'Warmth, trust, crisis, money request, disappearance'],
        ['Task scam', 'Small payouts first, then a deposit you never recover'],
    ]

    return (
        <aside className="space-y-5">
            <div className="overflow-hidden rounded-2xl border-2 border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/30">
                <div className="flex items-center gap-2 bg-gradient-to-r from-red-700 to-slate-900 px-4 py-3 text-white">
                    <Globe2 className="h-4 w-4" /><p className="text-xs font-bold uppercase tracking-wider">The caller is not in India</p>
                </div>
                <p className="p-4 text-xs leading-relaxed text-gray-700 dark:text-gray-200">MHA and I4C assessments place more than half of the cyber fraud aimed at Indians in 2025 inside fortified compounds in Cambodia, Myanmar and Laos. The voice on your phone speaks Hindi, quotes your PAN and sounds like a Mumbai police officer. It is coming from a converted casino block on the Thai border.</p>
            </div>

            <nav className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800" aria-label="Article contents">
                <p className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">On this page</p>
                <ol className="space-y-3">
                    {sections.map(([label, href], index) => <li key={href}><a href={href} className="flex gap-2 text-xs text-gray-600 hover:text-red-700 dark:text-gray-300 dark:hover:text-red-400"><span className="font-bold text-red-600">{index + 1}</span><span>{label}</span></a></li>)}
                </ol>
            </nav>

            <div className="rounded-2xl border-2 border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><ShieldAlert className="h-4 w-4" />The four scripts, one factory</p>
                <ul className="space-y-2.5">
                    {scripts.map(([name, pattern]) => (
                        <li key={name} className="border-b border-dashed border-gray-200 pb-2 last:border-0 last:pb-0 dark:border-gray-700">
                            <p className="text-sm font-extrabold text-red-600 dark:text-red-400">{name}</p>
                            <p className="text-[11px] text-gray-600 dark:text-gray-300">{pattern}</p>
                        </li>
                    ))}
                </ul>
                <p className="mt-3 text-[11px] font-semibold text-gray-600 dark:text-gray-300">All four run out of the same buildings, off the same printed scripts, against the same stolen Indian data. Learn the shape and the accent stops mattering.</p>
            </div>

            <div className="rounded-2xl border-2 border-red-200 bg-white p-5 dark:border-red-900 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><Plane className="h-4 w-4" />Before anyone flies out for a job</p>
                <ul className="space-y-2 text-xs text-gray-700 dark:text-gray-200">
                    <li>Verify the employer and the recruiting agent at emigrate.gov.in before paying anything</li>
                    <li>Refuse any job offered entirely over WhatsApp or Telegram with no office and no interview</li>
                    <li>A tourist or visa on arrival entry for a salaried job is trafficking, not paperwork</li>
                    <li>Send the passport copy, ticket, offer letter and agent number to two people at home</li>
                    <li>Agree a daily check in message and a code word that means something is wrong</li>
                </ul>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><ExternalLink className="h-4 w-4" />Verify and report</p>
                <div className="space-y-3">
                    {[
                        ['eMigrate, verify an overseas job', 'https://emigrate.gov.in'],
                        ['MADAD, consular grievance for Indians abroad', 'https://madad.gov.in'],
                        ['Ministry of External Affairs', 'https://www.mea.gov.in'],
                        ['File a cybercrime complaint', 'https://cybercrime.gov.in'],
                        ['Sanchar Saathi, report a scam call', 'https://sancharsaathi.gov.in'],
                    ].map(([label, href]) => <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="flex gap-2 text-xs text-red-700 hover:text-red-900 dark:text-red-400"><ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />{label}</a>)}
                </div>
                <p className="mt-3 text-[11px] text-gray-500 dark:text-gray-400">MEA 24x7 helpline: 1800 118 797. Overseas Workers Resource Centre: 1800 11 3090. Both are toll free from India.</p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-2 flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white"><Share2 className="h-4 w-4" />Send this to anyone job hunting abroad</p>
                <p className="mb-4 text-xs text-gray-500 dark:text-gray-400">The NIA says the going rate for selling one Indian youth to a Cambodian compound was 2,000 to 3,000 US dollars. The offer that reached them looked like a data entry job in Thailand.</p>
                <div className="grid grid-cols-2 gap-2">
                    <a href={`https://wa.me/?text=${encodeURIComponent(`${title} https://rakshaai.co/blog/transnational-cyber-fraud-india`)}`} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-green-500 px-3 py-2 text-center text-xs font-semibold text-white hover:bg-green-600">WhatsApp</a>
                    <button onClick={share} className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200">Share</button>
                </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-red-800 to-slate-950 p-5 text-white">
                <p className="mb-2 text-sm font-bold">Already sent money to one of these calls?</p>
                <p className="mb-4 text-xs text-red-100">Call 1930 inside the golden hour and file at cybercrime.gov.in the same day. The money leaves India through mule accounts and converts to crypto fast, so a lien raised in the first hour is worth more than a complaint filed in the first week.</p>
                <a href="tel:1930" className="mb-2 flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-bold text-red-800"><Phone className="h-3.5 w-3.5" />Call 1930</a>
                <Link href="/blog/recover-money-online-fraud-india" className="block text-center text-xs font-semibold text-white underline">Open the fraud recovery guide</Link>
            </div>
        </aside>
    )
}
