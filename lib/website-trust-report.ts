import type { WebsiteTrustLevel } from "@/lib/seo/report-indexability";

export function timeAgo(dateString?: string): string {
  if (!dateString) return "Not available";
  const diff = Date.now() - new Date(dateString).getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);
  if (years > 0) return `${years} ${years === 1 ? "year" : "years"} ago`;
  if (months > 0) return `${months} ${months === 1 ? "month" : "months"} ago`;
  if (days > 0) return `${days} ${days === 1 ? "day" : "days"} ago`;
  if (hours > 0) return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;
  return `${minutes} ${minutes === 1 ? "minute" : "minutes"} ago`;
}

export function getVerdictConfig(trustLevel: WebsiteTrustLevel | null) {
  if (!trustLevel) {
    return {
      verdict: "Analysis Incomplete",
      verdictSub: "We could not fully assess this website",
      color: "#9ca3af",
      colorLight: "#f3f4f6",
      colorMid: "#d1d5db",
      scoreText: "text-gray-700 dark:text-gray-300",
      barColor: "bg-gray-400",
    };
  }
  if (trustLevel.percent >= 80) {
    return {
      verdict: "Likely Safe",
      verdictSub: "This website appears trustworthy based on our analysis",
      color: "#10b981",
      colorLight: "#d1fae5",
      colorMid: "#6ee7b7",
      scoreText: "text-emerald-600 dark:text-emerald-400",
      barColor: "bg-emerald-500",
    };
  }
  if (trustLevel.percent >= 50) {
    return {
      verdict: "Use With Caution",
      verdictSub: "Some risk signals detected  verify before transacting",
      color: "#f59e0b",
      colorLight: "#fef3c7",
      colorMid: "#fcd34d",
      scoreText: "text-amber-600 dark:text-amber-400",
      barColor: "bg-amber-500",
    };
  }
  return {
    verdict: "High Risk Website",
    verdictSub: "Multiple danger signals found  avoid sharing data or payments",
    color: "#ef4444",
    colorLight: "#fee2e2",
    colorMid: "#fca5a5",
    scoreText: "text-red-600 dark:text-red-400",
    barColor: "bg-red-500",
  };
}

export function getDomainAge(data: any): string {
  const created = data?.domain_info?.created;
  if (created) {
    const createdDate = new Date(created);
    if (!isNaN(createdDate.getTime())) {
      const now = new Date();
      let yrs = now.getFullYear() - createdDate.getFullYear();
      if (now.getMonth() < createdDate.getMonth() || (now.getMonth() === createdDate.getMonth() && now.getDate() < createdDate.getDate())) {
        yrs--;
      }
      if (yrs > 0) return `${yrs}+ years`;
      const days = Math.floor((now.getTime() - createdDate.getTime()) / (1000 * 60 * 60 * 24));
      return `${days} days`;
    }
  }
  const days = data?.domain_info?.domain_age_days;
  if (typeof days === "number") {
    const yrs = Math.round(days / 365.25);
    if (yrs > 0) return `${yrs}+ years`;
    return `${days} days`;
  }
  const pubYear = data?.website_publishing_date?.publish_year;
  if (pubYear) {
    const yrs = new Date().getFullYear() - pubYear;
    if (yrs > 0) return `${yrs}+ years`;
    return "< 1 year";
  }
  return "Unknown";
}

export function getSSLStatus(data: any): { label: string; ok: boolean } {
  const ssl = data?.ssl_info;
  if (!ssl) return { label: "Unknown", ok: false };
  if (ssl.valid) return { label: "Valid & Secure", ok: true };
  return { label: "Invalid", ok: false };
}

export type RiskSignalSeverity = "critical" | "warning";

export interface RiskSignal {
  id: string;
  label: string;
  detail: string;
  severity: RiskSignalSeverity;
}

