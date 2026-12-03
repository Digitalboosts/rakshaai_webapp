'use client'

import Link from 'next/link'
import { BadgeIndianRupee, ExternalLink, MessageSquareWarning, Phone, Share2, ShieldAlert, Zap } from 'lucide-react'

interface Props { title: string; description: string }

export default function SidebarElectricityBillScam({ title, description }: Props) {
    const share = async () => {
        if (typeof window === 'undefined') return
        if (navigator.share) {
            try { await navigator.share({ title, text: description, url: window.location.href }) } catch { /* Share dismissed. */ }
        } else {
            await navigator.clipboard.writeText(window.location.href)
        }
    }

    const sections = [
        ['Why this scam works on almost everyone', '#why-it-works'],
        ['The 3 variants of the scam', '#three-variants'],
        ['Variant 1, the disconnect SMS', '#variant-1-disconnect-sms'],
        ['Variant 2, the fake officer call', '#variant-2-fake-officer-call'],
        ['Variant 3, the WhatsApp update link', '#variant-3-whatsapp-link'],
        ['The one fact that exposes every version', '#the-one-fact'],
        ['Documented Indian cases', '#documented-cases'],
        ['How to check your real bill and due date', '#check-your-real-bill'],
        ['Official electricity board portals', '#official-portals'],
        ['If you already paid the scammer', '#already-paid'],
        ['30 second Reel script', '#instagram-reel-script'],
        ['Frequently asked questions', '#frequently-asked-questions'],
        ['Sources and credits', '#sources-and-credits'],
    ]

    const variants = [
        ['The disconnect SMS', 'A 10 digit number threatens a cut tonight and demands UPI payment'],
        ['The fake officer call', 'A caller posing as the department asks you to call back or install an app'],
        ['The WhatsApp update link', 'A bill update link that harvests card, net banking or an APK install'],
    ]

    const keyNumbers = [
        ['Cyber fraud lost in India, 2025', 'Rs 22,495 crore'],
        ['Cybercrime cases, 2025', '28.15 lakh, up 24 percent'],
        ['Chakshu fraud reports, 2025', '5.19 lakh'],
        ['Mobile connections disconnected', '39.43 lakh'],
        ['SMS templates blocked', '1.31 lakh'],
    ]

    const tells = [
        ['10 digit sender', 'A real board texts from a registered header like VM-MSEDCL, never a mobile number'],
        ['Tonight, 2 hours, immediately', 'Section 56 of the Electricity Act needs 15 clear days of written notice'],
        ['Call this officer', 'Real boards publish one helpline, they do not route you to a personal number'],
        ['Pay to this UPI ID', 'A board collects into a corporate account through its own portal or BBPS'],
        ['Install this app to verify', 'No board asks for AnyDesk, QuickSupport, TeamViewer or an APK file'],
    ]

    return (
        <aside className="space-y-5">
            <div className="overflow-hidden rounded-2xl border-2 border-amber-300 bg-amber-50 dark:border-amber-900 dark:bg-amber-950/30">
                <div className="flex items-center gap-2 bg-gradient-to-r from-blue-900 to-amber-600 px-4 py-3 text-white">
                    <Zap className="h-4 w-4" /><p className="text-xs font-bold uppercase tracking-wider">The rule that ends every version</p>
                </div>
                <p className="p-4 text-xs leading-relaxed text-gray-700 dark:text-gray-200">No electricity board in India can disconnect you tonight over an unpaid bill. Section 56 of the Electricity Act, 2003 requires not less than fifteen clear days of written notice. Any message that says tonight, in two hours, or immediately has already told you it is fake.</p>
            </div>

            <nav className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800" aria-label="Article contents">
                <p className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">On this page</p>
                <ol className="space-y-3">
                    {sections.map(([label, href], index) => <li key={href}><a href={href} className="flex gap-2 text-xs text-gray-600 hover:text-blue-700 dark:text-gray-300 dark:hover:text-amber-400"><span className="font-bold text-blue-700 dark:text-amber-400">{index + 1}</span><span>{label}</span></a></li>)}
                </ol>
            </nav>

            <div className="rounded-2xl border-2 border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><MessageSquareWarning className="h-4 w-4" />The three variants</p>
                <ul className="space-y-2.5">
                    {variants.map(([name, pattern]) => (
                        <li key={name} className="border-b border-dashed border-gray-200 pb-2 last:border-0 last:pb-0 dark:border-gray-700">
                            <p className="text-sm font-extrabold text-blue-800 dark:text-amber-400">{name}</p>
                            <p className="text-[11px] text-gray-600 dark:text-gray-300">{pattern}</p>
                        </li>
                    ))}
                </ul>
                <p className="mt-3 text-[11px] text-gray-600 dark:text-gray-300">All three share the same three parts: urgency, an unknown contact, and payment to a personal ID.</p>
            </div>

            <div className="rounded-2xl border-2 border-red-200 bg-white p-5 dark:border-red-900 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><ShieldAlert className="h-4 w-4" />Five tells in the message itself</p>
                <ul className="space-y-2.5">
                    {tells.map(([name, detail]) => (
                        <li key={name} className="border-b border-dashed border-gray-200 pb-2 last:border-0 last:pb-0 dark:border-gray-700">
                            <p className="text-sm font-bold text-gray-900 dark:text-white">{name}</p>
                            <p className="text-[11px] text-gray-600 dark:text-gray-300">{detail}</p>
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
                            <span className="shrink-0 text-[11px] font-bold text-blue-700 dark:text-amber-400">{value}</span>
                        </li>
                    ))}
                </ul>
                <p className="mt-3 text-[11px] text-gray-600 dark:text-gray-300">Ministry of Home Affairs cybercrime data for 2025, and the Department of Telecommunications reply in the Rajya Sabha on 5 February 2026.</p>
            </div>

            <div className="rounded-2xl border-2 border-amber-200 bg-white p-5 dark:border-amber-900 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><Zap className="h-4 w-4" />Official portals, bookmark these</p>
                <ul className="space-y-2 text-xs text-gray-700 dark:text-gray-200">
                    <li><strong>Maharashtra</strong> mahadiscom.in, helpline 1912</li>
                    <li><strong>Karnataka</strong> bescom.co.in, helpline 1912</li>
                    <li><strong>Delhi</strong> bsesdelhi.com and ndpl.in</li>
                    <li><strong>Mumbai</strong> tatapower.com and adanielectricity.com</li>
                    <li><strong>Gujarat</strong> torrentpower.com and the state DISCOM sites</li>
                    <li><strong>Everywhere else</strong> your board official .co.in or .gov.in site, or Bharat BillPay</li>
                </ul>
                <p className="mt-3 text-[11px] text-gray-500 dark:text-gray-400">Type the address yourself. Never reach a payment page through a link in an SMS or a WhatsApp message.</p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><ExternalLink className="h-4 w-4" />Check and report</p>
                <div className="space-y-3">
                    {[
                        ['Check the link before you open it', '/website-safety-checker'],
                        ['Check the sender number at RakshaAI', '/phone-number-checker'],
                        ['Report the SMS to TRAI, forward to 1909', 'https://trai.gov.in'],
                        ['Report the number at Chakshu, Sanchar Saathi', 'https://sancharsaathi.gov.in/sfc/'],
                        ['File a cybercrime complaint', 'https://cybercrime.gov.in'],
                    ].map(([label, href]) => href.startsWith('/')
                        ? <Link key={href} href={href} className="flex gap-2 text-xs text-blue-700 hover:text-blue-900 dark:text-amber-400"><ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />{label}</Link>
                        : <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="flex gap-2 text-xs text-blue-700 hover:text-blue-900 dark:text-amber-400"><ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />{label}</a>
                    )}
                </div>
                <p className="mt-3 text-[11px] text-gray-500 dark:text-gray-400">Cybercrime helpline 1930. TRAI spam reporting 1909. Electricity helpline 1912 in most states. All toll free from India.</p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-2 flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white"><Share2 className="h-4 w-4" />Send this to your parents today</p>
                <p className="mb-4 text-xs text-gray-500 dark:text-gray-400">A 66 year old retired officer in Jalandhar lost Rs 1.2 lakh to one of these messages after installing an app a caller told him to install. Senior citizens filed 1,03,488 cyber fraud complaints in India in 2025. This is the message they will receive next.</p>
                <div className="grid grid-cols-2 gap-2">
                    <a href={`https://wa.me/?text=${encodeURIComponent(`${title} https://rakshaai.co/blog/electricity-bill-scam-india`)}`} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-green-500 px-3 py-2 text-center text-xs font-semibold text-white hover:bg-green-600">WhatsApp</a>
                    <button onClick={share} className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200">Share</button>
                </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-blue-900 to-amber-800 p-5 text-white">
                <p className="mb-2 text-sm font-bold">Already paid, or already installed the app?</p>
                <p className="mb-4 text-xs text-blue-100">Call 1930 in the first hour with the UPI ID and the amount. Put the phone in aeroplane mode, uninstall the app, and change your net banking password from a different device. Then file at cybercrime.gov.in the same day.</p>
                <a href="tel:1930" className="mb-2 flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-bold text-blue-900"><Phone className="h-3.5 w-3.5" />Call 1930</a>
                <Link href="/blog/got-scammed-online-india-what-to-do" className="block text-center text-xs font-semibold text-white underline">Open the first 30 minutes guide</Link>
            </div>
        </aside>
    )
}
