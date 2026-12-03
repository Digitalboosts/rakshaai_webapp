'use client'

import Link from 'next/link'
import { Bot, ExternalLink, Phone, Share2, ShieldAlert } from 'lucide-react'

interface Props { title: string; description: string }

export default function SidebarAiScam({ title, description }: Props) {
    const share = async () => {
        if (typeof window === 'undefined') return
        if (navigator.share) {
            try { await navigator.share({ title, text: description, url: window.location.href }) } catch { /* Share dismissed. */ }
        } else {
            await navigator.clipboard.writeText(window.location.href)
        }
    }

    const sections = [
        ['Why AI changed fraud forever in India', '#why-ai-changed-fraud'],
        ['The 6 ways AI is used to scam Indians', '#six-ai-scam-uses'],
        ['How to detect AI being used against you', '#how-to-detect-ai-scam'],
        ['IT Amendment Rules 2026 and AI fraud law', '#india-ai-fraud-law'],
        ['30 second Reel script', '#instagram-reel-script'],
        ['Frequently asked questions', '#frequently-asked-questions'],
        ['Sources and credits', '#sources-and-credits'],
    ]

    return (
        <aside className="space-y-5">
            <div className="overflow-hidden rounded-2xl border-2 border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-950/30">
                <div className="flex items-center gap-2 bg-gradient-to-r from-blue-700 to-slate-900 px-4 py-3 text-white">
                    <ShieldAlert className="h-4 w-4" /><p className="text-xs font-bold uppercase tracking-wider">The one rule that matters</p>
                </div>
                <p className="p-4 text-xs leading-relaxed text-gray-700 dark:text-gray-200">AI can fake a voice, a face, a document and a perfectly written email. It cannot answer a phone it does not own. Hang up and call back on your saved number before any money moves.</p>
            </div>

            <nav className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800" aria-label="Article contents">
                <p className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">Inside this guide</p>
                <ol className="space-y-3">
                    {sections.map(([label, href], index) => <li key={href}><a href={href} className="flex gap-2 text-xs text-gray-600 hover:text-blue-700 dark:text-gray-300 dark:hover:text-blue-400"><span className="font-bold text-blue-600">{index + 1}</span><span>{label}</span></a></li>)}
                </ol>
            </nav>

            <div className="rounded-2xl border-2 border-red-200 bg-red-50 p-5 dark:border-red-900 dark:bg-red-950/30">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400"><Bot className="h-4 w-4" />The 6 AI fraud types</p>
                <ul className="space-y-2 text-xs text-gray-700 dark:text-gray-200">
                    {[
                        'Voice cloning, fake family emergency calls',
                        'Deepfake videos, celebrity investment fraud',
                        'AI phishing, personalised and grammatically perfect',
                        'Chatbot and voicebot customer care impersonation',
                        'AI generated documents that bypass video KYC',
                        'Automated scam call centres running at scale',
                    ].map((item) => (
                        <li key={item} className="flex gap-2"><span className="mt-0.5 text-red-500">&#9654;</span><span>{item}</span></li>
                    ))}
                </ul>
                <p className="mt-3 text-[11px] font-semibold text-gray-600 dark:text-gray-300">Every one is an old scam with a new delivery layer.</p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><ExternalLink className="h-4 w-4" />Report AI fraud here</p>
                <div className="space-y-3">
                    {[
                        ['File a cybercrime complaint', 'https://cybercrime.gov.in'],
                        ['Report a call or message on Chakshu', 'https://sancharsaathi.gov.in'],
                        ['CERT-In threat advisories', 'https://www.cert-in.org.in'],
                        ['PIB Fact Check', 'https://factcheck.pib.gov.in'],
                    ].map(([label, href]) => <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="flex gap-2 text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400"><ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />{label}</a>)}
                </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-2 flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white"><Share2 className="h-4 w-4" />Set a family code word today</p>
                <p className="mb-4 text-xs text-gray-500 dark:text-gray-400">Three seconds of a public reel is enough to clone a voice. Send this to your parents and agree on one word that must be said in any emergency call.</p>
                <div className="grid grid-cols-2 gap-2">
                    <a href={`https://wa.me/?text=${encodeURIComponent(`${title} https://rakshaai.co/blog/ai-scam-india`)}`} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-green-500 px-3 py-2 text-center text-xs font-semibold text-white hover:bg-green-600">WhatsApp</a>
                    <button onClick={share} className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200">Share</button>
                </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-blue-800 to-slate-950 p-5 text-white">
                <p className="mb-2 text-sm font-bold">Already paid after an AI call or video?</p>
                <p className="mb-4 text-xs text-blue-100">Speed is everything. Call 1930 and file at cybercrime.gov.in the same day so the receiving account can be frozen before the money is layered away.</p>
                <a href="tel:1930" className="mb-2 flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-bold text-blue-700"><Phone className="h-3.5 w-3.5" />Call 1930</a>
                <Link href="/blog/recover-money-online-fraud-india" className="block text-center text-xs font-semibold text-white underline">Open the fraud recovery guide</Link>
            </div>
        </aside>
    )
}