export interface RiskSignalSummary {
  signals: RiskSignal[];
  criticalCount: number;
  warningCount: number;
  /** False when no security source returned usable data — never render this as "safe". */
  checked: boolean;
  /** Number of antivirus/blacklist engines that scanned the site (0 when unknown). */
  scannersTotal: number;
  headline: string;
  subline: string;
  tone: "safe" | "warning" | "danger" | "unknown";
}

const THREAT_LABELS: Record<string, string> = {
  MALWARE: "malware",
  SOCIAL_ENGINEERING: "phishing",
  UNWANTED_SOFTWARE: "unwanted software",
  POTENTIALLY_HARMFUL_APPLICATION: "harmful app",
};

function threatLabel(raw: unknown): string {
  const key = String(raw || "").toUpperCase();
  return THREAT_LABELS[key] || key.replace(/_/g, " ").toLowerCase() || "threat";
}

function plural(count: number, singular: string, pluralForm?: string): string {
  return count === 1 ? singular : pluralForm || `${singular}s`;
}

/**
 * Builds the evidence list behind the "Risk Signals" tile.
 *
 * Severity is deliberately split rather than summed: a malware detection and a
 * grumpy customer review are not the same kind of danger, so they never share a
 * counter. `checked` separates "we looked and found nothing" from "we had no
 * data" — the tile must never show the second one as green.
 */
