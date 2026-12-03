import { NextResponse } from 'next/server'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://rakshaai.co'

export const dynamic = 'force-static'
export const revalidate = 86400 // 24 hours

const blogImages: Array<{
  pageUrl: string
  images: Array<{ url: string; title: string; caption?: string }>
}> = [
  {
    pageUrl: '/blog/electricity-bill-scam-india',
    images: [
      { url: '/blog/blog62/electricity-bill-scam-india-hero.jpg', title: 'Electricity bill scam India 2026, fake disconnection SMS scam', caption: 'A hand holding a smartphone in an Indian home showing an SMS from a 10 digit mobile number, circled in red, warning that the electricity connection will be disconnected tonight at 9:30 PM for non payment and instructing the recipient to call an officer immediately, with a bold red SCAM stamp across the message and an anxious man seated at the dining table behind, the ceiling fan and lights of the house still on' },
      { url: '/blog/blog62/electricity-bill-scam-types-india.jpg', title: '3 electricity bill scam types India 2026, SMS phone call WhatsApp link', caption: 'A three card infographic setting out the electricity bill scam variants in India: the disconnect SMS where a 10 digit number threatens disconnection tonight and demands immediate UPI payment, the fake officer call where a caller claiming to be from the electricity department asks you to call back on an unknown number, and the WhatsApp update link that sends a link for an online bill update which harvests card or banking details, closing with the note that all three share urgency, an unknown contact and payment to a personal ID' },
      { url: '/blog/blog62/official-electricity-board-portals-india.jpg', title: 'Official electricity board portals India, BESCOM MSEDCL TATA BSES official websites', caption: 'A reference card headed Pay Your Real Electricity Bill, Official Portals Only, listing the official consumer portals for Indian electricity boards including mahadiscom.in for MSEDCL in Maharashtra, bescom.co.in for BESCOM in Karnataka, bsesdelhi.com for BSES and ndpl.in for Tata Power Delhi, tatapower.com and adanielectricity.com in Mumbai and torrentpower.com for Torrent Power, with the instruction that every other board uses a .co.in or .gov.in official website, and a red footer rule reading never pay via a link sent in SMS or WhatsApp, always use the official portal' },
      { url: '/blog/blog62/electricity-bill-scam-one-rule-india.jpg', title: 'The one rule about electricity bill scam India, real boards never demand WhatsApp UPI', caption: 'A bold statement card on a deep navy background reading no electricity board in India demands payment via WhatsApp or an unknown link within 2 hours, with the line beneath it in orange stating that if anyone does it is 100 percent a scam, advising readers to check their real bill in their electricity board official app or website, and a footer noting that a suspicious SMS can be reported to 1909 and a link checked at rakshaai.co' },
    ],
  },
  {
    pageUrl: '/blog/health-insurance-fraud-india',
    images: [
      { url: '/blog/blog61/health-insurance-fraud-india-hero.jpg', title: 'Health insurance fraud India 2026, fake mediclaim policy hospital scam', caption: 'An anxious Indian family at the reception desk of a private hospital, the husband holding out a health insurance policy document stamped Unverified while a hospital administrator gestures at a monitor to indicate the policy cannot be found in the cashless network system, his unwell wife seated behind him in a wheelchair, with the specialities board and TPA desk signage of an Indian hospital visible behind them' },
      { url: '/blog/blog61/health-insurance-fraud-types-india.jpg', title: '6 health insurance fraud types India 2026, fake policy cashless ghost renewal inflated port', caption: 'A six tile grid on a dark navy background setting out the health insurance fraud formats in India: fake policy where premiums are paid to a fake agent and no real coverage exists, fake cashless network where a hospital is listed but not actually empanelled, ghost claims filed for treatments never received, renewal scam calls where a fake agent collects the renewal premium and disappears, inflated hospital bills produced by insurer and provider collusion, and port policy fraud where benefits are misrepresented during portability, with the closing advice to verify the policy at the insurer official portal and check the agent at irdai.gov.in' },
      { url: '/blog/blog61/verify-health-insurance-policy-india.jpg', title: 'How to verify health insurance policy India, IRDAI agent check 5 steps', caption: 'A health blue instructional card headed Verify Your Health Policy in 2 Minutes, listing five numbered steps: log into the insurer official app or website and search the policy number, call official customer care using the number from the website only and confirm the policy exists, check the IRDAI registration of the insurer at irdai.gov.in, verify the agent licence number at irdai.gov.in under Intermediaries and Agents, and check network hospitals in the insurer official app before any hospitalisation, with the closing rule that a policy which cannot be found in the insurer system is fake and reporting details for igms.irda.gov.in and IRDAI Bima Bharosa on 155255' },
      { url: '/blog/blog61/health-insurance-claim-rejection-escalation-india.jpg', title: 'What to do if health insurance claim rejected India, IRDAI ombudsman escalation', caption: 'A four step horizontal escalation flow headed Wrongful Claim Rejection Escalation Path, moving from filing a formal written grievance with the insurer within 30 days, to filing at igms.irda.gov.in under IRDAI Bima Bharosa if unresolved after 30 days, to the Insurance Ombudsman reachable through irdai.gov.in contacts, to the District Consumer Dispute Commission under the Consumer Protection Act, each step listing its timeline and the documents to submit, with IRDAI Bima Bharosa 155255 and igms.irda.gov.in shown at the foot' },
    ],
  },
  {
    pageUrl: '/blog/festive-season-scam-india',
    images: [
      { url: '/blog/blog60/festive-season-scam-india-hero.jpg', title: 'Festive season scam India 2026, fake Diwali sale website gifting fraud', caption: 'A pair of hands holding a smartphone against a backdrop of lit Diwali diyas and marigold garlands, the screen showing a Diwali Mega Sale banner advertising 90 percent off with an Apple iPhone listed at Rs 8,999 against a struck through Rs 99,900, above a red browser warning that the website is suspicious and may be a scam, with the address bar reading flashdeals-zone.shop' },
      { url: '/blog/blog60/festive-season-scam-types-india.jpg', title: '7 festive season scam types India 2026, fake sale gifting WhatsApp charity counterfeit booking cashback', caption: 'A seven tile grid on a dark navy background with festive gold borders setting out the festive fraud formats in India: fake big sale websites cloning Flipkart and Amazon, fake gifting portals that collect and disappear, WhatsApp offer forwards carrying fake coupons and deal codes, festival charity scams using unverified QR codes near pandals, counterfeit products including fake gold and adulterated sweets, fake event booking for Dussehra and Navratri shows, and cashback fraud portals that harvest card details' },
      { url: '/blog/blog60/safe-festive-shopping-rules-india.jpg', title: 'Safe festive shopping rules India 2026, how to shop safely Diwali Navratri', caption: 'A festive rules card on warm cream and gold listing seven safe shopping rules for the Indian festive season: type sale URLs directly rather than opening them from SMS or WhatsApp, check any site at rakshaai.co before entering card details, treat 90 percent off on genuine brands as fake, use a credit card or cash on delivery for new sellers and never UPI to unknowns, verify cashback offers only in the bank official app, donate to charity through GiveIndia or the charity official site, and track every purchase with an immediate screenshot of the confirmation' },
      { url: '/blog/blog60/real-vs-fake-festive-sale-india.jpg', title: 'Real vs fake festive sale website India, how to identify fake Diwali sale', caption: 'A side by side comparison of a genuine and a fraudulent festive sale listing for the same phone, the real one on the official flipkart.com domain at a realistic 12 percent discount with secure platform checkout and thousands of verified reviews, the fake one on a lookalike flipkart-diwali-offer.com domain at an impossible 90 percent discount asking for UPI payment to a personal ID with five identical five star reviews, with annotations marking the fake domain, the impossible discount, the unsafe payment method and the fake reviews' },
    ],
  },
  {
    pageUrl: '/blog/transnational-cyber-fraud-india',
    images: [
      { url: '/blog/blog59/transnational-cyber-fraud-india-hero.jpg', title: 'Transnational cyber fraud India 2026, Southeast Asian scam compound Cambodia Myanmar Laos', caption: 'A dark investigative map visualisation with India at the centre and glowing red arrows flowing inward from Myanmar, Laos, Cambodia and Dubai into Delhi, Mumbai, Hyderabad and Bengaluru, each arrow labelled with a fraud type, Digital Arrest, Investment Fraud and Romance Scam, while a man in the foreground holds a phone showing an incoming call from an unknown Indian number' },
      { url: '/blog/blog59/recognize-scam-compound-scripts-india.jpg', title: 'How to recognize scam compound scripts India, digital arrest investment romance common patterns', caption: 'A script recognition card showing the three patterns run from Southeast Asian scam compounds against Indian victims: digital arrest built on fear, urgency, authority, isolation and secrecy, investment fraud built on trust building, small wins, a large deposit and a blocked withdrawal, and romance scams built on warmth, trust, a manufactured crisis, a money request and disappearance, with the closing line that the script is the pattern and the caller location does not matter' },
      { url: '/blog/blog59/scam-compound-recruitment-emergency-steps-india.jpg', title: 'What to do if someone recruited into scam compound Southeast Asia India, MEA helpline emergency steps', caption: 'An emergency action card for families of Indians recruited into overseas scam operations: call the MEA 24x7 helpline on 1800 118 797, file a distress report with the Ministry of External Affairs through the Indian Community Welfare Fund route, file an FIR at the local police station as trafficking for cyber crime, and save the last known contact details and location before reporting, with a note that this is human trafficking and that MEA has repatriated hundreds of Indians from these compounds' },
    ],
  },
  {
    pageUrl: '/blog/pan-card-fraud-india',
    images: [
      { url: '/blog/blog58/pan-card-fraud-india-hero.jpg', title: 'PAN card fraud India 2026, identity theft fake loan ITR misuse', caption: 'An Indian PAN card on a dark surface with blue and red data streams cascading over it, and three fraud notifications overlaid above it reading loan application approved for Rs 3,50,000, new company registered as XYZ Pvt Ltd, and ITR filed with a refund of Rs 82,000 credited, while the cardholder name and number are pixelated' },
      { url: '/blog/blog58/6-pan-misuse-types-india.jpg', title: '6 ways PAN card misused India 2026, fake loan ITR company SIM dark web KYC', caption: 'The six ways stolen PAN details are used in India: fake personal and business loan applications in your name, fake ITR filings with refunds credited to a scammer account, fake LLP and private limited company registration without consent, SIM cards registered using your PAN, dark web sale of PAN and Aadhaar packages to fraud buyers, and KYC bypass to open bank and investment accounts without your knowledge' },
      { url: '/blog/blog58/how-to-check-pan-misuse-india.jpg', title: 'How to check if PAN is misused India, 7 free checks CIBIL ITR MCA TAFCOP', caption: 'Seven free checks that reveal PAN misuse in under ten minutes, covering the CIBIL credit report for unknown loan inquiries, ITR filing history on the income tax e-filing portal, company registrations at mca.gov.in through View Signatory Details, SIM cards on Sanchar Saathi TAFCOP, Form 26AS for all TDS credits on your PAN, CIBIL credit alerts for new activity, and unexplained OTPs that signal an account being opened in your name' },
      { url: '/blog/blog58/how-to-protect-pan-card-india.jpg', title: 'How to protect PAN card from misuse India, safe sharing rules', caption: 'Five rules for protecting a PAN card in India: self attest every copy with the purpose and date written across it, never share PAN on WhatsApp groups unknown websites or email, always take a written acknowledgment when submitting a PAN copy, set credit alerts for any new inquiry linked to your PAN, and keep PAN and Aadhaar linking active as an extra verification layer for new accounts' },
    ],
  },
  {
    pageUrl: '/blog/social-media-account-cloning-india',
    images: [
      { url: '/blog/blog57/social-media-account-cloning-india-hero.jpg', title: 'Social media account cloning India 2026, fake profile identity theft scam', caption: 'A split smartphone screen showing a genuine Instagram profile beside a near identical cloned account with the same photo, an added underscore in the username, zero posts, and direct messages already sent to the real account followers asking for Rs 5,000' },
      { url: '/blog/blog57/4-account-cloning-types-india.jpg', title: '4 types of social media account cloning India 2026, Instagram Facebook WhatsApp LinkedIn', caption: 'The four account cloning attacks active in India: Instagram and Facebook profile cloning that copies photos and bio then targets your followers, WhatsApp impersonation using your photo and name from a new number, LinkedIn business cloning aimed at colleagues and clients, and YouTube channel cloning used to run fake investment livestreams' },
      { url: '/blog/blog57/how-to-check-if-account-cloned-india.jpg', title: 'How to check if your account has been cloned India, self search checklist', caption: 'A six step self check that takes three minutes, covering searching your own name on Facebook, Instagram and LinkedIn, asking three trusted contacts about messages from you, checking Instagram Login Activity for unknown devices, setting a Google Alert for your name, and reviewing the follow requests sent from your account' },
      { url: '/blog/blog57/how-to-report-cloned-account-india.jpg', title: 'How to report cloned account on Instagram Facebook LinkedIn India, step by step', caption: 'The impersonation reporting route on each platform, Instagram through Report then it is pretending to be me, Facebook through Report then fake account then me, and LinkedIn through More then Report or Block then pretending to be me, plus posting a warning on your real account and filing at cybercrime.gov.in under identity theft' },
    ],
  },
  {
    pageUrl: '/blog/cyber-fraud-case-studies-india',
    images: [
      { url: '/blog/blog56/cyber-fraud-case-studies-india-hero.jpg', title: 'Cyber fraud case studies India 2026, real victims real losses digital arrest task scam', caption: 'A wall of investigative case cards documenting Indian cyber fraud losses, with a person studying the Bengaluru Rs 24 crore digital arrest, the Hyderabad fake ED impersonation and the Pune Telegram task scam files' },
      { url: '/blog/blog56/5-cyber-fraud-case-studies-india.jpg', title: '5 cyber fraud case studies India 2026, losses amounts victims scam types', caption: 'Five documented Indian cyber fraud cases summarised as data cards, covering digital arrest in Bengaluru, Enforcement Directorate impersonation in Hyderabad, a Telegram task scam in Pune, a fake investment app in Kothrud and loan app blackmail' },
      { url: '/blog/blog56/what-cyber-fraud-cases-have-in-common-india.jpg', title: 'What all cyber fraud cases in India have in common, 7 universal patterns', caption: 'The seven patterns shared by every documented Indian cyber fraud case: intense urgency, forced isolation, use of real personal data, fear or greed as the trigger, a critical ten minute window, recovery for those who reported inside an hour, and total loss for those who felt shame first' },
      { url: '/blog/blog56/cyber-fraud-recovery-timeline-india.jpg', title: 'Cyber fraud recovery timeline India, speed of reporting determines outcome', caption: 'A comparison of two reporting timelines, one where the victim called 1930 within 30 minutes and a lien was placed on the receiving account, and one where shame delayed reporting until the money had been layered across multiple accounts' },
    ],
  },
  {
    pageUrl: '/blog/public-wifi-safety-india',
    images: [
      { url: '/blog/blog55/public-wifi-safety-india-hero.jpg', title: 'Public WiFi safety India 2026, airport cafe hotel free WiFi hacking risk', caption: 'A traveller at an Indian airport cafe connected to Airport_Free_WiFi with a banking app open, while a second person a few tables away runs a WiFi analysis tool showing captured data packets' },
      { url: '/blog/blog55/4-public-wifi-attack-types-india.jpg', title: '4 public WiFi attack types India, evil twin man in the middle packet sniffing malware', caption: 'The four ways public WiFi is exploited in India: an evil twin fake hotspot broadcasting the real network name, a man in the middle position reading traffic, packet sniffing of unencrypted data on the shared network, and malware or APK delivery through a compromised network' },
      { url: '/blog/blog55/7-public-wifi-safety-rules-india.jpg', title: 'How to stay safe on public WiFi India, 7 rules for airport hotel and cafe', caption: 'Seven public WiFi safety rules for India, covering banking only on mobile data, verifying the network name with venue staff, HTTPS only browsing, tethering to your own phone hotspot, using a VPN, disabling auto connect, and logging out of every account' },
      { url: '/blog/blog55/how-vpn-works-public-wifi-india.jpg', title: 'How a VPN works on public WiFi India, encrypted tunnel explained', caption: 'A VPN comparison showing an encrypted tunnel between device and internet against an unprotected connection that anyone on the same public network can read, with ProtonVPN noted as a free tier option' },
    ],
  },
  {
    pageUrl: '/blog/ai-scam-india',
    images: [
      { url: '/blog/blog54/ai-scam-india-hero.jpg', title: 'AI scam India 2026, artificial intelligence fraud targeting an Indian smartphone user', caption: 'A split view with an AI network on one side radiating the five scam types of voice clone, deepfake video, AI phishing, fake customer care and KYC bypass, and a worried Indian smartphone user receiving a suspicious call on the other' },
      { url: '/blog/blog54/6-ai-scam-types-india.jpg', title: '6 ways AI is used for scams in India 2026, voice deepfake phishing chatbot KYC call centre', caption: 'A hub diagram of the six AI fraud categories active in India: voice cloning for fake family emergencies, deepfake celebrity investment videos, personalised AI phishing, chatbot customer care impersonation, AI generated KYC bypass documents and automated mass scam call centres' },
      { url: '/blog/blog54/how-to-detect-ai-fraud-india.jpg', title: 'How to detect AI fraud India 2026, six detection methods', caption: 'Six detection checks covering voice calls, video, phishing messages, chatbots and video KYC, ending with the universal defence of a ten minute pause and independent verification before any financial action' },
      { url: '/blog/blog54/india-ai-fraud-laws-2026.jpg', title: 'India AI fraud laws 2026, IT Amendment Rules synthetic media and deepfakes', caption: 'India legal response to AI fraud, covering the IT Amendment Rules 2026 effective 20 February 2026, IT Act Section 66D on cheating by personation, and the DPDP Act 2023 data protection obligations' },
    ],
  },
  {
    pageUrl: '/blog/mobile-app-safety-india',
    images: [
      { url: '/blog/blog53/mobile-app-safety-india-hero.jpg', title: 'Mobile app safety India 2026, fake banking app vs real app on the Play Store', caption: 'Two phone screens compared side by side, a fake bank app with 12 reviews and an altered developer name beside the genuine app with 250K plus reviews' },
      { url: '/blog/blog53/dangerous-app-permissions-india.jpg', title: 'Dangerous app permissions India, what apps should never ask for', caption: 'Red flag permissions including SMS access, full contacts, call logs, accessibility services and device administrator rights, and the rare cases where each is acceptable' },
      { url: '/blog/blog53/7-point-app-safety-check-india.jpg', title: 'How to check if an app is safe to install India, 7 point safety check', caption: 'Seven checks to run before every install, covering store source, developer name, downloads, recent 1 star reviews, permissions, a scam search and official website verification' },
      { url: '/blog/blog53/audit-phone-apps-india.jpg', title: 'How to audit apps on your phone India, remove dangerous apps and permissions', caption: 'Four step phone audit using the Android permission manager to review SMS, contacts and microphone access, revoke what is not needed and uninstall unknown apps' },
    ],
  },
  {
    pageUrl: '/blog/fake-scholarship-scam-india',
    images: [
      { url: '/blog/blog52/fake-scholarship-scam-india-hero.jpg', title: 'Fake scholarship scam India 2026, PM scholarship SMS fraud', caption: 'A mother and son look at a fake PM Scholarship 2026 SMS demanding a processing fee before the grant is released' },
      { url: '/blog/blog52/official-scholarship-portals-india.jpg', title: 'Official scholarship portals India, NSP AICTE UGC Vidya Lakshmi', caption: 'Bookmark card listing scholarships.gov.in, aicte-india.org, ugc.gov.in and vidyalakshmi.co.in as the only official portals' },
      { url: '/blog/blog52/6-scholarship-scam-types-india.jpg', title: '6 scholarship scam types India 2026', caption: 'Fake PM SMS, fake NSP clone, fake abroad grant, easy education loan, fake AICTE UGC notice, and fake coaching scholarship test' },
      { url: '/blog/blog52/real-scholarships-never-charge-fees.jpg', title: 'The one rule about scholarships India, real scholarships never charge fees', caption: 'Real scholarships never charge processing, registration or verification fees, verify at scholarships.gov.in' },
    ],
  },
  {
    pageUrl: '/blog/mutual-fund-scam-india',
    images: [
      { url: '/blog/blog50/mutual-fund-scam-india-hero.jpg', title: 'Mutual fund scam India 2026 fake SIP guaranteed returns', caption: 'A phone shows a fake SIP dashboard with guaranteed returns and a blocked withdraw button beside a laptop showing the fund is not found' },
      { url: '/blog/blog50/six-mutual-fund-scam-types-india.jpg', title: 'Six mutual fund scam types India 2026', caption: 'Fake SIP plan, cloned AMC app, fake SEBI WhatsApp group, fake PMS, SIP cancellation fraud and fake returns dashboard' },
      { url: '/blog/blog50/verify-mf-advisor-sebi-amfi-steps-india.jpg', title: 'How to verify a mutual fund advisor in India', caption: 'Five step guide to verifying an MF advisor using SEBI and AMFI registration checks' },
      { url: '/blog/blog50/safe-mf-investment-platforms-india-2026.jpg', title: 'Safe mutual fund investment platforms India 2026', caption: 'Direct AMC channels and SEBI-regulated third-party platforms including Groww, Zerodha Coin, Paytm Money and ET Money' },
    ],
  },
  {
    pageUrl: '/blog/chakshu-portal-india-how-to-report',
    images: [
      { url: '/blog/blog48/chakshu-portal-india-hero.webp', title: 'Chakshu portal India scam report guide', caption: 'Illustration of a suspicious call report and submission confirmation' },
      { url: '/blog/blog48/chakshu-vs-1930-vs-cybercrime-india.webp', title: 'Chakshu, 1930 and cybercrime.gov.in comparison', caption: 'When to use each official Indian fraud reporting route' },
      { url: '/blog/blog48/sanchar-saathi-tools-india.webp', title: 'Sanchar Saathi citizen tools in India', caption: 'Chakshu, lost phone blocking and mobile connection checks, with an article correction about DIP' },
      { url: '/blog/blog48/check-sim-cards-aadhaar-tafcop.webp', title: 'Check mobile connections in your name through Sanchar Saathi', caption: 'Steps to identify and report mobile connections that are not yours' },
    ],
  },
  {
    pageUrl: '/blog/cyber-hygiene-india',
    images: [
      { url: '/blog/blog49/cyber-hygiene-india-hero.jpg', title: 'Cyber hygiene India 2026 daily safety habits', caption: 'A morning desk with a phone, cyber safety checklist, calendar and chai' },
      { url: '/blog/blog49/ten-daily-cyber-hygiene-habits-india.jpg', title: 'Ten daily cyber hygiene habits for India', caption: 'A printable checklist for calls, links, payments, alerts, passwords and reporting' },
      { url: '/blog/blog49/five-minute-weekly-security-routine-india.jpg', title: 'Five-minute weekly cyber security routine India', caption: 'A Sunday routine for bank, Aadhaar, permissions, beneficiaries and alerts' },
      { url: '/blog/blog49/teach-family-cyber-safety-habits-india.jpg', title: 'Teach cyber safety habits to family in India', caption: 'A three-stage family plan starting with OTP safety' },
    ],
  },
  {
    pageUrl: '/blog/password-safety-india',
    images: [
      {
        url: '/blog/blog47/password-safety-india-hero.jpg',
        title: 'Password safety India 2026 and weak password warning',
        caption: 'A login screen contrasts predictable passwords with a long unique passphrase',
      },
      {
        url: '/blog/blog47/weak-vs-strong-password-india.jpg',
        title: 'Weak and strong password examples for India',
        caption: 'A visual comparison of short predictable passwords and long unique alternatives',
      },
      {
        url: '/blog/blog47/enable-2fa-india.jpg',
        title: 'How to enable two-factor authentication in India',
        caption: 'Two-factor authentication priorities for email, banking, WhatsApp and social media',
      },
      {
        url: '/blog/blog47/free-password-managers-india.jpg',
        title: 'Free password manager options for India',
        caption: 'Password manager options for browsers, Android, iPhone and desktop users',
      },
    ],
  },
  {
    pageUrl: '/blog/online-shopping-scam-india',
    images: [
      {
        url: '/blog/blog46/online-shopping-scam-india-hero.jpg',
        title: 'Online shopping scam India 2026 and fake product warning',
        caption: 'A shopper compares a polished sneaker listing with the counterfeit shoes that arrived',
      },
      {
        url: '/blog/blog46/seven-online-shopping-scams-india.jpg',
        title: 'Seven online shopping scam types in India',
        caption: 'Fake sellers, counterfeit products, non-delivery, return traps, WhatsApp fraud, fake sales and substitution',
      },
      {
        url: '/blog/blog46/safe-online-shopping-checklist-india.jpg',
        title: 'Safe online shopping checklist for India in 2026',
        caption: 'Eight seller, website, payment, evidence and return-policy checks to complete before paying',
      },
      {
        url: '/blog/blog46/online-seller-scam-response-india.jpg',
        title: 'What to do after an online seller scam in India',
        caption: 'Platform complaint, bank dispute, National Consumer Helpline, cybercrime report and RakshaAI warning steps',
      },
    ],
  },
  {
    pageUrl: '/blog/real-estate-scam-india',
    images: [
      {
        url: '/blog/blog45/real-estate-scam-india-hero.webp',
        title: 'Real estate scam India 2026 and fake builder warning',
        caption: 'A couple compares property documents at an abandoned construction project under litigation',
      },
      {
        url: '/blog/blog45/six-real-estate-scams-india.webp',
        title: 'Six real estate scam types in India',
        caption: 'Fake builders, duplicate sales, false RERA claims, land conversion, forged authority, and rental advance fraud',
      },
      {
        url: '/blog/blog45/property-verification-checklist-india.webp',
        title: 'Property deal verification checklist for India',
        caption: 'Seven checks covering RERA, title, encumbrances, company status, land use, legal review, and traceable payment',
      },
      {
        url: '/blog/blog45/rera-homebuyer-rights-india.webp',
        title: 'RERA homebuyer rights in India',
        caption: 'Refund, defect rectification, complaint, and project disclosure rights under RERA',
      },
    ],
  },
  {
    pageUrl: '/blog/credit-card-fraud-india',
    images: [
      {
        url: '/blog/blog44/credit-card-fraud-india-hero.webp',
        title: 'Credit card fraud India 2026 and ATM skimming warning',
        caption: 'A close view of a payment card entering a suspicious ATM card slot at night',
      },
      {
        url: '/blog/blog44/six-card-fraud-methods-india.webp',
        title: 'Six credit and debit card fraud methods in India',
        caption: 'ATM skimming, phishing, CNP fraud, POS cloning, vishing, and data breach methods',
      },
      {
        url: '/blog/blog44/atm-safety-rules-india.webp',
        title: 'Five ATM safety rules to prevent card skimming in India',
        caption: 'Card slot inspection, PIN protection, safer ATM locations, alerts, and official bank contact rules',
      },
      {
        url: '/blog/blog44/lock-card-india-60-seconds.webp',
        title: 'How to lock a credit or debit card in India',
        caption: 'Bank app, official fraud helpline, and transaction dispute methods for fast card protection',
      },
    ],
  },
  {
    pageUrl: '/blog/travel-scam-india',
    images: [
      {
        url: '/blog/blog43/travel-scam-india-hero.jpg',
        title: 'Travel scam India 2026 targeting tourists and pilgrims',
        caption: 'A family discovers that a pilgrimage package booked through an unknown WhatsApp contact may be fake',
      },
      {
        url: '/blog/blog43/seven-travel-scams-india.jpg',
        title: 'Seven travel scam types active in India in 2026',
        caption: 'Fake yatra packages, hotels, WhatsApp agents, taxi fares, tourist centres, gems, and charity collections',
      },
      {
        url: '/blog/blog43/official-travel-booking-portals-india-edited.jpg',
        title: 'Official travel booking portal reference for India',
        caption: 'A shareable reference covering hotels, trains, Char Dham, flights, and travel agents',
      },
      {
        url: '/blog/blog43/safe-travel-payment-rules-india-edited.jpg',
        title: 'Safe travel payment rules for India in 2026',
        caption: 'Six payment checks before paying for a travel package, pilgrimage service, or hotel room',
      },
    ],
  },
  {
    pageUrl: '/blog/cyber-law-india-victim-rights',
    images: [
      {
        url: '/blog/blog42/cyber-law-india-victim-rights-hero.webp',
        title: 'India cyber law 2026 fraud victim rights and reporting routes',
        caption: 'A fraud victim holds an RBI circular and opens the national cybercrime reporting interface',
      },
      {
        url: '/blog/blog42/five-legal-rights-cyber-fraud-victim-india.webp',
        title: 'Five legal rights of cyber fraud victims in India',
        caption: 'RBI liability, FIR information, consumer redress, regulator escalation, and data security remedies',
      },
      {
        url: '/blog/blog42/file-cyber-fraud-fir-india.webp',
        title: 'How to file a cyber fraud FIR in India',
        caption: 'Evidence, cybercrime portal, police complaint, acknowledgement, and escalation steps',
      },
      {
        url: '/blog/blog42/india-cyber-fraud-laws-2026.webp',
        title: 'India cyber fraud laws 2026 reference',
        caption: 'IT Act, BNS, RBI customer protection, DPDP transition, and consumer law reference',
      },
    ],
  },
  {
    pageUrl: '/blog/business-scam-india',
    images: [
      {
        url: '/blog/blog41/business-scam-india-hero.webp',
        title: 'Business scam India 2026, fake purchase order targeting an Indian SME',
        caption: 'A textile business owner reviews a suspicious bulk order that demands a registration payment',
      },
      {
        url: '/blog/blog41/seven-business-scams-india.webp',
        title: 'Seven business scam types targeting Indian SMEs and freelancers',
        caption: 'Fake orders, overpayments, GST refund phishing, fake UPI proof, freelancer apps, directory listings, and CEO fraud',
      },
      {
        url: '/blog/blog41/verify-new-client-india.webp',
        title: 'How to verify a new client in India with eight checks',
        caption: 'MCA, GST, domain, reputation, phone, video, contract, and UPI ID verification checklist',
      },
      {
        url: '/blog/blog41/business-protection-rules-india.webp',
        title: 'Ten rules to protect an Indian small business from scams',
        caption: 'Client verification, confirmed payments, milestones, dual approval, GST checks, and team training',
      },
    ],
  },
  {
    pageUrl: '/blog/dark-web-india',
    images: [
      {
        url: '/blog/blog40/dark-web-india-hero.webp',
        title: 'Dark web India 2026, personal data Aadhaar bank card and phone number offered for sale',
        caption: 'An editorial illustration of identity, banking, and phone data advertised in an underground marketplace',
      },
      {
        url: '/blog/blog40/indian-data-exposure-timeline.webp',
        title: 'Recent Indian data exposure reports from 2023 to 2026',
        caption: 'Timeline covering CoWIN reports, Aadhaar-linked information, CYFIRMA threat research, and the Bank of Baroda incident',
      },
      {
        url: '/blog/blog40/free-data-exposure-checks.webp',
        title: 'How to check if personal data is exposed in India for free',
        caption: 'Five checks covering email breaches, phone scam signals, Aadhaar history, credit enquiries, and unexpected OTPs',
      },
      {
        url: '/blog/blog40/what-to-do-data-exposed.webp',
        title: 'Six actions to take after personal data exposure in India',
        caption: 'Password, Aadhaar, banking, credit, two-factor authentication, and 1930 response checklist',
      },
    ],
  },
  {
    pageUrl: '/blog/cyber-safety-students-india',
    images: [
      {
        url: '/blog/blog39/cyber-safety-students-hero.webp',
        title: 'Cyber safety for students India 2026, scams targeting college students',
        caption: 'A college student verifies an internship offer that demands a security deposit before accepting it',
      },
      {
        url: '/blog/blog39/seven-student-scams.webp',
        title: 'Seven scams targeting Indian college students in 2026',
        caption: 'Fake internships, Telegram task fraud, hostel advances, sextortion, education loan traps, placement fraud, and investment scams',
      },
      {
        url: '/blog/blog39/eight-student-safety-rules.webp',
        title: 'Eight cyber safety rules for Indian college students',
        caption: 'A shareable digital safety checklist covering internships, hostels, sextortion, OTPs, two-factor authentication, and 1930',
      },
      {
        url: '/blog/blog39/tell-someone-support-card.webp',
        title: 'Support advice for Indian students affected by scams',
        caption: 'Tell someone you trust, call 1930 for financial cyber fraud, and use Tele MANAS mental health support on 14416',
      },
    ],
  },
  {
    pageUrl: '/blog/bank-account-fraud-india',
    images: [
      {
        url: '/blog/blog38/bank-account-fraud-india-hero.jpg',
        title: 'Bank account fraud India 2026, how scammers access and empty Indian bank accounts',
        caption: 'A shocked account holder sees a zero balance after trusting a fake bank caller and sharing an OTP',
      },
      {
        url: '/blog/blog38/six-bank-fraud-methods.jpg',
        title: 'Six methods scammers use to access Indian bank accounts in 2026',
        caption: 'OTP phishing, SIM swap, net banking phishing, remote access, malicious APK files, and insider fraud',
      },
      {
        url: '/blog/blog38/bank-account-warning-signs.jpg',
        title: 'Seven warning signs that an Indian bank account may be compromised',
        caption: 'Unknown debits, signal loss, unexpected OTPs, password failure, new beneficiaries, unfamiliar devices, and reset emails',
      },
      {
        url: '/blog/blog38/secure-bank-account-60-seconds.jpg',
        title: 'How to secure a bank account in India with a 60 second safety check',
        caption: 'Transaction alerts, beneficiary review, login history, app lock, registered SIM, and official fraud number',
      },
    ],
  },
  {
    pageUrl: '/blog/social-media-scam-india',
    images: [
      {
        url: '/blog/blog37/social-media-scam-india-hero.webp',
        title: 'Social media scam India 2026, Facebook Instagram YouTube fraud types',
        caption: 'A smartphone displays a fake Facebook sale, Instagram brand message, and YouTube investment live stream',
      },
      {
        url: '/blog/blog37/social-media-scam-types.webp',
        title: 'Eight social media scam types active in India in 2026',
        caption: 'Facebook business pages, Instagram ads, YouTube deepfakes, giveaways, investment groups, modelling DMs, fake support, and phishing logins',
      },
      {
        url: '/blog/blog37/social-media-page-verification-checklist.webp',
        title: 'How to spot a fake social media page in India with seven checks',
        caption: 'Account, engagement, domain, MCA, history, and RakshaAI link checks before trusting a profile',
      },
      {
        url: '/blog/blog37/report-social-media-scam-india.webp',
        title: 'How to report a social media scam in India',
        caption: 'Facebook, Instagram, YouTube, RakshaAI, and cybercrime portal reporting routes',
      },
    ],
  },
  {
    pageUrl: '/blog/sms-scam-india',
    images: [
      {
        url: '/blog/blog36/sms-scam-india-hero.webp',
        title: 'SMS scam India 2026, reported text message fraud surges 146 percent',
        caption: 'Fake bank, delivery, and prize messages illustrate the urgent links used in SMS phishing',
      },
      {
        url: '/blog/blog36/sms-scam-146-percent-data.webp',
        title: 'SMS scam India BioCatch July 2026 mobile fraud statistics',
        caption: 'BioCatch customer data showing growth in SMS scams, mobile fraud sessions, and iOS fraud sessions',
      },
      {
        url: '/blog/blog36/seven-sms-scam-types.webp',
        title: 'Seven common types of scam SMS in India in 2026',
        caption: 'Bank, KYC, delivery, lottery, OTP, income tax, and government scheme scam message formats',
      },
      {
        url: '/blog/blog36/real-vs-fake-bank-sms.webp',
        title: 'Real vs fake bank SMS India sender and link comparison',
        caption: 'Registered sender ID compared with a suspicious mobile number and phishing link',
      },
    ],
  },
  {
    pageUrl: '/blog/cyber-fraud-hotspots-india',
    images: [
      {
        url: '/blog/blog35/cyber-fraud-hotspots-india-hero.webp',
        title: 'Cyber fraud hotspots India 2026, Jamtara Mewat cybercrime geography',
        caption: 'India map showing investigated cyber fraud network hotspots and routes toward Southeast Asia',
      },
      {
        url: '/blog/blog35/india-cybercrime-hotspots-map.webp',
        title: 'India cybercrime hotspots map 2026, Jamtara Mewat Bharatpur scam hubs',
        caption: 'Illustrative map of Jamtara, Mewat, Bharatpur, and connections to Southeast Asian scam compounds',
      },
      {
        url: '/blog/blog35/india-cybercrime-crackdown.webp',
        title: 'India cybercrime crackdown statistics and enforcement actions',
        caption: 'Cybercrime enforcement graphic covering blocked SIM cards, mule accounts, prevented transfers, and complaint assistance',
      },
    ],
  },
  {
    pageUrl: '/blog/lottery-scam-india',
    images: [
      { url: '/blog/blog32/lottery-scam-india-hero.webp', title: 'Lottery scam India 2026 fake KBC prize WhatsApp message warning', caption: 'An unsolicited KBC lucky draw message promising ₹25 lakh is marked fake' },
      { url: '/blog/blog32/lottery-scam-types.webp', title: 'Five lottery scam types active in India in 2026', caption: 'KBC WhatsApp, SMS prize, social giveaway, shopping lottery, and customs fee scam formats' },
      { url: '/blog/blog32/lottery-scam-one-rule.webp', title: 'The one rule that exposes a fake lottery in India', caption: 'You cannot win a lottery you never entered' },
      { url: '/blog/blog32/lottery-processing-fee-trap.webp', title: 'How the lottery processing fee scam escalates', caption: 'Repeated processing, customs, tax, and verification fees lead to loss with no prize' },
    ],
  },
  {
    pageUrl: '/blog/boss-scam-india',
    images: [
      { url: '/blog/blog29/boss-scam-hero.jpg', title: 'Boss scam India 2026 CEO impersonation warning', caption: 'A finance professional verifies an urgent confidential WhatsApp transfer request that appears to come from the managing director' },
      { url: '/blog/blog29/boss-scam-process.jpg', title: 'How the Boss Scam works in four steps', caption: 'Research, executive impersonation, urgent transfer request, and the malicious compliance file variant' },
      { url: '/blog/blog29/boss-scam-verification-rules.jpg', title: 'Seven rules to verify a CEO payment request', caption: 'Independent callback, dual approval, email checks, and immediate security reporting' },
      { url: '/blog/blog29/boss-scam-real-vs-fake.jpg', title: 'Real versus fake CEO payment message', caption: 'Comparison of legitimate process signals and boss scam warning signs' },
    ],
  },
  {
    pageUrl: '/blog/top-scams-india-2026',
    images: [
      {
        url: '/blog/blog28/top-scams-india-2026-hero.webp',
        title: 'Top 10 scams in India 2026 ranked by reported cybercrime losses',
        caption: 'July 2026 guide to investment fraud, digital arrest, UPI fraud, fake loan apps, sextortion, AI voice cloning, KYC phishing, job scams, resale fraud, and SIM swap attacks',
      },
      {
        url: '/blog/blog28/top-10-scams-ranked.webp',
        title: 'Top 10 scams in India 2026 ranking infographic',
        caption: 'Shareable ranking of major scams affecting India with reported financial impact and enforcement indicators',
      },
      {
        url: '/blog/blog28/india-cybercrime-statistics.webp',
        title: 'India cybercrime statistics 2025 and 2026 data card',
        caption: 'Reported cyber fraud losses, complaint volume, investment fraud share, and UPI fraud reporting survey data',
      },
      {
        url: '/blog/blog28/scam-protection-rules.webp',
        title: 'Five universal scam protection rules for India',
        caption: 'Quick safety checklist covering OTP security, independent verification, urgency warning signs, and cybercrime helpline 1930',
      },
    ],
  },
  {
    pageUrl: '/blog/upi-scam-india-2026',
    images: [
      { url: '/blog/upi-scam-india-2026/upi-scam-warning.webp', title: 'UPI scam warning India 2026', caption: 'UPI fraud drained over Rs 485 crore from Indian bank accounts in 2024' },
      { url: '/blog/upi-scam-india-2026/fake-collect-request.webp', title: 'Fake UPI collect request screen India' },
      { url: '/blog/upi-scam-india-2026/qr-code-scam-explainer.webp', title: 'How the fake QR code scam works in India' },
      { url: '/blog/upi-scam-india-2026/upi-safety-rules.webp', title: '7 UPI safety rules infographic India' },
    ],
  },
  {
    pageUrl: '/blog/digital-arrest-scam-india',
    images: [
      { url: '/blog/digital-arrest-scam-india/phone-cbi-call.webp', title: 'Incoming call from fake CBI Cyber Crime Division India' },
    ],
  },
  {
    pageUrl: '/blog/telegram-task-scam-india',
    images: [
      { url: '/blog/telegram-task-scam-india/telegram-task-scam-victim.webp', title: 'Telegram task scam victim India' },
    ],
  },
  {
    pageUrl: '/blog/how-to-check-fake-website-india',
    images: [
      { url: '/blog/how-to-check-fake-website-india/fake-website-hero.jpg', title: 'How to check if a website is fake India 2026' },
    ],
  },
  {
    pageUrl: '/blog/fake-customer-care-number-scam-india',
    images: [
      { url: '/blog/fake-customer-care-number-scam-india/fake-customer-care-hero.webp', title: 'Fake customer care number scam India Google search results' },
    ],
  },
  {
    pageUrl: '/blog/crypto-investment-scam-india-2026',
    images: [
      { url: '/blog/crypto-investment-scam-india-2026/crypto-scam-hero.jpg', title: 'Crypto investment scam India 2026 red flags' },
    ],
  },
  {
    pageUrl: '/blog/got-scammed-online-india-what-to-do',
    images: [
      { url: '/blog/got-scammed-online-india-what-to-do/scam-victim-shocked.jpg', title: 'Woman shocked at fraudulent bank transaction online scam India' },
      { url: '/blog/got-scammed-online-india-what-to-do/30-minutes-recovery-steps.jpg', title: 'The next 30 minutes can save your money scam recovery India', caption: 'Step-by-step scam recovery timeline for India' },
      { url: '/blog/got-scammed-online-india-what-to-do/gather-evidence-checklist.jpg', title: 'Documents to gather before filing cybercrime complaint India' },
      { url: '/blog/got-scammed-online-india-what-to-do/save-these-numbers-india.jpg', title: 'Save these numbers now 1930 cybercrime helpline India' },
    ],
  },
  {
    pageUrl: '/blog/ai-voice-cloning-scam-india',
    images: [
      { url: '/blog/ai-voice-cloning-scam-india/voice-cloning-scam-hero.jpg', title: 'AI voice cloning scam targeting Indian families 2026' },
      { url: '/blog/ai-voice-cloning-scam-india/how-voice-cloning-scam-works.jpg', title: 'How AI voice cloning scam works harvest clone call steal' },
      { url: '/blog/ai-voice-cloning-scam-india/family-code-word-setup.jpg', title: 'Set up family code word to protect against voice cloning scam India' },
      { url: '/blog/ai-voice-cloning-scam-india/detect-cloned-voice-5-checks.jpg', title: '5 checks to detect AI cloned voice call India' },
    ],
  },
  {
    pageUrl: '/blog/fake-loan-app-india-2026',
    images: [
      { url: '/blog/fake-loan-app-india-2026/fake-loan-app-hero.webp', title: 'Fake loan app India 2026  illegal instant loan app trap', caption: 'How fake loan apps blackmail victims using stolen contacts and photos' },
    ],
  },
  {
    pageUrl: '/blog/sextortion-scam-india',
    images: [
      { url: '/blog/sextortion-scam-india/sextortion-scam-hero.webp', title: 'Sextortion scam India 2026  WhatsApp video call blackmail', caption: 'Phone glowing on dark table with distressed person  sextortion cyber crime India' },
      { url: '/blog/sextortion-scam-india/sextortion-do-not-pay.webp', title: 'Do not pay sextortion scammer India  emergency action card', caption: 'Screenshot this card and share it  someone you know may need it today' },
      { url: '/blog/sextortion-scam-india/sextortion-variants-grid.webp', title: '4 types of sextortion scam India 2026  honeytrap video call AI deepfake hacked account' },
      { url: '/blog/sextortion-scam-india/sextortion-protection-rules.webp', title: 'How to protect yourself from sextortion India  6 safety rules checklist' },
    ],
  },
  {
    pageUrl: '/blog/stock-market-tip-scam-india',
    images: [
      { url: '/blog/stock-market-tip-scam-india/stock-tip-scam-hero.jpg', title: 'Stock market tip scam India 2026  fake SEBI advisor Telegram pump dump fraud', caption: 'Retail investor excited by Telegram stock tip, then left holding a worthless position after the scammer exits' },
      { url: '/blog/stock-market-tip-scam-india/pump-dump-chart.jpg', title: 'Pump and dump stock scam explained India  step by step how it works', caption: 'How scammers buy cheap illiquid stocks, tip them to thousands, then sell at peak leaving followers with losses' },
      { url: '/blog/stock-market-tip-scam-india/sebi-verify-steps.jpg', title: 'How to verify SEBI registered advisor India  5 steps sebi.gov.in guide', caption: 'Verify any stock advisor in 5 minutes using the official SEBI intermediary search' },
      { url: '/blog/stock-market-tip-scam-india/stock-scam-red-flags.jpg', title: '7 red flags of fake stock advisor India  pump dump warning signs checklist', caption: '7 signs that confirm a stock tip group is running a scam  check before investing' },
    ],
  },
  {
    pageUrl: '/blog/kyc-update-scam-india',
    images: [
      { url: '/blog/kyc-update-scam-india/kyc-scam-sms-hero.webp', title: 'KYC update scam India 2026  fake bank SMS phishing fraud', caption: 'Scammers create SMS messages identical to real bank alerts to steal account credentials' },
      { url: '/blog/kyc-update-scam-india/kyc-fraud-variants.webp', title: '5 types of KYC fraud India 2026  SMS phishing WhatsApp APK OTP call deepfake Aadhaar scam', caption: 'KYC fraud comes in five distinct forms each targeting Indian bank account holders' },
      { url: '/blog/kyc-update-scam-india/kyc-real-vs-fake.webp', title: 'Real vs fake KYC SMS India bank comparison table', caption: 'How to identify a fake KYC message from your bank in India in under 30 seconds' },
      { url: '/blog/kyc-update-scam-india/kyc-safety-rules.webp', title: '5 KYC safety rules India to avoid bank SMS phishing fraud', caption: 'Memorize these 5 rules to protect your bank account from KYC scam messages' },
    ],
  },
  {
    pageUrl: '/blog/aadhaar-data-breach-india',
    images: [
      { url: '/blog/aadhaar-data-breach-india/aadhaar-breach-hero.jpg', title: 'Aadhaar data breach India 2026  personal data sold on dark web', caption: 'India ranked 5th globally in breached accounts  your Aadhaar may already be accessible to scammers' },
    ],
  },
  {
    pageUrl: '/blog/parcel-delivery-scam-india',
    images: [
      { url: '/blog/parcel-delivery-scam-india/delivery-scam-hero.jpg', title: 'Fake delivery SMS scam India 2026  parcel phishing trap courier fraud', caption: 'The ₹5 customs fee is bait  entering card details on the fake delivery page gives scammers full account access' },
    ],
  },
  {
    pageUrl: '/blog/romance-scam-india',
    images: [
      { url: '/blog/romance-scam-india/romance-scam-hero.jpg', title: 'Romance scam India 2026  fake WhatsApp love messages before money request', caption: 'Fake NRIs and military officers build emotional bonds for weeks before asking for money  know the 7 red flags' },
    ],
  },
  {
    pageUrl: '/blog/whatsapp-scam-india',
    images: [
      { url: '/blog/whatsapp-scam-india/whatsapp-scam-hero.jpg', title: 'WhatsApp scam India 2026  8 dangerous message types stealing money from Indians', caption: 'WhatsApp is the primary delivery channel for financial fraud in India  know every message pattern before you tap' },
    ],
  },
  {
    pageUrl: '/blog/olx-scam-india',
    images: [
      { url: '/blog/olx-scam-india/olx-scam-hero.jpg', title: 'OLX scam India 2026  fake Army buyer advance payment fraud resale platform', caption: 'Every OLX scam removes in-person verification, builds trust, then exploits it  know all 6 active fraud methods' },
    ],
  },
  {
    pageUrl: '/blog/sim-swap-fraud-india',
    images: [
      { url: '/blog/sim-swap-fraud-india/sim-swap-hero.jpg', title: 'SIM swap fraud India 2026  phone shows No Service while bank sends transaction alert', caption: 'You did not click anything  your phone just lost signal while scammers received every bank OTP on your number' },
    ],
  },
  {
    pageUrl: '/blog/fake-rental-scam-india',
    images: [
      { url: '/blog/fake-rental-scam-india/rental-scam-hero.jpg', title: 'Fake rental scam India 2026  advance payment for non-existent flat listing fraud', caption: 'Fake listings on NoBroker and MagicBricks target every Indian moving to a new city  the flat does not exist' },
    ],
  },
  {
    pageUrl: '/blog/gaming-app-scam-india',
    images: [
      { url: '/blog/gaming-app-scam-india/gaming-scam-hero.jpg', title: 'Gaming app scam India 2026  fake earn-to-play fraud stealing money from Indian gamers', caption: 'The app lets you win twice to build excitement, then blocks your withdrawal unless you pay endless deposit fees' },
    ],
  },
  {
    pageUrl: '/blog/fake-government-website-india',
    images: [
      { url: '/blog/fake-government-website-india/fake-govt-website-hero.webp', title: 'Fake government website India 2026  fake Aadhaar portal charging fee vs real UIDAI free portal', caption: 'Fake .com portals charge Indians for Aadhaar updates and PAN cards that are completely free on official .gov.in portals' },
      { url: '/blog/fake-government-website-india/govt-free-services-bookmark-card.webp', title: 'Real official government website URLs India  bookmark these free services reference card', caption: 'All 8 government services listed with their official .gov.in URLs  Aadhaar, PAN, driving licence, EPFO, passport, voter ID' },
      { url: '/blog/fake-government-website-india/gov-in-vs-com-domain-rule.webp', title: 'Government website domain rule India  .gov.in is real .com is fake golden rule', caption: 'Real Indian government websites always end in .gov.in or .nic.in  any .com claiming to be government may be fake' },
      { url: '/blog/fake-government-website-india/google-search-fake-govt-warning.webp', title: 'How fake government websites appear in Google search results India  sponsored ad warning', caption: 'Scammers buy Google Ads for government service keywords  always scroll past sponsored results to find the official .gov.in portal' },
    ],
  },
]

