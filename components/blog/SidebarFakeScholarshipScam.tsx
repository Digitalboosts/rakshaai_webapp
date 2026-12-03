'use client'

import Link from 'next/link'
import { ExternalLink, GraduationCap, Phone, Share2 } from 'lucide-react'

interface Props { title: string; description: string }

export default function SidebarFakeScholarshipScam({ title, description }: Props) {
    const share = async () => {
        if (typeof window === 'undefined') return
        if (navigator.share) {
            try { await navigator.share({ title, text: description, url: window.location.href }) } catch { /* Share dismissed. */ }
        } else {
            await navigator.clipboard.writeText(window.location.href)
        }
    }

    const sections = [
        ['Why scholarship season is scam season', '#peak-scam-season'],
        ['The 6 scholarship and loan scam types', '#six-scam-types'],
        ['How to verify any scholarship is real', '#how-to-verify'],
        ['Official scholarship portals to bookmark', '#official-portals'],
        ['30 second Reel script', '#instagram-reel-script'],
        ['Frequently asked questions', '#frequently-asked-questions'],
        ['Sources and credits', '#sources-and-credits'],
    ]

    return (
        <aside className="space-y-5">
            <div className="overflow-hidden rounded-2xl border-2 border-indigo-200 bg-indigo-50 dark:border-indigo-900 dark:bg-indigo-950/30">
                <div className="flex items-center gap-2 bg-gradient-to-r from-indigo-700 to-slate-900 px-4 py-3 text-white">
                    <GraduationCap className="h-4 w-4" /><p className="text-xs font-bold uppercase tracking-wider">The one rule that matters</p>
                </div>
                <p className="p-4 text-xs leading-relaxed text-gray-700 dark:text-gray-200">Real scholarships never charge a fee. If a scholarship or loan message asks for payment before you receive money, it is a scam.</p>
            </div>

            <nav className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800" aria-label="Article contents">
                <p className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">Inside this guide</p>
                <ol className="space-y-3">
                    {sections.map(([label, href], index) => <li key={href}><a href={href} className="flex gap-2 text-xs text-gray-600 hover:text-indigo-700 dark:text-gray-300 dark:hover:text-indigo-400"><span className="font-bold text-indigo-600">{index + 1}</span><span>{label}</span></a></li>)}
                </ol>
            </nav>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><ExternalLink className="h-4 w-4" />Verify here, official only</p>
                <div className="space-y-3">
                    {[
                        ['National Scholarship Portal', 'https://scholarships.gov.in'],
                        ['AICTE scholarships', 'https://www.aicte-india.org'],
                        ['UGC scholarships', 'https://www.ugc.gov.in'],
                        ['Vidya Lakshmi education loans', 'https://www.vidyalakshmi.co.in'],
                        ['File a cybercrime complaint', 'https://cybercrime.gov.in'],
                    ].map(([label, href]) => <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="flex gap-2 text-xs text-indigo-600 hover:text-indigo-800 dark:text-indigo-400"><ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />{label}</a>)}
                </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-2 flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white"><Share2 className="h-4 w-4" />Warn every student you know</p>
                <p className="mb-4 text-xs text-gray-500 dark:text-gray-400">Send this guide before someone pays a fake processing fee.</p>
                <div className="grid grid-cols-2 gap-2">
                    <a href={`https://wa.me/?text=${encodeURIComponent(`${title} https://rakshaai.co/blog/fake-scholarship-scam-india`)}`} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-green-500 px-3 py-2 text-center text-xs font-semibold text-white hover:bg-green-600">WhatsApp</a>
                    <button onClick={share} className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200">Share</button>
                </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-indigo-800 to-slate-950 p-5 text-white">
                <p className="mb-2 text-sm font-bold">Already paid a fake fee?</p>
                <p className="mb-4 text-xs text-indigo-100">Call 1930 now and ask your bank to dispute the transaction. Every minute matters.</p>
                <a href="tel:1930" className="mb-2 flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-bold text-indigo-700"><Phone className="h-3.5 w-3.5" />Call 1930</a>
                <Link href="/blog/recover-money-online-fraud-india" className="block text-center text-xs font-semibold text-white underline">Open the fraud recovery guide</Link>
            </div>
        </aside>
    )
}