export function getRiskSignalSummary(data: any): RiskSignalSummary {
  const signals: RiskSignal[] = [];
  let checked = false;

  // VirusTotal-style multi-engine blacklist scan
  const mw = data?.malicious_website;
  const stats = mw?.analysis_stats;
  const scannersTotal = stats
    ? Number(stats.harmless || 0) +
      Number(stats.malicious || 0) +
      Number(stats.suspicious || 0) +
      Number(stats.undetected || 0) +
      Number(stats.timeout || 0)
    : 0;
  if (mw?.success && stats) {
    checked = true;
    const malicious = Number(stats.malicious || 0);
    const suspicious = Number(stats.suspicious || 0);
    const vendors = Array.isArray(mw.bad_vendor_results)
      ? mw.bad_vendor_results.map((v: any) => v?.engine_name || v?.engine || v?.name).filter(Boolean)
      : [];
    const vendorSuffix = vendors.length > 0 ? ` (${vendors.slice(0, 3).join(", ")}${vendors.length > 3 ? `, +${vendors.length - 3} more` : ""})` : "";
    if (malicious > 0) {
      signals.push({
        id: "vt-malicious",
        label: `Flagged as malicious by ${malicious} security ${plural(malicious, "scanner")}`,
        detail: `Out of ${scannersTotal} antivirus and blacklist engines, ${malicious} classified this site as dangerous${vendorSuffix}.`,
        severity: "critical",
      });
    }
    if (suspicious > 0) {
      signals.push({
        id: "vt-suspicious",
        label: `Marked suspicious by ${suspicious} security ${plural(suspicious, "scanner")}`,
        detail: `${suspicious} of ${scannersTotal} engines flagged something unusual without confirming it as malicious${malicious > 0 ? "" : vendorSuffix}.`,
        severity: "warning",
      });
    }
  }

  // Google Safe Browsing
  const gsb = data?.is_malware;
  if (gsb && typeof gsb === "object") {
    const matches = Array.isArray(gsb.matches) ? gsb.matches : [];
    if (matches.length > 0) {
      checked = true;
      const types = Array.from(new Set(matches.map((m: any) => threatLabel(m?.threatType))));
      signals.push({
        id: "safe-browsing",
        label: `Google Safe Browsing warning: ${types.join(", ")}`,
        detail: `Google has confirmed ${matches.length} active ${plural(matches.length, "threat")} on this site. Chrome and Android will show an interstitial warning before it loads.`,
        severity: "critical",
      });
    }
  }

  // Google Web Risk
  const webRisk = data?.risk_website;
  if (webRisk?.success) {
    checked = true;
    const threats = Array.isArray(webRisk.threats) ? webRisk.threats : [];
    if (webRisk.is_safe === false || threats.length > 0) {
      const types = threats.length > 0 ? threats.map(threatLabel).join(", ") : "unspecified threat";
      signals.push({
        id: "web-risk",
        label: `Google Web Risk flagged this site: ${types}`,
        detail: "Google's threat database currently lists this URL as unsafe to visit.",
        severity: "critical",
      });
    }
  }

  // Community scam reports
  const reports = data?.related_scam_reports;
  if (Array.isArray(reports)) {
    checked = true;
    if (reports.length > 0) {
      signals.push({
        id: "scam-reports",
        label: `${reports.length} scam ${plural(reports.length, "report")} from the community`,
        detail: `${reports.length} ${plural(reports.length, "person has", "people have")} reported losing money or being deceived by this site. Read the reports below before transacting.`,
        severity: "critical",
      });
    }
  }

  // SSL / certificate
  const ssl = data?.ssl_info;
  if (ssl && Object.keys(ssl).length > 0) {
    checked = true;
    if (ssl.valid === false) {
      signals.push({
        id: "ssl-invalid",
        label: "No valid HTTPS certificate",
        detail: "Anything you type on this site — passwords, card numbers, OTPs — can be read in transit. Do not enter personal data.",
        severity: "critical",
      });
    } else if (ssl.self_signed) {
      signals.push({
        id: "ssl-self-signed",
        label: "Self-signed HTTPS certificate",
        detail: "The certificate was issued by the site owner, not a recognised authority, so it proves nothing about who runs this site.",
        severity: "warning",
      });
    } else if (typeof ssl.days_left === "number" && ssl.days_left <= 14) {
      signals.push({
        id: "ssl-expiring",
        label: ssl.days_left <= 0 ? "HTTPS certificate has expired" : `HTTPS certificate expires in ${ssl.days_left} ${plural(ssl.days_left, "day")}`,
        detail: "An expired or lapsing certificate usually means the site is poorly maintained.",
        severity: "warning",
      });
    }
  }

  // Domain age
  const ageDays = data?.domain_info?.domain_age_days;
  if (typeof ageDays === "number") {
    checked = true;
    if (ageDays < 90) {
      signals.push({
        id: "new-domain",
        label: `Domain registered only ${ageDays} ${plural(ageDays, "day")} ago`,
        detail: "Most scam sites are taken down within a few months of registration. Treat brand-new domains asking for payment with caution.",
        severity: "warning",
      });
    }
  }

  // Hosting IP reputation
  const abuseScore = Number(data?.domain_info?.ip_reputation?.abuse_score ?? 0);
  if (abuseScore > 50) {
    signals.push({
      id: "ip-abuse",
      label: `Hosting IP has an abuse score of ${abuseScore}/100`,
      detail: "The server hosting this site has been reported for abuse by other networks.",
      severity: "warning",
    });
  }

  // Negative customer sentiment — reputation, not a security threat
  const negReviews = Number(data?.website_reviews?.total_negative_sentiment_reviews ?? 0);
  if (negReviews > 0) {
    signals.push({
      id: "negative-reviews",
      label: `${negReviews} negative customer ${plural(negReviews, "review")}`,
      detail: "Complaints found across review sites. These are experience problems rather than security threats — read them in the reviews section below.",
      severity: "warning",
    });
  }

  const criticalCount = signals.filter((s) => s.severity === "critical").length;
  const warningCount = signals.length - criticalCount;

  let tone: RiskSignalSummary["tone"];
  let headline: string;
  let subline: string;

  if (!checked) {
    tone = "unknown";
    headline = "Not checked";
    subline = "We could not run security checks on this site, so treat it as unverified.";
  } else if (criticalCount > 0) {
    tone = "danger";
    headline = `${criticalCount} red ${plural(criticalCount, "flag")}`;
    subline = warningCount > 0 ? `Plus ${warningCount} more thing${warningCount === 1 ? "" : "s"} to check. Tap to see all.` : "Tap to see what was found.";
  } else if (warningCount > 0) {
    tone = "warning";
    headline = `${warningCount} to verify`;
    subline = "No threats found, but a few things are worth checking. Tap to see them.";
  } else {
    tone = "safe";
    headline = "No red flags";
    subline = scannersTotal > 0 ? `0 of ${scannersTotal} security scanners flagged this site.` : "No threats found across the security checks we ran.";
  }

  return { signals, criticalCount, warningCount, checked, scannersTotal, headline, subline, tone };
}

