'use client'

import Link from 'next/link'
import { ExternalLink, FileSearch, Phone, Share2, Timer } from 'lucide-react'

interface Props { title: string; description: string }

export default function SidebarCyberFraudCaseStudies({ title, description }: Props) {
    const share = async () => {
        if (typeof window === 'undefined') return
        if (navigator.share) {
            try { await navigator.share({ title, text: description, url: window.location.href }) } catch { /* Share dismissed. */ }
        } else {
            await navigator.clipboard.writeText(window.location.href)
        }
    }

    const sections = [
        ['Why case studies beat warnings', '#why-case-studies-matter'],
        ['Case 1: Rs 24 crore digital arrest, Bengaluru', '#case-1-bengaluru-digital-arrest'],
        ['Case 2: The fake ED officer, Hyderabad', '#case-2-hyderabad-fake-ed'],
        ['Case 3: Rs 12.30 lakh Telegram task trap, Pune', '#case-3-pune-telegram-task'],
        ['Case 4: Rs 63.56 lakh fake investment app, Kothrud', '#case-4-kothrud-investment-app'],
        ['Case 5: The loan app blackmail spiral', '#case-5-loan-app-blackmail'],
        ['What every case has in common', '#what-every-case-has-in-common'],
        ['Recovered vs not recovered', '#recovered-vs-not-recovered'],
        ['30 second Reel script', '#instagram-reel-script'],
        ['Frequently asked questions', '#frequently-asked-questions'],
        ['Sources and credits', '#sources-and-credits'],
    ]

    const cases = [
        ['Rs 24 crore', 'Bengaluru, retired teacher, 74'],
        ['Rs 15 lakh', 'Hyderabad, BHEL employee, 56'],
        ['Rs 12.30 lakh', 'Pune, Telegram task scam, 38'],
        ['Rs 63.56 lakh', 'Kothrud, fake investment app, 66'],
        ['Rs 36.16 lakh', 'Loan app blackmail, net loss, 46'],
    ]

    return (
        <aside className="space-y-5">
            <div className="overflow-hidden rounded-2xl border-2 border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/30">
                <div className="flex items-center gap-2 bg-gradient-to-r from-red-700 to-slate-900 px-4 py-3 text-white">
                    <Timer className="h-4 w-4" /><p className="text-xs font-bold uppercase tracking-wider">The one number that decides everything</p>
                </div>
                <p className="p-4 text-xs leading-relaxed text-gray-700 dark:text-gray-200">The gap between the victims who got money back and the ones who did not was never intelligence or income. It was minutes. Call 1930 inside the first hour and a lien can still be placed on the receiving account. Wait a day and the money has been layered across accounts you will never trace.</p>
            </div>

            <nav className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800" aria-label="Article contents">
                <p className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">The five case files</p>
                <ol className="space-y-3">
                    {sections.map(([label, href], index) => <li key={href}><a href={href} className="flex gap-2 text-xs text-gray-600 hover:text-red-700 dark:text-gray-300 dark:hover:text-red-400"><span className="font-bold text-red-600">{index + 1}</span><span>{label}</span></a></li>)}
                </ol>
            </nav>

            <div className="rounded-2xl border-2 border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><FileSearch className="h-4 w-4" />Documented losses in this guide</p>
                <ul className="space-y-2.5">
                    {cases.map(([amount, who]) => (
                        <li key={who} className="flex items-baseline gap-3 border-b border-dashed border-gray-200 pb-2 last:border-0 last:pb-0 dark:border-gray-700">
                            <span className="text-sm font-extrabold text-red-600 dark:text-red-400">{amount}</span>
                            <span className="text-[11px] text-gray-600 dark:text-gray-300">{who}</span>
                        </li>
                    ))}
                </ul>
                <p className="mt-3 text-[11px] font-semibold text-gray-600 dark:text-gray-300">Every figure here comes from a police complaint or a court reported case, not an estimate.</p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><ExternalLink className="h-4 w-4" />Official reporting and data</p>
                <div className="space-y-3">
                    {[
                        ['File a cybercrime complaint', 'https://cybercrime.gov.in'],
                        ['I4C, Indian Cyber Crime Coordination Centre', 'https://i4c.mha.gov.in'],
                        ['Sanchar Saathi, report a suspect number', 'https://sancharsaathi.gov.in'],
                        ['RBI list of registered lenders', 'https://www.rbi.org.in'],
                    ].map(([label, href]) => <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="flex gap-2 text-xs text-red-600 hover:text-red-800 dark:text-red-400"><ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />{label}</a>)}
                </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-2 flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white"><Share2 className="h-4 w-4" />Send this to your parents tonight</p>
                <p className="mb-4 text-xs text-gray-500 dark:text-gray-400">Four of the five people in this guide were over 38. Two were over 65. Nobody in your family will read a warning list, but everybody reads a real case.</p>
                <div className="grid grid-cols-2 gap-2">
                    <a href={`https://wa.me/?text=${encodeURIComponent(`${title} https://rakshaai.co/blog/cyber-fraud-case-studies-india`)}`} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-green-500 px-3 py-2 text-center text-xs font-semibold text-white hover:bg-green-600">WhatsApp</a>
                    <button onClick={share} className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200">Share</button>
                </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-red-800 to-slate-950 p-5 text-white">
                <p className="mb-2 text-sm font-bold">Money already gone? Do not wait until morning.</p>
                <p className="mb-4 text-xs text-red-100">The Indore professor got Rs 26.45 lakh of Rs 33 lakh back because police blocked 49 accounts in time. Shame costs more than the fraud does.</p>
                <a href="tel:1930" className="mb-2 flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-bold text-red-700"><Phone className="h-3.5 w-3.5" />Call 1930</a>
                <Link href="/blog/recover-money-online-fraud-india" className="block text-center text-xs font-semibold text-white underline">Open the fraud recovery guide</Link>
            </div>
        </aside>
    )
}
