'use client'

import Link from 'next/link'
import { AlertTriangle, CheckCircle, ChevronRight, ExternalLink, Phone, Share2, Shield, XCircle } from 'lucide-react'

interface Props { title: string; description: string }

export default function SidebarMutualFundScam({ title, description }: Props) {
    const share = async () => {
        if (typeof window === 'undefined') return
        if (navigator.share) {
            try { await navigator.share({ title, text: description, url: window.location.href }) } catch { /* Share dismissed. */ }
        } else {
            await navigator.clipboard.writeText(window.location.href)
        }
    }

    const sections = [
        ['Why the fraud surge happened', '#why-fraud-surge'],
        ['6 mutual fund scam types', '#six-scam-types'],
        ['Real Indian cases', '#real-cases'],
        ['How to verify any MF offer', '#how-to-verify'],
        ['Red flags to watch for', '#red-flags'],
        ['Safe MF platforms in India', '#safe-platforms'],
        ['30 second Reel script', '#instagram-reel-script'],
        ['Frequently asked questions', '#frequently-asked-questions'],
        ['Sources and credits', '#sources-and-credits'],
    ]

    return (
        <aside className="space-y-5">
            <div className="overflow-hidden rounded-2xl border-2 border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950/40">
                <div className="flex items-center gap-2 bg-red-500 px-4 py-3">
                    <AlertTriangle className="h-4 w-4 flex-shrink-0 text-white" />
                    <p className="text-xs font-bold uppercase tracking-wider text-white">Already paid a fake advisor?</p>
                </div>
                <div className="space-y-2.5 p-4">
                    {['Stop all further payments immediately', 'Screenshot the app, chat and payment receipts', 'Call 1930 right now', 'File at SEBI SCORES: scores.gov.in', 'File at cybercrime.gov.in', 'Report at rakshaai.co to warn others'].map((step, i) => (
                        <div key={step} className="flex items-start gap-3">
                            <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">{i + 1}</span>
                            <span className="text-sm font-medium leading-snug text-gray-800 dark:text-gray-200">{step}</span>
                        </div>
                    ))}
                    <a href="tel:1930" className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-red-500 py-2.5 text-sm font-bold text-white transition-colors hover:bg-red-600">
                        <Phone className="h-4 w-4" />Call 1930 Now
                    </a>
                </div>
            </div>

            <nav className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800" aria-label="Article contents">
                <p className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">Inside this guide</p>
                <ol className="space-y-3">
                    {sections.map(([label, href], index) => <li key={href}><a href={href} className="flex gap-2 text-xs text-gray-600 hover:text-indigo-700 dark:text-gray-300 dark:hover:text-indigo-400"><span className="font-bold text-indigo-600">{index + 1}</span><span>{label}</span></a></li>)}
                </ol>
            </nav>

            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-800 dark:bg-amber-950/30">
                <p className="mb-4 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">Fastest red flag check</p>
                <div className="space-y-2.5">
                    {['Guaranteed or fixed returns on a mutual fund', 'App installed from a link, not the Play Store', 'Balance grows but withdrawal stays blocked', 'Payment asked to a personal UPI ID'].map((flag) => (
                        <div key={flag} className="flex items-start gap-2.5">
                            <XCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-red-500" />
                            <span className="text-xs leading-relaxed text-gray-700 dark:text-gray-300">{flag}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-purple-50 p-5 dark:border-indigo-800 dark:from-indigo-950/60 dark:to-purple-950/60">
                <div className="mb-3 flex items-center gap-2">
                    <div className="rounded-lg bg-indigo-100 p-2 dark:bg-indigo-900"><Shield className="h-4 w-4 text-indigo-600 dark:text-indigo-400" /></div>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">Verify any advisor or app free</p>
                </div>
                <p className="mb-4 text-xs leading-relaxed text-gray-600 dark:text-gray-400">Check a phone number, UPI ID or website linked to a mutual fund offer before you pay.</p>
                <Link href="/website-safety-checker" className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700">
                    Check now<ChevronRight className="h-4 w-4" />
                </Link>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">SEBI and AMFI check (2 min)</p>
                <div className="space-y-2.5">
                    {[
                        { ok: true, text: 'Get the SEBI registration number (format INA000XXXXXX)' },
                        { ok: true, text: 'Search sebi.gov.in, Intermediaries, Investment Adviser' },
                        { ok: true, text: 'Cross-check amfiindia.com, Registered MF Distributors' },
                        { ok: true, text: 'Verify the UPI ID or bank account on SEBI Check' },
                        { ok: false, text: 'No matching entry means an illegal operator, report it' },
                    ].map((item) => (
                        <div key={item.text} className="flex items-start gap-2.5">
                            {item.ok ? <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-500" /> : <XCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-red-400" />}
                            <span className="text-xs leading-relaxed text-gray-600 dark:text-gray-400">{item.text}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white"><Share2 className="h-4 w-4" />Share this guide</p>
                <p className="mb-4 text-xs text-gray-500 dark:text-gray-400">Fake SIP offers spread fastest on WhatsApp. Send this before someone you know pays.</p>
                <div className="grid grid-cols-2 gap-2">
                    <a href={`https://wa.me/?text=${encodeURIComponent(`${title} https://rakshaai.co/blog/mutual-fund-scam-india`)}`} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-green-500 px-3 py-2 text-center text-xs font-semibold text-white hover:bg-green-600">WhatsApp</a>
                    <button onClick={share} className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200">Share</button>
                </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><ExternalLink className="h-4 w-4" />Official checks</p>
                <div className="space-y-2.5">
                    {[
                        ['sebi.gov.in, Investment Adviser search', 'https://sebi.gov.in'],
                        ['amfiindia.com, Registered MF Distributors', 'https://www.amfiindia.com'],
                        ['SEBI Check, verify UPI and bank account', 'https://siportal.sebi.gov.in/intermediary/sebi-check'],
                        ['SCORES, SEBI investor grievances', 'https://scores.sebi.gov.in'],
                    ].map(([label, href]) => <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="flex gap-2 text-xs text-indigo-600 hover:text-indigo-800 dark:text-indigo-400"><ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />{label}</a>)}
                </div>
            </div>
        </aside>
    )
}