const toolImages: Array<{
  pageUrl: string
  images: Array<{ url: string; title: string; caption?: string }>
}> = [
  {
    pageUrl: '/website-safety-checker',
    images: [
      { url: '/image/website-safety-check-indian-woman-examining-suspicious-site-rakshaai.jpg', title: 'Indian woman checking suspicious website safety with RakshaAI scam detector', caption: 'Free website safety checker for India  detect phishing and fake shopping sites instantly' },
      { url: '/image/https-padlock-vs-website-safety-encryption-trust-comparison-india.jpg', title: 'HTTPS padlock vs website safety  SSL encryption and trust comparison India' },
      { url: '/image/how-to-identify-fake-websites.jpg', title: 'How to identify fake websites in India  7 warning signs' },
    ],
  },
  {
    pageUrl: '/phone-number-checker',
    images: [
      { url: '/image/indian-woman-checking-suspicious-scam-call-rakshaai.jpg', title: 'Indian woman checking suspicious scam call number with RakshaAI', caption: 'Free phone number scam checker for India  verify unknown callers instantly' },
      { url: '/image/step-1-enter-phone-number-scam-checks-rakshaai.jpg', title: 'Step 1  Enter phone number for scam check on RakshaAI India' },
      { url: '/image/step-2-check-now-phone-number-fraud-lookup-rakshaai.jpg', title: 'Step 2  Check now button for phone number fraud lookup RakshaAI' },
      { url: '/image/step-3-scam-probability-score-result-rakshaai.jpg', title: 'Step 3  Scam probability score result for phone number RakshaAI India' },
      { url: '/image/report-scam-number-steps-india-rakshaai.jpg', title: 'How to report a scam phone number in India  RakshaAI steps' },
    ],
  },
  {
    pageUrl: '/upi-id-checker',
    images: [
      { url: '/image/upi-payment-verification-security-check-rakshaai.jpg', title: 'UPI payment verification and security check with RakshaAI India', caption: 'Free UPI ID scam checker  verify any UPI ID before sending money' },
      { url: '/image/upi-scam-recovery-5-steps-emergency-guide-india.jpg', title: 'UPI scam recovery 5 steps emergency guide India  call 1930' },
    ],
  },
  {
    pageUrl: '/emergency',
    images: [
      { url: '/image/emergency-steps-after-entering-data-scam-website-india-recovery-guide.jpg', title: 'Emergency steps after entering data on a scam website India  recovery guide', caption: 'Got scammed in India? Call 1930 immediately  step-by-step recovery guide' },
    ],
  },
]

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export function GET() {
  const allImagePages = [...blogImages, ...toolImages]
  const urlEntries = allImagePages
    .map(({ pageUrl, images }) => {
      const imageElements = images
        .map(({ url, title, caption }) => {
          const loc = `${SITE_URL}${url}`
          return [
            `      <image:image>`,
            `        <image:loc>${escapeXml(loc)}</image:loc>`,
            `        <image:title>${escapeXml(title)}</image:title>`,
            caption ? `        <image:caption>${escapeXml(caption)}</image:caption>` : '',
            `      </image:image>`,
          ]
            .filter(Boolean)
            .join('\n')
        })
        .join('\n')

      return `  <url>\n    <loc>${SITE_URL}${pageUrl}</loc>\n${imageElements}\n  </url>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlEntries}
</urlset>`

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
    },
  })
}