export type ScoreReasonTone = "critical" | "warning" | "info";

export interface ScoreReason {
  id: string;
  title: string;
  /** Plain-language "what this means for you" line. */
  meaning: string;
  tone: ScoreReasonTone;
}

/**
 * `trust_reasons` arrives as backend-phrased findings ("Domain is 7.5 years
 * old, less than 10 years.") that read as neutral or even positive to a user
 * even though each one cost the site points. Each rule rewrites a known
 * phrasing into a title plus a "what this means for you" line; anything
 * unmatched falls through to the raw string with a keyword-inferred tone, so a
 * new backend reason still renders rather than disappearing.
 */
const REASON_RULES: {
  id: string;
  test: RegExp;
  build: (m: RegExpMatchArray) => { title: string; meaning: string; tone: ScoreReasonTone };
}[] = [
  {
    id: "domain-age",
    test: /domain is ([\d.]+) years? old.*less than (\d+) years?/i,
    build: (m) => ({
      title: `Domain is ${m[1]} years old, under the ${m[2]}-year mark`,
      meaning: `A ${m[1]}-year history is a genuinely good sign — scam sites rarely last a year. Full marks are reserved for domains older than ${m[2]} years, so this costs a small number of points rather than flagging a problem.`,
      tone: "info",
    }),
  },
  {
    id: "online-duration",
    test: /site has been online for ([\d.]+) years?.*less than (\d+) years?/i,
    build: (m) => ({
      title: `Site has been online ${m[1]} years, under the ${m[2]}-year mark`,
      meaning: `The website has been continuously reachable for ${m[1]} years. Same as above — solid, but short of the ${m[2]}-year track record that scores full marks.`,
      tone: "info",
    }),
  },
  {
    id: "no-reviews",
    test: /no independent customer reviews/i,
    build: () => ({
      title: "No independent customer reviews found",
      meaning: "We could not find reviews on Trustpilot, Google, or similar sites. This is not a danger sign by itself, but it means you cannot check other customers' experience before you pay. Search for the name on social media and look for real, dated feedback.",
      tone: "warning",
    }),
  },
  {
    id: "no-gbp",
    test: /no google business listing/i,
    build: () => ({
      title: "No Google Business listing",
      meaning: "There is no verified Google profile with an address, phone number, or review history. Common for online-only businesses, but it removes one way of confirming a real company stands behind the site.",
      tone: "warning",
    }),
  },
  {
    id: "whois-privacy",
    test: /whois|privacy (is )?enabled|owner.*hidden/i,
    build: () => ({
      title: "Domain owner details are hidden",
      meaning: "The registration record hides who owns this domain. Many legitimate sites do this, but it means there is no public name to hold accountable if something goes wrong.",
      tone: "warning",
    }),
  },
  {
    id: "no-contact",
    test: /no (contact|phone|address)/i,
    build: (m) => ({
      title: `No ${m[1].toLowerCase()} details published`,
      meaning: "Genuine businesses make it easy to reach them. Missing contact details mean you would have no way to chase a refund or a failed delivery.",
      tone: "warning",
    }),
  },
];

const CRITICAL_HINTS = /scam|fraud|malware|phish|blacklist|malicious|reported|expired|invalid|suspicious|danger|stolen|counterfeit/i;
const WARNING_HINTS = /no |not found|missing|unable|could not|lack|hidden|unverified|limited/i;

function inferTone(text: string): ScoreReasonTone {
  if (CRITICAL_HINTS.test(text)) return "critical";
  if (WARNING_HINTS.test(text)) return "warning";
  return "info";
}

