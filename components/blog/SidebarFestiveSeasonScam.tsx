'use client'

import Link from 'next/link'
import { BadgeIndianRupee, ExternalLink, Phone, ShieldAlert, Share2, Sparkles } from 'lucide-react'

interface Props { title: string; description: string }

export default function SidebarFestiveSeasonScam({ title, description }: Props) {
    const share = async () => {
        if (typeof window === 'undefined') return
        if (navigator.share) {
            try { await navigator.share({ title, text: description, url: window.location.href }) } catch { /* Share dismissed. */ }
        } else {
            await navigator.clipboard.writeText(window.location.href)
        }
    }

    const sections = [
        ['Why the festive season is peak scam season', '#why-peak-season'],
        ['The 7 festive scam types', '#seven-scam-types'],
        ['Fake big sale websites', '#scam-1-fake-sale-sites'],
        ['Fake Diwali gifting portals', '#scam-2-gifting-portals'],
        ['WhatsApp festive offer forwards', '#scam-3-whatsapp-forwards'],
        ['Charity and donation scams', '#scam-4-charity-scams'],
        ['Counterfeit festive products', '#scam-5-counterfeit-products'],
        ['Fake event booking sites', '#scam-6-event-booking'],
        ['Cashback and reward point fraud', '#scam-7-cashback-fraud'],
        ['Festive safe shopping rules', '#safe-shopping-rules'],
        ['How to verify a festive offer', '#how-to-verify'],
        ['30 second Reel script', '#instagram-reel-script'],
        ['Frequently asked questions', '#frequently-asked-questions'],
        ['Sources and credits', '#sources-and-credits'],
    ]

    const festiveDates = [
        ['Sharad Navratri', '11 to 19 October 2026'],
        ['Dussehra', '19 October 2026'],
        ['Dhanteras', '6 November 2026'],
        ['Diwali', '8 November 2026'],
    ]

    const formats = [
        ['Fake big sale website', 'Cloned Flipkart or Amazon for the season'],
        ['Fake gifting portal', 'Corporate gift orders collected, never delivered'],
        ['WhatsApp offer forwards', 'Fake coupons, lucky draws and APK files'],
        ['Festival charity scam', 'Unverified QR codes near pandals and temples'],
        ['Counterfeit products', 'Fake hallmarked gold, non genuine electronics'],
        ['Fake event booking', 'Garba and dandiya passes that do not exist'],
        ['Cashback fraud', 'Fake bank portals that harvest card details'],
    ]

    return (
        <aside className="space-y-5">
            <div className="overflow-hidden rounded-2xl border-2 border-amber-300 bg-amber-50 dark:border-amber-900 dark:bg-amber-950/30">
                <div className="flex items-center gap-2 bg-gradient-to-r from-red-700 to-amber-700 px-4 py-3 text-white">
                    <Sparkles className="h-4 w-4" /><p className="text-xs font-bold uppercase tracking-wider">Scam season starts before you do</p>
                </div>
                <p className="p-4 text-xs leading-relaxed text-gray-700 dark:text-gray-200">McAfee festive research for India found 69 percent of festive shoppers were exposed to scams, around one in three fell victim, and 37 percent of those victims lost money. The fraud is not new in October. It just stops looking strange, because urgency and unfamiliar sellers are normal during the season.</p>
            </div>

            <nav className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800" aria-label="Article contents">
                <p className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">On this page</p>
                <ol className="space-y-3">
                    {sections.map(([label, href], index) => <li key={href}><a href={href} className="flex gap-2 text-xs text-gray-600 hover:text-red-700 dark:text-gray-300 dark:hover:text-amber-400"><span className="font-bold text-red-600">{index + 1}</span><span>{label}</span></a></li>)}
                </ol>
            </nav>

            <div className="rounded-2xl border-2 border-amber-200 bg-white p-5 dark:border-amber-900 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><Sparkles className="h-4 w-4" />Festive calendar 2026</p>
                <ul className="space-y-2">
                    {festiveDates.map(([name, date]) => (
                        <li key={name} className="flex items-baseline justify-between gap-3 border-b border-dashed border-gray-200 pb-2 last:border-0 last:pb-0 dark:border-gray-700">
                            <span className="text-sm font-bold text-gray-900 dark:text-white">{name}</span>
                            <span className="text-[11px] font-semibold text-red-600 dark:text-amber-400">{date}</span>
                        </li>
                    ))}
                </ul>
                <p className="mt-3 text-[11px] text-gray-600 dark:text-gray-300">Fake sale domains are registered weeks ahead of these dates. Anything created in the run up, with no reviews and no business identity, is a shop built to close.</p>
            </div>

            <div className="rounded-2xl border-2 border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><ShieldAlert className="h-4 w-4" />The seven festive formats</p>
                <ul className="space-y-2.5">
                    {formats.map(([name, pattern]) => (
                        <li key={name} className="border-b border-dashed border-gray-200 pb-2 last:border-0 last:pb-0 dark:border-gray-700">
                            <p className="text-sm font-extrabold text-red-600 dark:text-amber-400">{name}</p>
                            <p className="text-[11px] text-gray-600 dark:text-gray-300">{pattern}</p>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="rounded-2xl border-2 border-amber-200 bg-white p-5 dark:border-amber-900 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><BadgeIndianRupee className="h-4 w-4" />Before you pay this season</p>
                <ul className="space-y-2 text-xs text-gray-700 dark:text-gray-200">
                    <li>Type the sale URL yourself, never open it from an SMS or a forward</li>
                    <li>Read the discount in rupees, not in percentages, then ask who would give that away</li>
                    <li>Credit card or cash on delivery for new sellers, never UPI to a personal ID</li>
                    <li>Read cashback offers inside your bank app, never through a link</li>
                    <li>Verify a gold hallmark HUID in the BIS CARE app before paying, in the shop</li>
                    <li>Screenshot the listing, the price, the chat and the payment confirmation</li>
                </ul>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><ExternalLink className="h-4 w-4" />Verify and report</p>
                <div className="space-y-3">
                    {[
                        ['Check a sale website at RakshaAI', '/website-safety-checker'],
                        ['File a cybercrime complaint', 'https://cybercrime.gov.in'],
                        ['National Consumer Helpline, 1915', 'https://consumerhelpline.gov.in'],
                        ['GiveIndia, verified charities', 'https://www.giveindia.org'],
                        ['BIS CARE, verify a gold HUID', 'https://www.bis.gov.in'],
                    ].map(([label, href]) => href.startsWith('/')
                        ? <Link key={href} href={href} className="flex gap-2 text-xs text-red-700 hover:text-red-900 dark:text-amber-400"><ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />{label}</Link>
                        : <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="flex gap-2 text-xs text-red-700 hover:text-red-900 dark:text-amber-400"><ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />{label}</a>
                    )}
                </div>
                <p className="mt-3 text-[11px] text-gray-500 dark:text-gray-400">Cybercrime helpline: 1930. National Consumer Helpline: 1915. Both are toll free from India.</p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-2 flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white"><Share2 className="h-4 w-4" />Send this to your family group</p>
                <p className="mb-4 text-xs text-gray-500 dark:text-gray-400">More than 1,000 people paid Rs 3,000 each for counterfeit garba season passes in one Mumbai case. The passes came with holograms. Share this before the shopping starts, not after.</p>
                <div className="grid grid-cols-2 gap-2">
                    <a href={`https://wa.me/?text=${encodeURIComponent(`${title} https://rakshaai.co/blog/festive-season-scam-india`)}`} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-green-500 px-3 py-2 text-center text-xs font-semibold text-white hover:bg-green-600">WhatsApp</a>
                    <button onClick={share} className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200">Share</button>
                </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-red-800 to-amber-900 p-5 text-white">
                <p className="mb-2 text-sm font-bold">Already paid a festive sale site?</p>
                <p className="mb-4 text-xs text-amber-100">Call 1930 inside the first hour and file at cybercrime.gov.in the same day. Raise a chargeback with your bank in writing if you paid by card, and file at consumerhelpline.gov.in on 1915 for non delivery or a counterfeit product.</p>
                <a href="tel:1930" className="mb-2 flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-bold text-red-800"><Phone className="h-3.5 w-3.5" />Call 1930</a>
                <Link href="/blog/recover-money-online-fraud-india" className="block text-center text-xs font-semibold text-white underline">Open the fraud recovery guide</Link>
            </div>
        </aside>
    )
}
