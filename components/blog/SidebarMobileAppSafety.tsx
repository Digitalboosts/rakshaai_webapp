'use client'

import Link from 'next/link'
import { ExternalLink, Phone, Share2, ShieldAlert, Smartphone } from 'lucide-react'

interface Props { title: string; description: string }

export default function SidebarMobileAppSafety({ title, description }: Props) {
    const share = async () => {
        if (typeof window === 'undefined') return
        if (navigator.share) {
            try { await navigator.share({ title, text: description, url: window.location.href }) } catch { /* Share dismissed. */ }
        } else {
            await navigator.clipboard.writeText(window.location.href)
        }
    }

    const sections = [
        ['Why app safety matters more than ever', '#why-app-safety-matters'],
        ['The 5 dangerous app types in India', '#five-dangerous-app-types'],
        ['How to check any app before installing', '#how-to-check-app-is-safe'],
        ['Permissions no normal app should need', '#dangerous-permissions'],
        ['Audit the apps on your phone right now', '#audit-your-apps'],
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
                <p className="p-4 text-xs leading-relaxed text-gray-700 dark:text-gray-200">Never install an APK file sent over WhatsApp, SMS, email, or Telegram. No bank, no government department, and no company in India distributes its app that way.</p>
            </div>

            <nav className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800" aria-label="Article contents">
                <p className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">Inside this guide</p>
                <ol className="space-y-3">
                    {sections.map(([label, href], index) => <li key={href}><a href={href} className="flex gap-2 text-xs text-gray-600 hover:text-blue-700 dark:text-gray-300 dark:hover:text-blue-400"><span className="font-bold text-blue-600">{index + 1}</span><span>{label}</span></a></li>)}
                </ol>
            </nav>

            <div className="rounded-2xl border-2 border-red-200 bg-red-50 p-5 dark:border-red-900 dark:bg-red-950/30">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400"><Smartphone className="h-4 w-4" />Red flag permissions</p>
                <ul className="space-y-2 text-xs text-gray-700 dark:text-gray-200">
                    {['SMS access, it can read your OTPs', 'Full contacts access, harvested for blackmail', 'Call log access', 'Accessibility services, it can control your screen', 'Device administrator rights'].map((item) => (
                        <li key={item} className="flex gap-2"><span className="mt-0.5 text-red-500">&#9654;</span><span>{item}</span></li>
                    ))}
                </ul>
                <p className="mt-3 text-[11px] font-semibold text-gray-600 dark:text-gray-300">Loan apps, games, utility apps and KYC apps never need these.</p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><ExternalLink className="h-4 w-4" />Install and verify here only</p>
                <div className="space-y-3">
                    {[
                        ['Google Play Store', 'https://play.google.com'],
                        ['Apple App Store', 'https://www.apple.com/in/app-store/'],
                        ['RBI list of registered lenders', 'https://www.rbi.org.in'],
                        ['Report a fraud app on Chakshu', 'https://sancharsaathi.gov.in'],
                        ['File a cybercrime complaint', 'https://cybercrime.gov.in'],
                    ].map(([label, href]) => <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="flex gap-2 text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400"><ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />{label}</a>)}
                </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-2 flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white"><Share2 className="h-4 w-4" />Send this before they tap install</p>
                <p className="mb-4 text-xs text-gray-500 dark:text-gray-400">One forwarded APK is all it takes to empty a bank account. Warn your family group today.</p>
                <div className="grid grid-cols-2 gap-2">
                    <a href={`https://wa.me/?text=${encodeURIComponent(`${title} https://rakshaai.co/blog/mobile-app-safety-india`)}`} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-green-500 px-3 py-2 text-center text-xs font-semibold text-white hover:bg-green-600">WhatsApp</a>
                    <button onClick={share} className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200">Share</button>
                </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-blue-800 to-slate-950 p-5 text-white">
                <p className="mb-2 text-sm font-bold">Already installed a suspicious app?</p>
                <p className="mb-4 text-xs text-blue-100">Turn on airplane mode, uninstall it, then change your banking passwords from a different device. If money is gone, call 1930 now.</p>
                <a href="tel:1930" className="mb-2 flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-bold text-blue-700"><Phone className="h-3.5 w-3.5" />Call 1930</a>
                <Link href="/blog/recover-money-online-fraud-india" className="block text-center text-xs font-semibold text-white underline">Open the fraud recovery guide</Link>
            </div>
        </aside>
    )
}