/** The backend's own explanation of what held this score back, rewritten for users. */
export function getScoreReasons(data: any): ScoreReason[] {
  const raw = Array.isArray(data?.trust_reasons) ? data.trust_reasons : [];
  return raw
    .map((entry: unknown) => String(entry || "").trim())
    .filter(Boolean)
    .map((text: string, index: number) => {
      for (const rule of REASON_RULES) {
        const match = text.match(rule.test);
        if (match) {
          const built = rule.build(match);
          return { id: rule.id, ...built };
        }
      }
      return {
        id: `reason-${index}`,
        title: text.replace(/\.$/, ""),
        meaning: "",
        tone: inferTone(text),
      };
    });
}

export interface TrustCategory {
  id: string;
  label: string;
  description: string;
  /** Null when the backend returned a no-data placeholder. */
  percent: number | null;
  scoreLabel: string;
  hasData: boolean;
}

const CATEGORY_META: Record<string, { label: string; description: string; order: number }> = {
  technical_trust: {
    label: "Technical security",
    description: "SSL certificate, hosting, domain records, and malware scans",
    order: 1,
  },
  unclear_business_legitimacy: {
    label: "Business legitimacy",
    description: "Contact details, policy pages, and company identifiers on the site",
    order: 2,
  },
  public_reputation_trust: {
    label: "Public reputation",
    description: "Reviews, complaints, and mentions found across the web",
    order: 3,
  },
  google_business_profile_trust: {
    label: "Google Business Profile",
    description: "Verified listing, address, and Google review history",
    order: 4,
  },
  related_scam_reports: {
    label: "Community scam reports",
    description: "Reports filed by RakshaAI users about this site",
    order: 5,
  },
};

/**
 * Maps `sectional_status` into display categories.
 *
 * A section with a negative `trust_score` is the backend's "nothing found"
 * placeholder — it arrives labelled DANGEROUS at 10%, which would paint a
 * legitimate site red for the crime of having no reviews. Those render as
 * "No data" instead. These categories show where a site stands per area; they
 * are deliberately not presented as adding up to the overall percentage,
 * because the backend total draws on signals beyond these sections.
 */
export function getTrustCategories(data: any): TrustCategory[] {
  const sections = data?.sectional_status;
  if (!sections || typeof sections !== "object") return [];

  return Object.entries(sections)
    .map(([key, value]: [string, any]) => {
      const meta = CATEGORY_META[key] || {
        label: key.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase()),
        description: "",
        order: 99,
      };
      const score = Number(value?.trust_score);
      const total = Number(value?.total_number_of_reviews);
      const percentRaw = Number(value?.trust_percentage);
      const hasData = Number.isFinite(score) && score >= 0;

      return {
        id: key,
        label: meta.label,
        description: meta.description,
        percent: hasData && Number.isFinite(percentRaw) ? Math.round(percentRaw) : null,
        scoreLabel: hasData && Number.isFinite(score) && Number.isFinite(total) ? `${score} of ${total} checks passed` : "Nothing found to score",
        hasData,
      };
    })
    .sort(
      (a, b) =>
        Number(b.hasData) - Number(a.hasData) ||
        (CATEGORY_META[a.id]?.order ?? 99) - (CATEGORY_META[b.id]?.order ?? 99)
    );
}

