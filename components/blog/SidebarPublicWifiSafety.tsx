'use client'

import Link from 'next/link'
import { ExternalLink, Phone, Share2, ShieldAlert, Wifi } from 'lucide-react'

interface Props { title: string; description: string }

export default function SidebarPublicWifiSafety({ title, description }: Props) {
    const share = async () => {
        if (typeof window === 'undefined') return
        if (navigator.share) {
            try { await navigator.share({ title, text: description, url: window.location.href }) } catch { /* Share dismissed. */ }
        } else {
            await navigator.clipboard.writeText(window.location.href)
        }
    }

    const sections = [
        ['Why public WiFi in India is a target', '#why-public-wifi-india'],
        ['The 4 ways hackers exploit public WiFi', '#four-wifi-attacks'],
        ['What data is actually at risk', '#what-data-is-at-risk'],
        ['How to stay safe on public WiFi', '#how-to-stay-safe-public-wifi'],
        ['Should you use a VPN in India', '#vpn-india-public-wifi'],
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
                <p className="p-4 text-xs leading-relaxed text-gray-700 dark:text-gray-200">Never open a banking app, a UPI app or any payment screen while you are on public WiFi. Switch to 4G or 5G mobile data first. It costs a few rupees. The alternative has cost people lakhs.</p>
            </div>

            <nav className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800" aria-label="Article contents">
                <p className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">Inside this guide</p>
                <ol className="space-y-3">
                    {sections.map(([label, href], index) => <li key={href}><a href={href} className="flex gap-2 text-xs text-gray-600 hover:text-blue-700 dark:text-gray-300 dark:hover:text-blue-400"><span className="font-bold text-blue-600">{index + 1}</span><span>{label}</span></a></li>)}
                </ol>
            </nav>

            <div className="rounded-2xl border-2 border-red-200 bg-red-50 p-5 dark:border-red-900 dark:bg-red-950/30">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400"><Wifi className="h-4 w-4" />The 4 public WiFi attacks</p>
                <ul className="space-y-2 text-xs text-gray-700 dark:text-gray-200">
                    {[
                        'Evil twin, a fake hotspot using the real network name',
                        'Man in the middle, every request routed through the attacker',
                        'Packet sniffing, unencrypted traffic read off the air',
                        'Malware and APK delivery through the network you joined',
                    ].map((item) => (
                        <li key={item} className="flex gap-2"><span className="mt-0.5 text-red-500">&#9654;</span><span>{item}</span></li>
                    ))}
                </ul>
                <p className="mt-3 text-[11px] font-semibold text-gray-600 dark:text-gray-300">All four stop mattering the moment you use mobile data for anything financial.</p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><ExternalLink className="h-4 w-4" />Official advisories and reporting</p>
                <div className="space-y-3">
                    {[
                        ['File a cybercrime complaint', 'https://cybercrime.gov.in'],
                        ['CERT-In digital safety advisories', 'https://www.cert-in.org.in'],
                        ['Maharashtra Cyber complaint portal', 'https://mhcyber.gov.in'],
                        ['ProtonVPN, free tier VPN', 'https://protonvpn.com'],
                    ].map(([label, href]) => <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="flex gap-2 text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400"><ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />{label}</a>)}
                </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-2 flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white"><Share2 className="h-4 w-4" />Send this to a frequent traveller</p>
                <p className="mb-4 text-xs text-gray-500 dark:text-gray-400">Airports, stations, hotels and cafes are where this happens. Anyone who works on the move needs the seven rules in this guide before their next trip.</p>
                <div className="grid grid-cols-2 gap-2">
                    <a href={`https://wa.me/?text=${encodeURIComponent(`${title} https://rakshaai.co/blog/public-wifi-safety-india`)}`} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-green-500 px-3 py-2 text-center text-xs font-semibold text-white hover:bg-green-600">WhatsApp</a>
                    <button onClick={share} className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200">Share</button>
                </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-blue-800 to-slate-950 p-5 text-white">
                <p className="mb-2 text-sm font-bold">Money already gone after using public WiFi?</p>
                <p className="mb-4 text-xs text-blue-100">Call 1930 and file at cybercrime.gov.in the same day. In the Mumbai CSMT case the five transactions cleared in 28 minutes, so the freeze window is measured in hours, not days.</p>
                <a href="tel:1930" className="mb-2 flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-bold text-blue-700"><Phone className="h-3.5 w-3.5" />Call 1930</a>
                <Link href="/blog/recover-money-online-fraud-india" className="block text-center text-xs font-semibold text-white underline">Open the fraud recovery guide</Link>
            </div>
        </aside>
    )
}
