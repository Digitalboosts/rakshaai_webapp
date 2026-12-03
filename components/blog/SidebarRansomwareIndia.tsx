'use client'

import Link from 'next/link'
import { ExternalLink, Phone, Share2, ShieldAlert } from 'lucide-react'

interface Props { title: string; description: string }

export default function SidebarRansomwareIndia({ title, description }: Props) {
    const share = async () => {
        if (typeof window === 'undefined') return
        if (navigator.share) {
            try { await navigator.share({ title, text: description, url: window.location.href }) } catch { /* Share dismissed. */ }
        } else {
            await navigator.clipboard.writeText(window.location.href)
        }
    }

    const sections = [
        ['Ransomware in India, a growing crisis', '#ransomware-crisis-2026'],
        ['How ransomware attacks work', '#how-ransomware-works'],
        ['Who is being attacked in India', '#who-is-attacked'],
        ['Should you pay the ransom', '#should-you-pay'],
        ['How to protect your business or phone', '#how-to-protect'],
        ['What to do if attacked right now', '#what-to-do-now'],
        ['30 second Reel script', '#instagram-reel-script'],
        ['Frequently asked questions', '#frequently-asked-questions'],
        ['Sources and credits', '#sources-and-credits'],
    ]

    return (
        <aside className="space-y-5">
            <div className="overflow-hidden rounded-2xl border-2 border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/30">
                <div className="flex items-center gap-2 bg-gradient-to-r from-red-700 to-slate-900 px-4 py-3 text-white">
                    <ShieldAlert className="h-4 w-4" /><p className="text-xs font-bold uppercase tracking-wider">The one rule that matters</p>
                </div>
                <p className="p-4 text-xs leading-relaxed text-gray-700 dark:text-gray-200">Do not pay. Do not power off the machine. Disconnect it from every network, then report to CERT-In and a cybersecurity professional.</p>
            </div>

            <nav className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800" aria-label="Article contents">
                <p className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">Inside this ransomware guide</p>
                <ol className="space-y-3">
                    {sections.map(([label, href], index) => <li key={href}><a href={href} className="flex gap-2 text-xs text-gray-600 hover:text-red-700 dark:text-gray-300 dark:hover:text-red-400"><span className="font-bold text-red-600">{index + 1}</span><span>{label}</span></a></li>)}
                </ol>
            </nav>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><ExternalLink className="h-4 w-4" />Official help, free</p>
                <div className="space-y-3">
                    {[
                        ['Report the attack to CERT-In', 'https://www.cert-in.org.in'],
                        ['Check for a free decryption tool', 'https://www.nomoreransom.org'],
                        ['File a cybercrime complaint', 'https://cybercrime.gov.in'],
                    ].map(([label, href]) => <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="flex gap-2 text-xs text-indigo-600 hover:text-indigo-800 dark:text-indigo-400"><ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />{label}</a>)}
                </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-2 flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white"><Share2 className="h-4 w-4" />Warn your IT team</p>
                <p className="mb-4 text-xs text-gray-500 dark:text-gray-400">Send this guide to whoever manages backups at your business.</p>
                <div className="grid grid-cols-2 gap-2">
                    <a href={`https://wa.me/?text=${encodeURIComponent(`${title} https://rakshaai.co/blog/ransomware-india`)}`} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-green-500 px-3 py-2 text-center text-xs font-semibold text-white hover:bg-green-600">WhatsApp</a>
                    <button onClick={share} className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200">Share</button>
                </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-red-800 to-slate-950 p-5 text-white">
                <p className="mb-2 text-sm font-bold">Files locked right now?</p>
                <p className="mb-4 text-xs text-red-100">Disconnect from the network, do not pay, and report it immediately. Every minute matters.</p>
                <a href="https://www.cert-in.org.in" target="_blank" rel="noopener noreferrer" className="mb-2 flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-bold text-red-700"><Phone className="h-3.5 w-3.5" />Report to CERT-In</a>
                <Link href="/blog/recover-money-online-fraud-india" className="block text-center text-xs font-semibold text-white underline">Open the fraud recovery guide</Link>
            </div>
        </aside>
    )
}