export function getScoreBreakdownItems(data: any) {
  const items: { label: string; value: number; status: string; detail: string }[] = [];

  // Domain age
  const ageDays = data?.domain_info?.domain_age_days;
  if (typeof ageDays === "number") {
    const score = ageDays > 365 * 3 ? 95 : ageDays > 365 ? 70 : ageDays > 180 ? 50 : 25;
    items.push({
      label: "Domain Age",
      value: score,
      status: score >= 70 ? "Good" : score >= 50 ? "Fair" : "Risky",
      detail: ageDays > 365 ? `Established domain (${Math.round(ageDays / 365.25)}+ years)` : `Relatively new domain (${ageDays} days)`,
    });
  }

  // SSL
  const ssl = data?.ssl_info;
  if (ssl) {
    const score = ssl.valid ? (ssl.self_signed ? 60 : 95) : 10;
    items.push({
      label: "SSL Certificate",
      value: score,
      status: ssl.valid ? (ssl.self_signed ? "Self-Signed" : "Valid") : "Invalid",
      detail: ssl.valid ? `Secured with ${ssl.issuer?.organizationName || "trusted CA"}` : "No valid SSL certificate found",
    });
  }

  // Malware blacklist
  const mw = data?.malicious_website;
  if (mw?.success) {
    const mal = mw.analysis_stats?.malicious || 0;
    const sus = mw.analysis_stats?.suspicious || 0;
    const score = mal > 0 ? 10 : sus > 0 ? 40 : 95;
    items.push({
      label: "Malware Blacklist",
      value: score,
      status: mal > 0 ? "Flagged" : sus > 0 ? "Suspicious" : "Clean",
      detail: mal > 0 ? `${mal} engine(s) flagged as malicious` : sus > 0 ? `${sus} engine(s) flagged as suspicious` : "No malware detected across security engines",
    });
  }

  // Phishing / Safe Browsing
  const gsb = data?.is_malware;
  if (gsb) {
    const hasMatches = Array.isArray(gsb.matches) && gsb.matches.length > 0;
    items.push({
      label: "Phishing Signals",
      value: hasMatches ? 5 : 95,
      status: hasMatches ? "Dangerous" : "Clean",
      detail: hasMatches ? `Google Safe Browsing flagged ${gsb.matches.length} threat(s)` : "No phishing threats found by Google Safe Browsing",
    });
  }

  // User reports
  const reports = data?.related_scam_reports;
  if (Array.isArray(reports)) {
    const count = reports.length;
    const score = count === 0 ? 90 : count <= 2 ? 50 : 15;
    items.push({
      label: "User Reports",
      value: score,
      status: count === 0 ? "None" : `${count} report(s)`,
      detail: count === 0 ? "No community scam reports filed" : `${count} scam report(s) from the community`,
    });
  }

  // Payment safety (from action_items)
  const ai = data?.action_items;
  if (ai?.payment_advice) {
    const riskLevel = (ai.risk_level || "").toLowerCase();
    const isLow = riskLevel.includes("low");
    const isMedium = riskLevel.includes("medium");
    const score = isLow ? 90 : isMedium ? 55 : 20;
    items.push({
      label: "Payment Safety",
      value: score,
      status: isLow ? "Safe" : isMedium ? "Caution" : "Risky",
      detail: ai.payment_advice,
    });
  }

  // Contact transparency
  const fb = data?.fb_page_info;
  const regBiz = data?.registered_business;
  if (fb || regBiz) {
    const hasFb = fb && Object.keys(fb).length > 0;
    const hasReg = regBiz && Object.keys(regBiz).length > 0;
    const score = hasReg ? 90 : hasFb ? 70 : 30;
    items.push({
      label: "Contact Transparency",
      value: score,
      status: hasReg ? "Verified" : hasFb ? "Partial" : "Limited",
      detail: hasReg ? "Business registration information available" : hasFb ? "Facebook business page found" : "Limited contact information available",
    });
  }

  return items;
}

/* ------------------------------------------------------------------ *
 * Copy-to-clipboard text builders
 *
 * Each section's plain-text form lives here rather than inside its own
 * component so the "Copy full report" button at the top of the page can
 * assemble the same text the individual section buttons produce, without
 * either copy drifting from the other.
 * ------------------------------------------------------------------ */

export function formatReportDate(d?: string): string {
  if (!d) return "N/A";
  try {
    return new Date(d).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  } catch {
    return String(d);
  }
}

