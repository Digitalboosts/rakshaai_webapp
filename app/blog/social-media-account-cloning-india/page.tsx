import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import BlogLayout from '@/components/BlogLayout'
import SidebarSocialMediaCloning from '@/components/blog/SidebarSocialMediaCloning'
import { blogPostingSchema, breadcrumbListSchema, faqPageSchema, itemListSchema, jsonLd, personSchema } from '@/lib/seo/schema'

const title = 'Social Media Account Cloning India: When Scammers Become You Online'
const description = 'Scammers clone your Instagram, Facebook or WhatsApp, copy your profile, add your friends, and ask them for money as you. Here is how to spot a cloned account, shut it down, and report it in India.'
const url = 'https://rakshaai.co/blog/social-media-account-cloning-india'
const image = '/blog/blog57/social-media-account-cloning-india-hero.jpg'
const publishedAt = '2026-08-26T00:00:00.000Z'

export const metadata: Metadata = {
    title: { absolute: 'Social Media Account Cloning India: When Scammers Become You Online | RakshaAI' },
    description,
    keywords: ['social media account cloning India 2026', 'Instagram account cloning India', 'Facebook profile cloning scam India', 'WhatsApp account cloned India', 'fake profile using my photos India', 'someone is using my photos India scam', 'how to report cloned account India', 'identity theft social media India'],
    authors: [
        { name: 'Rabinarayan Pradhan', url: 'https://rakshaai.co/author/rabinarayan-pradhan' },
        { name: 'RakshaAI Threat Intelligence Team', url: 'https://rakshaai.co' },
    ],
    alternates: { canonical: url },
    robots: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
    openGraph: {
        title: 'Social Media Cloning India: Scammers Copy Your Profile and Beg Money From Your Friends',
        description: 'Cyberabad Police flagged fake profile fraud as a rising financial threat in 2026. Scammers copy your profile and message your contacts as you. How to detect it and shut it down.',
        url,
        type: 'article',
        siteName: 'RakshaAI',
        locale: 'en_IN',
        publishedTime: publishedAt,
        modifiedTime: publishedAt,
        authors: ['RakshaAI Threat Intelligence Team', 'Rabinarayan Pradhan'],
        tags: ['Social Media Cloning India', 'Fake Profile Scam India', 'Identity Theft India', 'Instagram Impersonation', 'August 2026'],
        images: [{ url: image, width: 1200, height: 675, alt: 'Social media account cloning India 2026, fake profile identity theft scam' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Someone Copied Your Profile and Is Asking Your Friends for Money. Here Is What to Do.',
        description: 'Fake profile fraud is one of the fastest growing impersonation crimes in India. Search your own name on Instagram and Facebook right now. Share this, because everyone is a target.',
        images: [image],
    },
}

const faqs = [
    { question: 'Someone created a fake profile using my photos in India. What should I do?', answer: 'Do four things in this order, and do them in the first thirty minutes. First, screenshot everything, the fake profile, its URL, its numeric profile ID and any messages it has sent, because the account can be deleted the moment it is reported and your evidence disappears with it. Second, post a public warning on your own real account so your followers see it before the clone reaches them. Third, report the fake profile on the platform itself under the pretending to be someone option, which is the route that triggers the 24 hour removal obligation under Rule 3(2)(b) of the IT Rules 2021. Fourth, file at cybercrime.gov.in under Report Other Cybercrime, then Social Media Crime, then Impersonation, and keep the acknowledgement number. If the clone has already taken money from anyone, call 1930 the same hour and go to your local cyber cell for an FIR under IT Act Section 66D and BNS Section 318(4). One thing not to do: do not message the impostor. Anything you say can be screenshotted, edited and reused on your own contacts.' },
    { question: 'How do scammers clone a WhatsApp account in India?', answer: 'There are two different things people call WhatsApp cloning and only one of them is a real takeover. The genuine takeover is OTP theft. A scammer starts a WhatsApp registration on your number, WhatsApp sends the six digit code to your phone, and then someone posing as a friend, a delivery agent or a support executive asks you to forward the code that was sent by mistake. The moment you send it, your account moves to their device and your contacts start getting messages from your own number. The second, far more common version is not cloning at all, it is impersonation. The scammer opens a brand new WhatsApp account on their own number, sets your photo as the display picture, sets your name, and messages your contacts as you. Nothing was hacked, and there is nothing to recover, because they never touched your account. The damage to your contacts is identical either way, so the response is the same: warn everyone immediately through a channel the scammer does not control, and turn on WhatsApp two step verification so an OTP alone is never enough.' },
    { question: 'Can someone clone my Instagram account without hacking it?', answer: 'Yes, and this is the part most people get wrong. Cloning needs no hacking, no password, no OTP and no malware. A scammer opens a new Instagram account, takes a username one character different from yours, usually an added underscore, a doubled letter or a swapped l for a capital I, saves your profile photo, copies your bio word for word, downloads a handful of your public posts and reuploads them, then sends follow requests to the followers listed on your real profile. Early acceptances create social proof, and later requests get accepted because your other friends are already showing as followers. Then the direct messages start. Everything the scammer used was public. This is exactly why a private account is not vanity, it is the single most effective control you have.' },
    { question: 'How do I lock my social media profile to prevent cloning in India?', answer: 'On Instagram, go to Settings, then Account Privacy, and set the account to Private, then go to Settings, then Privacy, then Similar Account Suggestions and turn it off so your profile stops being served to strangers. On Facebook, open Settings, then Privacy, set future posts and past posts to Friends, turn off Allow others to share your posts, and critically set Who can see your friends list to Only me, because your friends list is the target list a cloner needs. On LinkedIn, open Settings, then Visibility, and turn off Profile visibility off LinkedIn, and set your connections list to visible only to you. On WhatsApp, open Settings, then Privacy, and set Profile photo to My contacts, which removes the single asset used in almost every WhatsApp impersonation. None of this makes cloning impossible. It makes you a slower target than the next person, and scammers work at volume.' },
    { question: 'What legal action can I take against someone who cloned my social media in India?', answer: 'Cloning your profile is a criminal offence in India on at least two counts, and you do not need to have lost money to file. Under the Information Technology Act, Section 66C covers identity theft with imprisonment up to three years and a fine up to one lakh rupees, and Section 66D covers cheating by personation using a computer resource with the same maximum. Under the Bharatiya Nyaya Sanhita 2023, Section 319 covers cheating by personation and Section 318(4) covers cheating where money or property is dishonestly obtained, which carries up to seven years. Uttar Pradesh Police have used exactly this combination, BNS 318(4) with IT Act Sections 66C and 66D, in a registered case over a fake Facebook ID impersonating a Superintendent of Police. Separately from the criminal route, Rule 3(2)(b) of the IT Rules 2021 obliges the platform to remove impersonation content within 24 hours of your complaint, and if it does not, you can appeal to the Grievance Appellate Committee at gac.gov.in within 30 days.' },
    { question: 'How do I know if it is my account that was hacked or just a copy of it?', answer: 'Check whether you can still log in. If you can log in normally and your posts and followers are untouched, it is a clone, a separate account that merely looks like yours, and no password change will help because your password was never involved. If you are locked out, or Instagram shows unfamiliar devices under Settings, then Security, then Login Activity, or your email address or phone number on the account has been changed without you doing it, that is a takeover and you should run the platform account recovery flow immediately and revoke every active session. The distinction matters because the fixes are opposite. A takeover is fixed with password resets, two factor authentication and session revocation. A clone is fixed with reporting, publicity to your own contacts, and an impersonation complaint, because there is nothing of yours to secure.' },
]

const cloningTypes = [
    { name: 'Instagram and Facebook profile cloning', description: 'A new account copies your photo, bio and username with one character changed, then sends friend or follow requests to the people listed on your real profile before messaging them for money.' },
    { name: 'WhatsApp impersonation and OTP takeover', description: 'Either a new WhatsApp account using your photo and name on a different number, or a real takeover of your number after you forward the six digit registration code to someone posing as a friend.' },
    { name: 'LinkedIn profile and company page cloning', description: 'A fake professional identity or a cloned company page used to run recruitment fraud on candidates and payment redirection fraud on clients and colleagues.' },
    { name: 'YouTube and X channel cloning', description: 'A hijacked or copied channel rebranded to run fake investment and crypto giveaway livestreams under a name your audience already trusts.' },
]

const detectionSteps = [
    { name: 'Search your own full name on Facebook, Instagram and LinkedIn', description: 'Look through the results for duplicate profiles using your photo. Do it while logged out as well, because your logged in feed hides accounts you have already blocked.' },
    { name: 'Ask three trusted contacts if they received messages from you', description: 'Ask people in different circles, one from family, one from work, one from your wider friend list, because a cloner usually works through one group at a time.' },
    { name: 'Check whether anyone has posted or commented as you', description: 'Search your own name in comment sections of pages you follow and look for a near identical handle replying to people.' },
    { name: 'Watch for follow or friend requests going out that you did not send', description: 'You should recognise every pending request in your sent list. Anything you do not recognise means either a takeover or a clone working from your follower list.' },
    { name: 'Set up a Google Alert for your own name', description: 'Create the alert at google.com/alerts so any new indexed page carrying your name reaches you by email instead of reaching your contacts first.' },
    { name: 'Check Instagram Login Activity for unknown devices', description: 'Open Settings, then Security, then Login Activity. Unknown cities or devices mean a takeover, not a clone, and the response is different.' },
    { name: 'Turn on two step verification everywhere', description: 'On WhatsApp open Settings, then Account, then Two step verification. On Instagram and Facebook use an authenticator app rather than SMS, because SMS falls to SIM swap.' },
]

const responseSteps = [
    { name: 'Screenshot everything before you report', description: 'Capture the fake profile, its URL, its numeric ID, its posts and every message it has sent. Reporting can delete the account and your evidence with it.' },
    { name: 'Post a public warning on your real account', description: 'A pinned post and a story within the first thirty minutes reaches your contacts faster than the clone can.' },
    { name: 'Report the clone on the platform as impersonation', description: 'Use the pretending to be someone route, which triggers the 24 hour removal obligation under Rule 3(2)(b) of the IT Rules 2021.' },
    { name: 'File at cybercrime.gov.in under Impersonation', description: 'Report Other Cybercrime, then Social Media Crime, then Impersonation. Save the acknowledgement number and quote it to the platform grievance officer.' },
    { name: 'Call 1930 if anyone has already paid', description: 'The helpline can request a lien on the receiving account while the money is still sitting in it. That window is measured in minutes.' },
    { name: 'File an FIR at the cyber cell if money or threats are involved', description: 'IT Act Sections 66C and 66D with BNS Section 318(4) is the combination Indian police have used in registered fake profile cases.' },
    { name: 'Escalate to the Grievance Appellate Committee if the platform ignores you', description: 'Appeal at gac.gov.in within 30 days if the impersonation content is not removed within 24 hours of your complaint.' },
]

const schemas = [
    blogPostingSchema({
        headline: title,
        description,
        url: '/blog/social-media-account-cloning-india',
        image,
        datePublished: publishedAt,
        dateModified: publishedAt,
        author: personSchema({ name: 'Rabinarayan Pradhan', jobTitle: 'Cybersecurity Writer', url: '/author/rabinarayan-pradhan', image: '/authors/rabinarayan-pradhan.jpeg', sameAs: ['https://www.linkedin.com/in/rabinarayan-pradhan-14ab9422b/'] }),
        section: 'Identity Fraud',
        keywords: ['social media account cloning India 2026', 'Instagram account cloning India', 'Facebook profile cloning scam India', 'WhatsApp account cloned India', 'fake profile using my photos India', 'how to report cloned account India', 'identity theft social media India'],
        wordCount: 3200,
    }),
    itemListSchema({
        name: 'The 4 types of social media account cloning attacks in India',
        description: 'Instagram and Facebook profile cloning, WhatsApp impersonation and OTP takeover, LinkedIn profile and company page cloning, and YouTube and X channel cloning.',
        url: '/blog/social-media-account-cloning-india#four-types',
        items: cloningTypes,
    }),
    itemListSchema({
        name: 'How to check if your social media account has been cloned in India',
        description: 'A seven step self check that takes three minutes and covers Instagram, Facebook, LinkedIn and WhatsApp.',
        url: '/blog/social-media-account-cloning-india#how-to-detect',
        items: detectionSteps,
    }),
    itemListSchema({
        name: 'What to do if your social media account has already been cloned in India',
        description: 'The reporting sequence for a cloned Indian social media profile, from evidence capture through platform reporting, cybercrime.gov.in, the 1930 helpline and the Grievance Appellate Committee.',
        url: '/blog/social-media-account-cloning-india#already-cloned',
        items: responseSteps,
    }),
    faqPageSchema(faqs),
    breadcrumbListSchema([
        { name: 'Home', url: '/' },
        { name: 'Blog', url: '/blog' },
        { name: 'Social Media Account Cloning India', url: '/blog/social-media-account-cloning-india' },
    ]),
]

function Source({ href, children }: { href: string; children: ReactNode }) {
    return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

function CloneCard({ label, headline, meta }: { label: string; headline: string; meta: string[] }) {
    return (
        <div className="not-prose my-7 overflow-hidden rounded-2xl border-2 border-purple-200 dark:border-purple-900">
            <div className="flex flex-col gap-1 bg-gradient-to-r from-purple-700 to-slate-900 px-5 py-4 text-white sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-purple-200">{label}</p>
                <p className="text-base font-extrabold leading-tight sm:text-right">{headline}</p>
            </div>
            <dl className="grid grid-cols-1 gap-x-6 gap-y-2 bg-purple-50 px-5 py-4 sm:grid-cols-2 dark:bg-purple-950/30">
                {meta.map((row) => {
                    const [key, ...rest] = row.split(': ')
                    return (
                        <div key={row} className="flex gap-2 text-xs">
                            <dt className="min-w-[86px] font-bold uppercase tracking-wide text-purple-700 dark:text-purple-400">{key}</dt>
                            <dd className="text-gray-800 dark:text-gray-200">{rest.join(': ')}</dd>
                        </div>
                    )
                })}
            </dl>
        </div>
    )
}

export default function SocialMediaAccountCloningIndiaPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />
            <BlogLayout title={title} description={description} publishedAt={publishedAt} lastUpdated={publishedAt} readTime="11 min" author="Rabinarayan Pradhan" authorUrl="/author/rabinarayan-pradhan" primaryTool={{ label: 'Check a suspicious number before you send anyone money', href: '/phone-number-checker' }} tags={['Social Media Cloning India', 'Fake Profile Scam India', 'Identity Theft India', 'Instagram Impersonation']} slug="social-media-account-cloning-india" sidebar={<SidebarSocialMediaCloning title={title} description={description} />}>
                <div className="not-prose mb-10 overflow-hidden rounded-2xl shadow-lg">
                    <Image src={image} alt="Social media account cloning India 2026, fake profile identity theft scam" width={1200} height={675} className="w-full object-cover" priority />
                </div>

                <p>Nobody hacked your account. Your password still works, your posts are still there, your followers are still yours. And yet, somewhere in India this morning, a friend of yours is reading a message from a profile with your face, your name and your bio, asking for five thousand rupees for an emergency. That is <strong>social media account cloning India 2026</strong> in one sentence, and it is the reason this scam is so hard to fight. There is nothing to recover, because nothing was taken from you. It was taken from the people who trust you.</p>
                <p>Cyberabad Police issued a public advisory in January 2026 about exactly this, warning that fraudsters were building counterfeit profiles on Facebook, X, Instagram and WhatsApp by copying the names and photographs of police officers, bankers and government officials, and then using those profiles to ask contacts for urgent money transfers. The advisory noted the classic escalation: a small transfer first to establish that you are real, then a larger one for legal fees or a family emergency.</p>
                <p>The uncomfortable part is that <strong>identity theft social media India</strong> at this level requires no technical skill whatsoever. Everything a cloner needs, your photo, your name, your bio, your job, your city, and above all your friends list, is already public on your profile. This guide covers the four ways it is done in India, the real cases on police record, the three minute self check that tells you if it has already happened, and the exact reporting sequence that gets a cloned account taken down. It sits alongside our wider <Link href="/blog/social-media-scam-india">social media scam guide</Link>, which covers the frauds that run on platforms you do not own an account on.</p>

                <div className="not-prose my-8 rounded-2xl border-2 border-purple-200 bg-purple-50 p-6 dark:border-purple-800 dark:bg-purple-950/40">
                    <p className="mb-3 text-xs font-bold uppercase tracking-widest text-purple-600 dark:text-purple-400">If you just found a clone of your account</p>
                    <ol className="list-none space-y-2.5">
                        {[
                            'Screenshot the fake profile, its URL and every message it sent, before you report it',
                            'Post a public warning on your own real account right now, story and pinned post both',
                            'Report the clone on the platform under pretending to be someone, not under spam',
                            'File at cybercrime.gov.in under Impersonation and save the acknowledgement number',
                            'Call 1930 the same hour if any contact of yours has already transferred money',
                            'Do not message the impostor. Anything you say gets edited and reused on your contacts',
                        ].map((step, i) => (
                            <li key={step} className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-purple-600 text-[11px] font-bold text-white">{i + 1}</span>
                                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{step}</span>
                            </li>
                        ))}
                    </ol>
                </div>

                <h2 id="what-is-cloning">What Is Social Media Account Cloning, and Why It Is Surging in 2026</h2>
                <p>Account cloning is the creation of a duplicate profile that copies your public identity in order to defraud the people who know you. The clone is a separate account. It has its own login, its own email, its own phone number. Your account is untouched, which is precisely why most victims discover the fraud only when a friend calls to ask why you needed money so urgently.</p>
                <p>It is worth separating three things that get lumped together in Indian news reports, because the fix for each is completely different.</p>
                <ul>
                    <li><strong>Cloning</strong> is a copy. A new account wearing your face. Nothing of yours was breached, and changing your password does nothing.</li>
                    <li><strong>Takeover</strong> is theft of the real account, usually through a phishing page, a forwarded OTP or a SIM swap. Here password resets, session revocation and account recovery are the whole answer.</li>
                    <li><strong>Impersonation</strong> is the broader offence that covers both, and it is what you actually file under at cybercrime.gov.in and on the platforms.</li>
                </ul>
                <p>Three things pushed this from nuisance to serious financial crime in India. The first is that public profiles are now genuinely rich. A single Instagram or LinkedIn page gives a scammer your photograph, your employer, your city, your recent travel, your family members tagged by name and, crucially, a browsable list of the exact people who would believe a message from you.</p>
                <p>The second is that generative AI removed the last friction. A cloner no longer has to write convincingly in your voice. Feed a model twenty of your public captions and it will produce a message that sounds like you, in your mix of English and Hindi, with your punctuation habits. When that is paired with a cloned voice note, which our <Link href="/blog/ai-voice-cloning-scam-india">AI voice cloning guide</Link> covers in detail, the request stops feeling like a text and starts feeling like a phone call from a friend.</p>
                <p>The third is enforcement lag. When Uttar Pradesh Police tried to get a fake Facebook ID impersonating the Superintendent of Police of Balrampur removed in 2025, they sent removal requests to the platform grievance cell on three consecutive days, contacted the grievance officer twice, received no response, and eventually registered an FIR naming Facebook itself. If a police force with an official channel takes that long, an individual filing a report from a phone is not going to get a fast result by waiting quietly.</p>

                <h2 id="four-types">The 4 Types of Account Cloning Attacks in India</h2>
                <p>The mechanism differs by platform, and so does the target. On Instagram and Facebook the target is your friends. On WhatsApp it is your contacts. On LinkedIn it is your employer and your clients. On YouTube it is your audience.</p>

                <div className="not-prose my-8 overflow-hidden rounded-2xl shadow-md">
                    <Image src="/blog/blog57/4-account-cloning-types-india.jpg" alt="4 types of social media account cloning India 2026, Instagram Facebook WhatsApp LinkedIn" width={900} height={506} className="mx-auto h-auto w-full max-w-2xl" />
                </div>

                <h3 id="type-1-instagram-facebook">Type 1: Instagram and Facebook Profile Cloning</h3>
                <p>This is the volume attack, and the one behind most <strong>Facebook profile cloning scam India</strong> complaints. The scammer creates a new account, copies your display picture and bio verbatim, and takes a username one character away from yours. An added underscore. A doubled letter. A lowercase l swapped for a capital I, which are visually identical in most app fonts. They reupload a handful of your public photos so the grid does not look empty, then work down your public friends list sending requests.</p>
                <p>The first few acceptances do the heavy lifting. Once three or four mutual friends show up on the fake profile, every subsequent person sees a familiar account with mutual connections and accepts without thinking. Then the direct messages begin, and they are always small, urgent and emotionally reasonable. Stuck somewhere. Phone not working. Need five thousand, will return tomorrow.</p>
                <p>The Indian variant that police report most often targets people whose authority makes the request harder to question. Cyber criminals created a fake Facebook profile of the Inspector General of Police in Bareilly and messaged his acquaintances asking for money. In Bengaluru, a conman created a fake Facebook account in the name of a police inspector and took twenty thousand rupees from one of his friends, with the fraud surfacing only when the same friend was about to send another eighty thousand. Fraudsters built a fake Instagram account in the name of the Governor of Himachal Pradesh and used it to solicit money. In each case the impersonated person lost nothing. Their contacts did.</p>

                <h3 id="type-2-whatsapp">Type 2: WhatsApp Cloning and OTP Takeover</h3>
                <p>Two distinct attacks share the name <strong>WhatsApp account cloned India</strong>, and confusing them wastes the hours that matter.</p>
                <p>The real takeover runs on the six digit registration code. A scammer begins a WhatsApp registration on your number. WhatsApp dutifully sends the code to your phone. Then a message arrives, often from an account already showing a friend name and photo, saying a code was sent to you by mistake and could you please forward it. The moment you do, your account moves to their device and you are logged out. In one documented Pune case, a 32 year old forwarded the code, the scammer immediately messaged her contacts asking for emergency loans of three thousand to fifteen thousand rupees, and by the time her brother reached her on a landline, forty seven thousand rupees had left her family circle. In Bengaluru, cyber criminals took over the WhatsApp account of former minister R Roshan Baig and began messaging his contacts for money and sending links, and the East CEN police registered an FIR.</p>
                <p>The far more common version is not a takeover at all. The scammer opens a brand new WhatsApp account on their own number, sets your photo as the display picture and your name as the profile name, and starts messaging your contacts. Nothing of yours was breached. There is no account to recover. Your only defence is speed of warning, because the display picture is doing all the work. Our <Link href="/blog/whatsapp-scam-india">WhatsApp scam guide</Link> covers the wider family of message based fraud.</p>
                <p>One protective step covers both: turn on WhatsApp two step verification under Settings, then Account, then Two step verification. With a PIN set, a stolen OTP alone is no longer enough to move your account anywhere.</p>

                <h3 id="type-3-linkedin">Type 3: LinkedIn Profile Cloning for Business Fraud</h3>
                <p>LinkedIn cloning is the quiet, expensive one, because it targets money that moves in lakhs rather than thousands. Two shapes dominate in India. In the first, a fake recruiter profile borrows a real employee identity at a real company, sometimes lifting an actual open role and an actual profile link to look verifiable, then asks candidates for a deposit against equipment, training, uniform or medical coverage. Between January and March 2026, cyber cells in Mumbai, Bengaluru, Hyderabad and Delhi NCR logged 3,847 complaints involving fake LinkedIn recruiters, a reported 340 percent jump on 2025. Tata Consultancy Services and Infosys now both run permanent recruitment fraud alert pages for precisely this reason.</p>
                <p>In the second shape, the cloned identity is a senior executive rather than a recruiter, and the target is the finance function. SEBI issued a warning in July 2026 to listed companies and regulated entities about the Boss Scam, in which fraudsters impersonate CEOs and managing directors over WhatsApp, email and social media to push finance executives into transferring funds, and advised that no payment instruction arriving through a social platform should be acted on without a direct call to the executive. The pattern is not theoretical. In Ludhiana, a scammer contacted a businessman&apos;s accountant on WhatsApp claiming to be the company director and had 86 lakh rupees transferred. Our <Link href="/blog/boss-scam-india">boss scam guide</Link> covers the payment authorisation controls that stop it, and our <Link href="/blog/job-scam-india">job scam guide</Link> covers the recruitment side.</p>

                <h3 id="type-4-youtube">Type 4: YouTube and X Channel Cloning for Investment Scams</h3>
                <p>Here the asset being stolen is an audience. A channel is hijacked, usually through a phishing email carrying malware that lifts session cookies and tokens, which is why two factor authentication alone does not always stop it, then rebranded to impersonate a company or a public figure and used to livestream a fake crypto giveaway. In September 2024, Indian creator Ranveer Allahbadia had multiple YouTube channels hijacked and rebranded to mimic Tesla, running an AI altered video of Elon Musk pushing a double your crypto scheme to an audience built over years. Across the wider campaign, more than 35 channels livestreamed AI generated Musk content simultaneously.</p>
                <p>The same playbook has moved to X in India. ThePrint documented a wave of takeovers through 2026 hitting the accounts of former High Commissioner Navtej Sarna, journalist Tavleen Singh and retired IAS officer K.B.S. Sidhu, with hijacked accounts posting fake crypto endorsement stories tagging a supposed trading coach. The methods reported were phishing pages, SIM swapping and session token theft. Security researchers quoted in that report were blunt about the fix: move off SMS based two factor authentication to an authenticator app, a hardware key or a passkey, because SMS falls to SIM swap. Our <Link href="/blog/sim-swap-fraud-india">SIM swap guide</Link> explains how that attack works in India.</p>

                <h2 id="how-scammers-use-it">How Scammers Use a Cloned Account Against Your Contacts</h2>
                <p>The cloned profile is never the fraud. It is the credential that makes the fraud work. What follows is a short, well rehearsed sequence, and it is worth reading as the person on the receiving end rather than as the person being impersonated.</p>

                <CloneCard
                    label="The sequence, step by step"
                    headline="Copy, connect, isolate, extract"
                    meta={[
                        'Step 1: Copy the public identity, photo, bio, username, recent posts',
                        'Step 2: Send requests to the friends list on the real profile',
                        'Step 3: Early acceptances create mutual friends and social proof',
                        'Step 4: Move to direct message, never to a public comment',
                        'Step 5: Small emotionally reasonable ask, usually Rs 3,000 to Rs 15,000',
                        'Step 6: Urgency plus an excuse for why you cannot be called',
                    ]}
                />

                <p>Notice step six, because it is the load bearing one. Every version of this scam contains a reason why the contact cannot simply ring you and check. The phone is damaged. The number is temporarily out of service. The person is abroad and on roaming. That single sentence is the entire fraud, because the verification it blocks takes ten seconds and would end everything.</p>
                <p>The amounts are deliberately small. Three thousand, five thousand, fifteen thousand. Small enough that a friend transfers without a second thought, small enough that many victims never report it, and multiplied across forty contacts it is a serious day&apos;s work. In the Bengaluru police inspector case, the first transfer was twenty thousand rupees and the second, stopped only by chance, would have been eighty thousand.</p>
                <p>There is a second harvest most people miss. A cloned account is not only a payment request, it is a data collection tool. Your contacts, believing they are talking to you, will confirm their own phone numbers, describe where they work, mention which bank they use and click links they would never open from a stranger. Cyberabad Police specifically warned against sharing OTPs, CVVs, bank details and Aadhaar credentials in response to messages from such profiles, and against clicking links in unsolicited urgent messages.</p>

                <h2 id="how-to-detect">How to Detect If Your Account Has Been Cloned</h2>

                <div className="not-prose my-8 rounded-2xl border-2 border-blue-200 bg-blue-50 p-6 dark:border-blue-800 dark:bg-blue-950/40">
                    <p className="mb-3 text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">How to check if your social media account has been cloned in India</p>
                    <ol className="list-none space-y-2.5">
                        {[
                            'Search your own full name on Facebook, Instagram and LinkedIn, and look for duplicate profiles',
                            'Ask trusted friends whether they received any messages from you that you did not send',
                            'Check whether anyone has posted or commented on your behalf without your knowledge',
                            'Watch for friend or follow requests going out from your account that you did not send',
                            'Set up a Google Alert for your own name at google.com/alerts so new results reach you first',
                            'On Instagram, open Settings, then Security, then Login Activity, and check for unknown devices',
                            'Turn on two step verification on WhatsApp under Settings, then Account, then Two step verification',
                        ].map((step, i) => (
                            <li key={step} className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-[11px] font-bold text-white">{i + 1}</span>
                                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{step}</span>
                            </li>
                        ))}
                    </ol>
                    <p className="mt-4 text-xs font-semibold text-blue-800 dark:text-blue-300">If a cloned profile is found, report it immediately on the platform and warn all your contacts in the same hour.</p>
                </div>

                <div className="not-prose my-8 overflow-hidden rounded-2xl shadow-md">
                    <Image src="/blog/blog57/how-to-check-if-account-cloned-india.jpg" alt="How to check if your account has been cloned India, self search checklist" width={900} height={506} className="mx-auto h-auto w-full max-w-2xl" />
                </div>

                <p>Two of those steps deserve expanding, because people do them badly.</p>
                <p><strong>Search while logged out.</strong> Your logged in search results are personalised and will hide accounts you have blocked or that have blocked you, and a cloner very often blocks the person they are copying so the clone never appears in that person&apos;s feed. Open a private browsing window, search your name on each platform, and look at the raw results. This is the single fastest answer to <strong>someone is using my photos India scam</strong>, and it takes under a minute per platform.</p>
                <p><strong>Ask three people from three different circles.</strong> One family member, one colleague, one friend from outside both. Cloners typically work through one segment of a friends list at a time, so asking three people from the same WhatsApp group can return three clean answers while forty other contacts are already being messaged.</p>
                <p>One clarification that saves a lot of wasted effort. If you can still log in normally and nothing about your account has changed, it is a clone, and changing your password accomplishes nothing at all, because your password was never part of the attack. If Login Activity shows unfamiliar devices or your registered email has changed, that is a takeover, and account recovery plus session revocation is the correct response.</p>

                <h2 id="how-to-protect">How to Protect Your Account From Being Cloned</h2>
                <p>You cannot make cloning impossible, because anything a stranger can see, a stranger can copy. What you can do is remove the raw material and make yourself a slower target than the next profile, which matters because this crime runs at volume.</p>
                <ul>
                    <li><strong>Hide your friends and connections list.</strong> This is the highest value single setting and almost nobody changes it. On Facebook, Settings, then Privacy, then Who can see your friends list, set to Only me. On LinkedIn, set your connections to visible only to you. Your contact list is the target list. Remove it and the clone has a face but nowhere to point it.</li>
                    <li><strong>Set Instagram to private and turn off similar account suggestions.</strong> Settings, then Account Privacy for the first. Settings, then Privacy, then Similar Account Suggestions for the second, which stops your profile being served to strangers who followed accounts like yours.</li>
                    <li><strong>Restrict your WhatsApp profile photo to My contacts.</strong> Settings, then Privacy, then Profile photo. The display picture is the single asset that makes WhatsApp impersonation work, and a stranger who cannot see it cannot wear it.</li>
                    <li><strong>Use an authenticator app or passkey, not SMS.</strong> SMS based two factor authentication falls to SIM swap, which is exactly how several of the Indian account takeovers documented in 2026 were carried out.</li>
                    <li><strong>Turn on WhatsApp two step verification.</strong> A registration PIN means a stolen OTP alone can never move your account to another device.</li>
                    <li><strong>Watermark nothing, but post less that identifies people.</strong> Tagged family photos, your workplace, your travel dates and your children&apos;s school are the details that make a clone&apos;s message convincing to the people who matter to you.</li>
                    <li><strong>Agree a family code word.</strong> One word, agreed offline, never sent in a message. Any request for money from any account claiming to be you gets answered with a request for that word. This costs nothing and defeats every version of this fraud including cloned voice notes.</li>
                    <li><strong>Get verified if the platform allows it.</strong> Cyberabad Police explicitly advised trusting only accounts with a confirmed verification badge, and calling the person on a number you already have rather than any number supplied inside the message.</li>
                </ul>
                <p>For business accounts, add one control that has nothing to do with social media: no payment instruction that arrives on a social platform gets executed without a call back to the executive on a number already in your records. That is the exact control SEBI advised listed companies to adopt, and it is the only thing that stops a cloned executive identity from becoming a wire transfer. Our <Link href="/blog/how-to-verify-a-business-india">business verification guide</Link> covers the wider check.</p>

                <h2 id="already-cloned">What To Do If Your Account Has Already Been Cloned</h2>
                <p>Order matters here, and the first step is the one people skip in panic.</p>

                <div className="not-prose my-8 overflow-hidden rounded-2xl shadow-md">
                    <Image src="/blog/blog57/how-to-report-cloned-account-india.jpg" alt="How to report cloned account on Instagram Facebook LinkedIn India, step by step" width={900} height={506} className="mx-auto h-auto w-full max-w-2xl" />
                </div>

                <p><strong>1. Screenshot before you report.</strong> Capture the fake profile page, the profile URL, the numeric profile ID, the posts, and every message it has sent to anyone who will forward them to you. The account can vanish the moment it is reported, and your evidence vanishes with it. Take the screenshots on both phone and desktop, because the desktop version shows the full URL.</p>
                <p><strong>2. Warn your own contacts before you do anything else.</strong> A pinned post and a story on your real account, plus a message to any WhatsApp group where your contacts overlap. This is faster than any platform process and it is the step that actually prevents losses. Say plainly that a fake account is messaging people in your name and that you will never ask for money over a message.</p>
                <p><strong>3. Report it on the platform as impersonation, not as spam.</strong> This is the part that answers <strong>how to report cloned account India</strong> properly. On Instagram, open the fake profile, tap the three dots, choose Report, then It is pretending to be someone, then Me. On Facebook, open the fake profile, three dots, Report profile, Fake account, then Me. On LinkedIn, open the profile, More, Report or Block, then Pretending to be someone. Choosing the impersonation route rather than spam is what engages Rule 3(2)(b) of the IT Rules 2021, under which the platform must remove impersonation content within 24 hours of receiving the complaint.</p>
                <p><strong>4. File at cybercrime.gov.in.</strong> Choose Report Other Cybercrime, then Social Media Crime, then Impersonation. Save the acknowledgement number, because quoting it in your notice to the platform grievance officer changes how the complaint is handled. You do not need to have lost money to file this.</p>
                <p><strong>5. Call 1930 if any contact has already paid.</strong> The helpline can request a lien on the beneficiary account while the money is still in it. That is a window of minutes, not days. Tell the person who paid to call 1930 themselves as well, since they are the account holder whose transfer needs freezing. Our <Link href="/blog/recover-money-online-fraud-india">money recovery guide</Link> sets out that first hour in detail.</p>
                <p><strong>6. File an FIR at the cyber cell if money moved or threats were made.</strong> The sections to cite are IT Act Section 66C for identity theft, IT Act Section 66D for cheating by personation, and BNS Section 318(4) where money was dishonestly obtained. That is the exact combination used in the registered Balrampur case over a fake Facebook ID impersonating a Superintendent of Police. Our <Link href="/blog/cyber-law-india-victim-rights">victim rights guide</Link> covers what police and banks are obliged to do once you file.</p>
                <p><strong>7. Escalate if the platform does nothing.</strong> If the impersonation content is still up after 24 hours, appeal to the Grievance Appellate Committee at gac.gov.in within 30 days. Given that a state police force went three days without a response from a platform grievance cell before registering an FIR, plan on escalating rather than waiting.</p>
                <p>And one thing not to do, which is worth repeating because the instinct is strong: <strong>do not message the impostor.</strong> Every reply you send can be screenshotted, cropped, edited and shown to your own contacts as proof that the fake account is the real you.</p>

                <h2 id="what-the-law-says">What Indian Law Actually Gives You</h2>
                <p>Many people assume a cloned profile is a platform problem rather than a crime. It is a crime, on several counts, and you can file without having lost a rupee yourself.</p>
                <CloneCard
                    label="The sections that apply"
                    headline="Cloning is a criminal offence in India"
                    meta={[
                        'IT Act 66C: Identity theft, up to 3 years and Rs 1 lakh fine',
                        'IT Act 66D: Cheating by personation using a computer resource, up to 3 years',
                        'BNS 319: Cheating by personation',
                        'BNS 318(4): Cheating where property is dishonestly obtained, up to 7 years',
                        'IT Rules 3(2)(b): Platform must remove impersonation content in 24 hours',
                        'Appeal route: Grievance Appellate Committee at gac.gov.in, within 30 days',
                    ]}
                />
                <p>The 24 hour obligation under Rule 3(2)(b) is the piece most victims never invoke, and it is the most useful one. The rule covers content that is prima facie in the nature of impersonation, including artificially morphed images, and it requires the intermediary to take all reasonable measures to remove or disable access within 24 hours of receiving the complaint. A grievance officer must acknowledge within 24 hours and dispose of the complaint within 15 days. Writing to the platform grievance officer citing Rule 3(2)(b) and quoting your cybercrime.gov.in acknowledgement number is a materially different act from tapping report in the app, and it is what creates the paper trail your appeal will need.</p>

                <div className="not-prose my-10 rounded-2xl bg-gradient-to-br from-slate-950 to-purple-950 p-7 text-white">
                    <h2 id="instagram-reel-script" className="text-2xl font-extrabold">30 Second Instagram Reel Script</h2>
                    <p className="mt-2 text-sm text-purple-100">Format: hook on the split screen fake profile, cut through the four platforms, land on the self search, close on the code word. Shoot vertical 9:16, burn in Hindi and English captions for sound off viewers.</p>
                    <div className="mt-6 space-y-4 text-sm leading-6">
                        <div><strong className="text-amber-300">0 to 5 seconds, hook:</strong> Split screen phone, real profile left, fake profile right, red FAKE stamp slams down. Voice: &quot;Aapka account hack nahi hua. Password abhi bhi chal raha hai. Lekin aapke doston ko abhi message ja raha hai, aapke naam se, paise maangne ke liye.&quot;</div>
                        <div><strong className="text-amber-300">5 to 12 seconds, the problem:</strong> Zoom into the username, highlight the extra underscore. Voice: &quot;Ek naya account. Aapki photo. Aapka naam. Bas username mein ek underscore extra. Aur aapki friend list, jo sabko dikhti hai, wahi unki target list hai.&quot;</div>
                        <div><strong className="text-amber-300">12 to 20 seconds, the check:</strong> Cut to the four platform tiles, then to a phone typing a name into Instagram search in incognito. Voice: &quot;Instagram, Facebook, WhatsApp, LinkedIn. Chaaron par ek hi khel. Abhi apna naam khud search karo, logged out hokar. Do minute lagenge.&quot;</div>
                        <div><strong className="text-amber-300">20 to 26 seconds, the fix:</strong> Cut to the report card, tap through Report, then pretending to be me. Voice: &quot;Clone mila to pehle screenshot, phir apne account par warning post, phir report karo pretending to be me. Aur cybercrime.gov.in par impersonation mein complaint.&quot;</div>
                        <div><strong className="text-amber-300">26 to 30 seconds, punchline and CTA:</strong> Black screen, one word typed on screen, then the RakshaAI logo. Voice: &quot;Aur ghar mein ek code word rakho. Paise maange koi bhi, code word poocho. RakshaAI. Bhejne se pehle check karo.&quot;</div>
                    </div>
                    <p className="mt-5 text-xs text-purple-200"><strong>On-screen caption:</strong> A cloned account is not a hack. Nothing of yours is stolen, your friends are the ones who pay. Search your own name on every platform tonight. If money has already moved, call 1930 in the first hour and file at cybercrime.gov.in.</p>
                </div>

                <h2 id="frequently-asked-questions">Frequently Asked Questions</h2>
                {faqs.map((faq) => <div key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}

                <h2 id="sources-and-credits">Sources and Credits</h2>
                <ul>
                    <li><Source href="https://the420.in/cyberabad-fake-social-media-profiles-financial-fraud-alert/">The420.in, Cyberabad Police Warns of Fake Social Media Profiles Used for Financial Fraud</Source>: the January 2026 Cyberabad Police advisory, the impersonation of police officers, bankers and government officials across Facebook, X, Instagram and WhatsApp, the small transfer first escalation pattern, and the published dos and donts on verification badges, OTP sharing and unsolicited links.</li>
                    <li><Source href="https://the420.in/up-police-files-fir-against-facebook-over-fake-id-impersonating-ips-officer/">The420.in, UP Police Files FIR Against Facebook Over Fake ID Impersonating IPS Officer</Source>: the fake Facebook profile of the Superintendent of Police, Balrampur, the friend requests and money solicitation, the three consecutive days of unanswered removal requests to the platform grievance cell, and the FIR registered under BNS Section 318(4) with IT Act Sections 66C and 66D.</li>
                    <li><Source href="https://www.deccanherald.com/india/uttar-pradesh/cyber-thugs-create-fake-fb-profile-of-bareilly-ig-to-seek-money-from-acquaintances-2824758">Deccan Herald, Cyber Thugs Create Fake FB Profile of Bareilly IG to Seek Money From Acquaintances</Source>: the cloned Facebook profile of the Inspector General of Police in Bareilly used to message his acquaintances for money.</li>
                    <li><Source href="https://www.deccanherald.com/india/karnataka/bengaluru/fake-fb-a-c-in-cop-s-name-spl-team-to-nab-fraudster-3785457">Deccan Herald, Fake FB Account in Cop&apos;s Name, Special Team to Nab Fraudster</Source>: the fake Facebook account created in the name of a Bengaluru police inspector, the Rs 20,000 taken from one of his friends, and the further Rs 80,000 that was about to be sent when the fraud surfaced.</li>
                    <li><Source href="https://www.tribuneindia.com/news/himachal/fraudsters-fake-himachal-pradesh-governors-identity-475074/amp">The Tribune, Fraudsters Fake Himachal Pradesh Governor&apos;s Identity</Source>: the fake Instagram account created in the name of the Governor of Himachal Pradesh to solicit money, and the Cyber Cell action with Meta to remove it.</li>
                    <li><Source href="https://blog.cybernexora.com/whatsapp-otp-scam/">Cybernexora, WhatsApp OTP Scam, How Indian Accounts Are Stolen</Source>: the mechanics of WhatsApp registration code theft, and the Pune case in which a 32 year old forwarded a six digit code and Rs 47,000 was taken from her contacts before the takeover was discovered.</li>
                    <li><Source href="https://www.deccanherald.com/india/karnataka/bengaluru/former-minister-r-roshan-baigs-whatsapp-account-hacked-3578342">Deccan Herald, Former Minister R Roshan Baig&apos;s WhatsApp Account Hacked</Source>: the takeover of a public figure&apos;s WhatsApp account, the messages sent to his contacts requesting money and carrying links, and the FIR registered by East CEN police.</li>
                    <li><Source href="https://righttoinformation.wiki/fake-linkedin-recruiter-scam-india">RTI Wiki, Fake LinkedIn Recruiter Scam India 2026</Source>: the 3,847 fake LinkedIn recruiter complaints logged by cyber cells in Mumbai, Bengaluru, Hyderabad and Delhi NCR between January and March 2026, the reported 340 percent rise on 2025, and the recruitment fraud alert pages maintained by Indian IT majors.</li>
                    <li><Source href="https://aninews.in/news/business/sebi-warns-listed-firms-regulated-entities-against-boss-scam-involving-ceo-md-impersonation20260717190022/">ANI, SEBI Warns Listed Firms and Regulated Entities Against Boss Scam Involving CEO and MD Impersonation</Source>: the July 2026 SEBI advisory on executive impersonation over WhatsApp, email and social media, and the instruction to verify every payment request by directly calling the senior official.</li>
                    <li><Source href="https://www.tribuneindia.com/news/ludhiana/man-who-duped-city-based-industrialist-of-rs-86-lakh-held">The Tribune, Man Who Duped City Based Industrialist of Rs 86 Lakh Held</Source>: the WhatsApp impersonation of a company director that moved Rs 86 lakh through the firm&apos;s accountant.</li>
                    <li><Source href="https://crypto.news/musk-and-trump-used-to-shill-crypto-scam-after-indian-influencers-youtube-hack/">Crypto.news, Musk and Trump Used to Shill Crypto Scam After Indian Influencer&apos;s YouTube Hack</Source>: the September 2024 hijack and rebranding of Ranveer Allahbadia&apos;s YouTube channels to impersonate Tesla and livestream an AI altered Elon Musk crypto giveaway.</li>
                    <li><Source href="https://therecord.media/scammers-hijack-youtube-channels">The Record, Scammers Hijack YouTube Channels to Promote Elon Musk Themed Crypto Schemes</Source>: the phishing email and infostealer malware route that lifts session tokens and cookies, which is why two factor authentication alone does not always prevent channel takeover.</li>
                    <li><Source href="https://theprint.in/india/fake-dms-phishing-crypto-how-hackers-are-turning-high-profile-x-accounts-into-traps-in-india/3017817/">ThePrint, Fake DMs, Phishing and Crypto, How Hackers Are Turning High Profile X Accounts Into Traps in India</Source>: the 2026 wave of Indian X account takeovers including Navtej Sarna, Tavleen Singh and K.B.S. Sidhu, the phishing, SIM swap and session hijacking methods, and the security recommendation to move from SMS two factor authentication to authenticator apps, hardware keys or passkeys.</li>
                    <li><Source href="https://righttoinformation.wiki/fake-social-media-profile-takedown-india">RTI Wiki, Fake Social Media Profile Takedown India</Source>: the takedown procedure, the applicable IT Act and Bharatiya Nyaya Sanhita sections, the evidence pack to assemble, and the Grievance Appellate Committee appeal route at gac.gov.in.</li>
                    <li><Source href="https://trilegal.com/wp-content/uploads/2021/11/Information-Technology-Rules-2021.pdf">Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021</Source>: Rule 3(2)(b), the 24 hour removal obligation for content in the nature of impersonation including artificially morphed images, and the grievance officer acknowledgement and disposal timelines.</li>
                    <li><Source href="https://www.malwarebytes.com/cybersecurity/basics/profile-cloning">Malwarebytes, Profile Cloning Explained</Source>: the mechanics of profile cloning as distinct from account takeover, and the social proof effect of early friend request acceptances.</li>
                    <li><Source href="https://cybercrime.gov.in">National Cybercrime Reporting Portal</Source>: the official complaint route for impersonation, and India&apos;s national cybercrime helpline, 1930.</li>
                    <li><Source href="https://www.mha.gov.in">Ministry of Home Affairs</Source>: the parent ministry of the Indian Cyber Crime Coordination Centre, which operates the 1930 helpline and the national cybercrime reporting portal.</li>
                </ul>

                <div className="not-prose mt-10 rounded-2xl bg-purple-600 p-7 text-white">
                    <h2 className="text-2xl font-extrabold">A message from a friend asking for money is worth ten seconds of checking.</h2>
                    <p className="mt-2 text-sm leading-6 text-purple-100">Before you transfer anything to a number or a UPI ID that arrived in a message, run it through RakshaAI. It takes less time than the urgency the scammer is manufacturing.</p>
                    <Link href="/phone-number-checker" className="mt-5 inline-flex rounded-xl bg-white px-5 py-3 text-sm font-bold text-purple-700 hover:bg-purple-50">Check for free</Link>
                </div>
            </BlogLayout>
        </>
    )
}
