'use client'

import Link from 'next/link'
import { ExternalLink, Phone, Search, Share2, ShieldAlert } from 'lucide-react'

interface Props { title: string; description: string }

export default function SidebarSocialMediaCloning({ title, description }: Props) {
    const share = async () => {
        if (typeof window === 'undefined') return
        if (navigator.share) {
            try { await navigator.share({ title, text: description, url: window.location.href }) } catch { /* Share dismissed. */ }
        } else {
            await navigator.clipboard.writeText(window.location.href)
        }
    }

    const sections = [
        ['What account cloning actually is', '#what-is-cloning'],
        ['The 4 types of cloning in India', '#four-types'],
        ['Type 1: Instagram and Facebook', '#type-1-instagram-facebook'],
        ['Type 2: WhatsApp and OTP takeover', '#type-2-whatsapp'],
        ['Type 3: LinkedIn business fraud', '#type-3-linkedin'],
        ['Type 4: YouTube and X channels', '#type-4-youtube'],
        ['How a clone is used on your contacts', '#how-scammers-use-it'],
        ['How to detect if you were cloned', '#how-to-detect'],
        ['How to protect your account', '#how-to-protect'],
        ['What to do if already cloned', '#already-cloned'],
        ['What Indian law gives you', '#what-the-law-says'],
        ['30 second Reel script', '#instagram-reel-script'],
        ['Frequently asked questions', '#frequently-asked-questions'],
        ['Sources and credits', '#sources-and-credits'],
    ]

    const selfCheck = [
        ['Search logged out', 'Your name on Instagram, Facebook, LinkedIn'],
        ['Ask 3 circles', 'Family, work, and one friend outside both'],
        ['Sent requests', 'You should recognise every pending one'],
        ['Login Activity', 'Instagram, Settings, Security, unknown devices'],
        ['Google Alerts', 'Your own name at google.com/alerts'],
    ]

    return (
        <aside className="space-y-5">
            <div className="overflow-hidden rounded-2xl border-2 border-purple-200 bg-purple-50 dark:border-purple-900 dark:bg-purple-950/30">
                <div className="flex items-center gap-2 bg-gradient-to-r from-purple-700 to-slate-900 px-4 py-3 text-white">
                    <ShieldAlert className="h-4 w-4" /><p className="text-xs font-bold uppercase tracking-wider">Nothing of yours was stolen</p>
                </div>
                <p className="p-4 text-xs leading-relaxed text-gray-700 dark:text-gray-200">A cloned account is not a hack. Your password still works and your posts are untouched, which is why changing your password does nothing. The account is a separate copy wearing your face, and the people who pay for it are your friends. Speed of warning matters more than any security setting once a clone is live.</p>
            </div>

            <nav className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800" aria-label="Article contents">
                <p className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">On this page</p>
                <ol className="space-y-3">
                    {sections.map(([label, href], index) => <li key={href}><a href={href} className="flex gap-2 text-xs text-gray-600 hover:text-purple-700 dark:text-gray-300 dark:hover:text-purple-400"><span className="font-bold text-purple-600">{index + 1}</span><span>{label}</span></a></li>)}
                </ol>
            </nav>

            <div className="rounded-2xl border-2 border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><Search className="h-4 w-4" />The 3 minute self check</p>
                <ul className="space-y-2.5">
                    {selfCheck.map(([step, how]) => (
                        <li key={step} className="border-b border-dashed border-gray-200 pb-2 last:border-0 last:pb-0 dark:border-gray-700">
                            <p className="text-sm font-extrabold text-purple-600 dark:text-purple-400">{step}</p>
                            <p className="text-[11px] text-gray-600 dark:text-gray-300">{how}</p>
                        </li>
                    ))}
                </ul>
                <p className="mt-3 text-[11px] font-semibold text-gray-600 dark:text-gray-300">Search in a private window. Cloners often block the person they are copying, so a logged in search can look clean.</p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400"><ExternalLink className="h-4 w-4" />Report and escalate</p>
                <div className="space-y-3">
                    {[
                        ['File an impersonation complaint', 'https://cybercrime.gov.in'],
                        ['Grievance Appellate Committee appeal', 'https://gac.gov.in'],
                        ['Sanchar Saathi, report a suspect number', 'https://sancharsaathi.gov.in'],
                        ['Set a Google Alert for your name', 'https://www.google.com/alerts'],
                    ].map(([label, href]) => <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="flex gap-2 text-xs text-purple-600 hover:text-purple-800 dark:text-purple-400"><ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />{label}</a>)}
                </div>
                <p className="mt-3 text-[11px] text-gray-500 dark:text-gray-400">Report the clone as pretending to be someone, never as spam. Only the impersonation route triggers the 24 hour removal duty under Rule 3(2)(b).</p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-2 flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white"><Share2 className="h-4 w-4" />Send this to the people in your contacts</p>
                <p className="mb-4 text-xs text-gray-500 dark:text-gray-400">A clone of your account cannot take a rupee from you. It takes from whoever believes it. The one message that protects you is the one your friends read before the clone reaches them.</p>
                <div className="grid grid-cols-2 gap-2">
                    <a href={`https://wa.me/?text=${encodeURIComponent(`${title} https://rakshaai.co/blog/social-media-account-cloning-india`)}`} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-green-500 px-3 py-2 text-center text-xs font-semibold text-white hover:bg-green-600">WhatsApp</a>
                    <button onClick={share} className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200">Share</button>
                </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-purple-800 to-slate-950 p-5 text-white">
                <p className="mb-2 text-sm font-bold">Has someone already transferred money?</p>
                <p className="mb-4 text-xs text-purple-100">The person who paid should call 1930 themselves, in the same hour. A lien can only be placed while the money is still sitting in the receiving account.</p>
                <a href="tel:1930" className="mb-2 flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-bold text-purple-700"><Phone className="h-3.5 w-3.5" />Call 1930</a>
                <Link href="/blog/recover-money-online-fraud-india" className="block text-center text-xs font-semibold text-white underline">Open the fraud recovery guide</Link>
            </div>
        </aside>
    )
}