export function getDomainDaysAgo(days?: number): string {
  if (!days && days !== 0) return "N/A";
  const yrs = Math.round((days || 0) / 365.25);
  if (yrs > 0) return `${yrs} years ago`;
  return `${days} days ago`;
}

/** Strips the markdown emphasis the backend puts in `summary` so pasted text reads cleanly. */
export function stripMarkdown(text?: string): string {
  if (!text) return "";
  return text
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/(^|\s)\*(\S.*?\S)\*(?=\s|$)/g, "$1$2")
    .replace(/`([^`]+)`/g, "$1")
    .trim();
}

export function getSslCopyText(data: any, summary?: string): string {
  const ssl = data?.ssl_info || {};
  const issuer = ssl.issuer || {};
  const subject = ssl.subject || {};
  const daysLeft = typeof ssl.days_left === "number" ? ssl.days_left : null;
  const san = Array.isArray(ssl.san) ? ssl.san : [];
  return [
    stripMarkdown(summary),
    `Status: ${ssl.valid ? "Valid & Secure" : "Invalid"}`,
    `Self-Signed: ${ssl.self_signed ? "Yes" : "No"}`,
    `Issuer Country: ${issuer.countryName || "N/A"}`,
    `Issuer Organization: ${issuer.organizationName || "N/A"}`,
    `Issuer: ${issuer.commonName || "N/A"}`,
    `Common Name: ${subject.commonName || "N/A"}`,
    `Days Until Expiry: ${daysLeft !== null ? `${daysLeft} days` : "N/A"}`,
    `Subject Alternative Names: ${san.length > 0 ? san.join(", ") : "None"}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function getDomainCopyText(data: any, summary?: string): string {
  const di = data?.domain_info || {};
  return [
    stripMarkdown(summary),
    `Domain: ${di.domain || "N/A"}`,
    `Status: ${di.status || "N/A"}`,
    `Domain Age: ${di.domain_age_days ? `${di.domain_age_days} days (${getDomainDaysAgo(di.domain_age_days)})` : "N/A"}`,
    `Created: ${formatReportDate(di.created)}`,
    `Updated: ${formatReportDate(di.updated)}`,
    `Expires: ${formatReportDate(di.expires)}`,
    `Registrar: ${di.registrar || "N/A"}`,
    `Privacy Enabled: ${di.privacy_enabled ? "Yes" : "No"}`,
    `IP Address: ${di.ip || "N/A"}`,
    `IP Usage: ${di.ip_reputation?.usage_type || "N/A"}`,
    `Abuse Score: ${di.ip_reputation?.abuse_score ?? "N/A"}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function getActionItemsCopyText(actionItems: any): string {
  if (!actionItems) return "";
  return [
    `Risk Level: ${actionItems.risk_level || "N/A"}`,
    actionItems.can_do?.length ? `Can Do:\n${actionItems.can_do.map((a: string) => `- ${a}`).join("\n")}` : null,
    actionItems.should_avoid?.length ? `Should Avoid:\n${actionItems.should_avoid.map((a: string) => `- ${a}`).join("\n")}` : null,
    actionItems.payment_advice ? `Payment Advice: ${actionItems.payment_advice}` : null,
    actionItems.reasons?.length ? `Reasons:\n${actionItems.reasons.map((a: string) => `- ${a}`).join("\n")}` : null,
    actionItems.trust_badges?.length ? `Trust Badges: ${actionItems.trust_badges.join(", ")}` : null,
  ]
    .filter(Boolean)
    .join("\n\n");
}

export function getLegitimacyCopyText(data: any): string {
  const legitimacy = data?.website_legitimacy_info;
  if (!legitimacy) return "";
  const pageLines = ["about", "terms", "contact", "privacy"].map(
    (page) => `${page[0].toUpperCase()}${page.slice(1)} Page: ${legitimacy.pages_found?.[page] ? "Found" : "Not Found"}`
  );
  return [
    ...pageLines,
    `Contact Info: ${legitimacy.contact_info_present ? "Present" : "Not Detected"}`,
    `Legal Identifiers: ${legitimacy.legal_identifiers_present ? "Present" : "Not Detected"}`,
  ].join("\n");
}

export function getRiskSignalsCopyText(summary: RiskSignalSummary): string {
  const lines = [`Risk Signals: ${summary.headline}`, summary.subline];
  summary.signals.forEach((signal) => {
    lines.push(`- [${signal.severity === "critical" ? "DANGER" : "CHECK"}] ${signal.label}`);
    lines.push(`    ${signal.detail}`);
  });
  return lines.join("\n");
}

export function getScoreExplanationCopyText(data: any): string {
  const reasons = getScoreReasons(data);
  const categories = getTrustCategories(data).filter((c) => c.hasData);
  const checks = getScoreBreakdownItems(data);
  return [
    reasons.length > 0 ? `What held this score back:\n${reasons.map((r) => `  - ${r.title}`).join("\n")}` : "",
    categories.length > 0
      ? `Category scores:\n${categories.map((c) => `  - ${c.label}: ${c.percent}% (${c.scoreLabel})`).join("\n")}`
      : "",
    checks.length > 0
      ? `Checks we ran:\n${checks.map((item) => `  - ${item.label}: ${item.status} (${item.value}%)\n    ${item.detail}`).join("\n")}`
      : "",
  ]
    .filter(Boolean)
    .join("\n\n");
}

export interface FullReportCopyOptions {
  domain: string;
  verdict: string;
  score10: number;
  percent: number | null;
  shareUrl?: string;
  firstCheckedAt?: string;
  lastUpdatedAt?: string;
}

const DIVIDER = "─".repeat(52);

/** One headed, divider-underlined block of a plain-text report. */
export function copyReportSection(heading: string, body: string): string {
  const trimmed = (body || "").trim();
  if (!trimmed) return "";
  return `${heading}\n${DIVIDER}\n${trimmed}`;
}

const copySection = copyReportSection;

/** Every section of the trust report as one plain-text document. */
export function getFullReportCopyText(data: any, options: FullReportCopyOptions): string {
  const { domain, verdict, score10, percent, shareUrl, firstCheckedAt, lastUpdatedAt } = options;
  const riskSummary = getRiskSignalSummary(data);
  const sslStatus = getSSLStatus(data);

  const header = [
    `RakshaAI Website Trust Report`,
    domain,
    "",
    `Verdict: ${verdict}`,
    `Trust Score: ${score10}/10${percent !== null ? ` (${percent}%)` : ""}`,
    `Status: ${data?.is_live ? "Live" : "Offline"}`,
    `Domain Age: ${getDomainAge(data)}`,
    `SSL: ${sslStatus.label}`,
    `Risk Signals: ${riskSummary.headline}`,
  ].join("\n");

  const footer = [
    firstCheckedAt ? `First checked: ${formatReportDate(firstCheckedAt)}` : "",
    lastUpdatedAt ? `Last updated: ${formatReportDate(lastUpdatedAt)}` : "",
    shareUrl ? `Full report: ${shareUrl}` : "",
    "Generated by RakshaAI  automated checks only, not a guarantee of safety.",
  ]
    .filter(Boolean)
    .join("\n");

  return [
    header,
    copySection("SAFETY SUMMARY", stripMarkdown(data?.summary)),
    copySection("RISK SIGNALS", getRiskSignalsCopyText(riskSummary)),
    copySection("WHY THIS TRUST SCORE", getScoreExplanationCopyText(data)),
    copySection("SAFETY RECOMMENDATIONS", getActionItemsCopyText(data?.action_items)),
    copySection("WEBSITE LEGITIMACY", getLegitimacyCopyText(data)),
    copySection("SSL CERTIFICATE", getSslCopyText(data, data?.section_summaries?.ssl_info_summary)),
    copySection("DOMAIN INFORMATION", getDomainCopyText(data, data?.section_summaries?.domain_info_summary)),
    footer,
  ]
    .filter(Boolean)
    .join("\n\n");
}
