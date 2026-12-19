export type RiskTag = 'price-hike' | 'zombie' | 'duplicate' | 'essential';

export interface MerchantInfo {
  name: string;
  category: string;
  initials: string;
  color: string;
  supportName: string;
  supportEmail: string;
  aliases: string[];
}

export interface Subscription extends MerchantInfo {
  id: string;
  amount: number;
  currency: string;
  billingFrequency: 'Monthly' | 'Annual';
  rawLine: string;
  lastCharged: string;
  riskTag: RiskTag;
  hikeFrom?: number;
  hikePercent?: number;
  daysSinceUse?: number;
  duplicatesWith?: string;
  refundEligible: number;
  flagToCancel: boolean;
}

export interface MerchantConfig {
  info: MerchantInfo;
  amount: number;
  billingFrequency: 'Monthly' | 'Annual';
  riskTag: RiskTag;
  hikeFrom?: number;
  hikePercent?: number;
  daysSinceUse?: number;
  duplicatesWith?: string;
  lastCharged: string;
  refundEligible?: number;
}

const merchant = (
  name: string,
  category: string,
  initials: string,
  color: string,
  supportName: string,
  supportEmail: string,
  aliases: string[],
): Omit<MerchantInfo, never> => ({ name, category, initials, color, supportName, supportEmail, aliases });

const MERCHANTS: Record<string, MerchantConfig> = {
  adobe: {
    info: merchant('Adobe Creative Cloud', 'Creative Software', 'Ad', 'bg-flame-100 text-flame-700 ring-flame-200', 'Adobe Billing Support', 'billing@adobe.com', ['ADOBE', 'ADOBE CREATIVE', 'CREATIVE CLOUD']),
    amount: 14.99,
    billingFrequency: 'Monthly',
    riskTag: 'zombie',
    daysSinceUse: 62,
    lastCharged: 'Nov 28',
  },
  spotify: {
    info: merchant('Spotify Premium', 'Music Streaming', 'Sp', 'bg-mint-100 text-mint-700 ring-mint-200', 'Spotify Customer Care', 'support@spotify.com', ['SPOTIFY']),
    amount: 9.99,
    billingFrequency: 'Monthly',
    riskTag: 'essential',
    lastCharged: 'Dec 2',
  },
  coursehero: {
    info: merchant('CourseHero', 'Study Help', 'Ch', 'bg-cobalt-100 text-cobalt-700 ring-cobalt-200', 'CourseHero Billing Team', 'billing@coursehero.com', ['COURSEHERO']),
    amount: 29.99,
    billingFrequency: 'Monthly',
    riskTag: 'price-hike',
    hikeFrom: 19.99,
    hikePercent: 50,
    lastCharged: 'Nov 30',
    refundEligible: 10.0,
  },
  icloud: {
    info: merchant('iCloud+ 200GB', 'Cloud Storage', 'iC', 'bg-ink-100 text-ink-700 ring-ink-200', 'Apple Billing Support', 'billing@apple.com', ['ICLOUD+', 'ICLOUD']),
    amount: 2.99,
    billingFrequency: 'Monthly',
    riskTag: 'duplicate',
    duplicatesWith: 'Google One 200GB',
    lastCharged: 'Dec 1',
    refundEligible: 2.99,
  },
  googleone: {
    info: merchant('Google One 200GB', 'Cloud Storage', 'G1', 'bg-cobalt-100 text-cobalt-700 ring-cobalt-200', 'Google One Support', 'support@googleone.com', ['GOOGLE ONE', 'GOOGLE STORAGE']),
    amount: 2.99,
    billingFrequency: 'Monthly',
    riskTag: 'duplicate',
    duplicatesWith: 'iCloud+ 200GB',
    lastCharged: 'Dec 5',
  },
  gym: {
    info: merchant('FlexFit Gym Pass', 'Fitness', 'Fx', 'bg-amber-100 text-amber-800 ring-amber-200', 'FlexFit Membership Desk', 'members@flexfitgym.com', ['GYM PASS', 'FLEXFIT', 'GYM']),
    amount: 15.99,
    billingFrequency: 'Monthly',
    riskTag: 'zombie',
    daysSinceUse: 61,
    lastCharged: 'Nov 27',
    refundEligible: 15.99,
  },
  notion: {
    info: merchant('Notion Plus', 'Productivity', 'No', 'bg-ink-100 text-ink-700 ring-ink-200', 'Notion Billing Team', 'team@makenotion.com', ['NOTION']),
    amount: 8.0,
    billingFrequency: 'Monthly',
    riskTag: 'essential',
    lastCharged: 'Dec 3',
  },
  figma: {
    info: merchant('Figma Professional', 'Design Tools', 'Fi', 'bg-flame-100 text-flame-700 ring-flame-200', 'Figma Billing Support', 'billing@figma.com', ['FIGMA']),
    amount: 144.0,
    billingFrequency: 'Annual',
    riskTag: 'price-hike',
    hikeFrom: 108.0,
    hikePercent: 33,
    lastCharged: 'Nov 15',
    refundEligible: 36.0,
  },
  calnewport: {
    info: merchant('Deep Work Academy', 'Courses', 'Dw', 'bg-mint-100 text-mint-700 ring-mint-200', 'Deep Work Academy Billing', 'billing@deepworkacademy.com', ['DEEP WORK', 'DEEPWORK']),
    amount: 49.0,
    billingFrequency: 'Annual',
    riskTag: 'zombie',
    daysSinceUse: 88,
    lastCharged: 'Oct 9',
    refundEligible: 49.0,
  },
  linkedin: {
    info: merchant('LinkedIn Premium', 'Career', 'Li', 'bg-cobalt-100 text-cobalt-700 ring-cobalt-200', 'LinkedIn Billing Care', 'billing@linkedin.com', ['LINKEDIN']),
    amount: 39.99,
    billingFrequency: 'Monthly',
    riskTag: 'zombie',
    daysSinceUse: 74,
    lastCharged: 'Nov 22',
    refundEligible: 39.99,
  },
  zoom: {
    info: merchant('Zoom Pro', 'Video Conferencing', 'Zo', 'bg-cobalt-100 text-cobalt-700 ring-cobalt-200', 'Zoom Billing Support', 'billing@zoom.us', ['ZOOM']),
    amount: 15.99,
    billingFrequency: 'Monthly',
    riskTag: 'essential',
    lastCharged: 'Dec 4',
  },
  dropbox: {
    info: merchant('Dropbox Plus 2TB', 'Cloud Storage', 'Db', 'bg-violet-100 text-violet-700 ring-violet-200', 'Dropbox Billing Support', 'billing@dropbox.com', ['DROPBOX']),
    amount: 11.99,
    billingFrequency: 'Monthly',
    riskTag: 'duplicate',
    duplicatesWith: 'iCloud+ 200GB',
    lastCharged: 'Nov 26',
  },
};

export const MERCHANT_KEYS = Object.keys(MERCHANTS);

export interface ParsedCharge {
  merchantKey: string;
  amount: number;
  rawLine: string;
}

const MONEY = /[-–—]?\s*\$?\s*(\d{1,4}(?:[.,]\d{2})?)\s*(usd|eur|gbp|\$)?/i;

function matchMerchant(line: string): { key: string; config: MerchantConfig } | null {
  const upper = line.toUpperCase();
  for (const [key, config] of Object.entries(MERCHANTS)) {
    if (config.info.aliases.some((a) => upper.includes(a.toUpperCase()))) {
      return { key, config };
    }
  }
  return null;
}

export function parseText(text: string): ParsedCharge[] {
  const charges: ParsedCharge[] = [];
  const seen = new Set<string>();
  for (const line of text.split('\n')) {
    if (!line.trim()) continue;
    const m = matchMerchant(line);
    if (!m) continue;
    const amt = MONEY.exec(line.replace(/,/g, '.'));
    const amount = amt ? parseFloat(amt[1]) : m.config.amount;
    const outKey = m.config.info.name;
    if (seen.has(outKey)) continue;
    seen.add(outKey);
    charges.push({ merchantKey: m.key, amount: amount || m.config.amount, rawLine: line.trim() });
  }
  return charges;
}

export function buildSubscriptions(charges: ParsedCharge[]): Subscription[] {
  return charges.map((c) => {
    const cfg = MERCHANTS[c.merchantKey];
    return {
      ...cfg.info,
      id: cfg.info.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      amount: c.amount,
      currency: 'USD',
      billingFrequency: cfg.billingFrequency,
      rawLine: c.rawLine,
      lastCharged: cfg.lastCharged,
      riskTag: cfg.riskTag,
      hikeFrom: cfg.hikeFrom,
      hikePercent: cfg.hikePercent,
      daysSinceUse: cfg.daysSinceUse,
      duplicatesWith: cfg.duplicatesWith,
      refundEligible: cfg.refundEligible ?? 0,
      flagToCancel: false,
    };
  });
}

export const SAMPLE_STUDENT = `BANK OF CAMPUS ALERTS — Card *4821
Card *4821: -14.99 USD ADOBE CREATIVE CLOUD renewaI 11/28
Card *4821: -9.99 USD SPOTIFY USA subscription 12/02
Card *4821: -29.99 USD COURSEHERO RENEWAL (was $19.99) 11/30
Card *4821: -2.99 USD ICLOUD+ APPLE.COM/BILL 12/01
Card *4821: -2.99 USD GOOGLE ONE storage 12/05
Card *4821: -15.99 USD GYM PASS monthly membership 11/27`;

export const SAMPLE_FREELANCER = `FIRST NATIONAL BANK — Statement excerpt, Nov–Dec
12/04 POS -15.99 ZOOM.US PRO PLAN monthly
11/26 ACH -11.99 DROPBOX PLUS 2TB auto-renew
11/22 Card *7734: -39.99 USD LINKEDIN PREMIUM CAREER
11/15 Card *7734: -144.00 USD FIGMA PROFESSIONAL ANNUAL (was $108.00)
12/03 Card *7734: -8.00 USD NOTION LABS PLUS PLAN
10/09 Card *7734: -49.00 USD DEEPWORK ACADEMY annual access (last login 88 days ago)`;

export const TAG_META: Record<RiskTag, { label: string; classes: string }> = {
  'price-hike': { label: 'Price Hike', classes: 'bg-flame-50 text-flame-700 ring-flame-200' },
  zombie: { label: 'Zombie / Unused', classes: 'bg-amber-50 text-amber-700 ring-amber-200' },
  duplicate: { label: 'Duplicate Service', classes: 'bg-violet-50 text-violet-700 ring-violet-200' },
  essential: { label: 'Essential / Active', classes: 'bg-mint-50 text-mint-700 ring-mint-200' },
};

export function tagDetail(sub: Subscription): string {
  switch (sub.riskTag) {
    case 'price-hike':
      return `Silent increase: $${sub.hikeFrom?.toFixed(2)} → $${sub.amount.toFixed(2)} (+${sub.hikePercent}%)`;
    case 'zombie':
      return `No detected usage in ${sub.daysSinceUse} days — still billing`;
    case 'duplicate':
      return `Overlaps with ${sub.duplicatesWith}`;
    case 'essential':
      return 'Regular usage detected — healthy renewal';
  }
}

export const annualCost = (s: Subscription) =>
  s.billingFrequency === 'Monthly' ? s.amount * 12 : s.amount;

export const monthlyCost = (s: Subscription) =>
  s.billingFrequency === 'Monthly' ? s.amount : s.amount / 12;

export interface Summary {
  annualLeak: number;
  instantRefund: number;
  activeCount: number;
  totalFound: number;
  insights: string[];
}

export function summarize(subs: Subscription[]): Summary {
  const leakSubs = subs.filter((s) => s.riskTag !== 'essential');
  const annualLeak = leakSubs.reduce((sum, s) => sum + annualCost(s), 0);
  const instantRefund = leakSubs.reduce((sum, s) => sum + s.refundEligible, 0);

  const hikes = subs.filter((s) => s.riskTag === 'price-hike');
  const zombies = subs.filter((s) => s.riskTag === 'zombie');
  const dups = subs.filter((s) => s.riskTag === 'duplicate');

  const insights: string[] = [];
  for (const h of hikes) {
    insights.push(
      `AI Alert: ${h.name} quietly increased your rate by +${h.hikePercent}% ($${h.hikeFrom?.toFixed(2)} → $${h.amount.toFixed(2)}) without a clear opt-in email.`,
    );
  }
  if (zombies.length > 0) {
    insights.push(
      `AI Alert: ${zombies.map((z) => z.name).join(', ')} look like ${zombies.length === 1 ? 'a zombie subscription' : `${zombies.length} zombie subscriptions`} — no usage detected in ${Math.max(...zombies.map((z) => z.daysSinceUse ?? 0))}+ days while auto-renew continues.`,
    );
  }
  if (dups.length > 1) {
    insights.push(
      `AI Alert: You are paying for ${dups.length} overlapping cloud storage plans (${dups.map((d) => d.name).join(' and ')}) — consolidating could save $${annualCost(dups[0]).toFixed(2)}/yr.`,
    );
  }

  return {
    annualLeak,
    instantRefund,
    activeCount: subs.filter((s) => s.riskTag === 'essential').length,
    totalFound: subs.length,
    insights,
  };
}

export type Goal = 'refund' | 'dispute';

export function refundScript(sub: Subscription, goal: Goal): string {
  const support = `${sub.supportEmail}`;
  const subject =
    goal === 'refund'
      ? `Refund Request — Unintended Renewal Charge of $${sub.amount.toFixed(2)} (${sub.name})`
      : `Billing Dispute — Unnotified Price Increase on ${sub.name} Subscription`;

  if (goal === 'refund') {
    return [
      `To: ${support}`,
      `Subject: ${subject}`,
      '',
      `Dear ${sub.supportName},`,
      '',
      `I am writing regarding a recurring charge of $${sub.amount.toFixed(2)} USD (${sub.billingFrequency.toLowerCase()} plan) that posted on ${sub.lastCharged} to my payment method. This renewal was not something I intended to continue, and I am requesting a full refund of the most recent charge and cancellation of the subscription.`,
      '',
      `Details for your records:`,
      `- Merchant: ${sub.name}`,
      `- Plan: ${sub.billingFrequency} subscription, $${sub.amount.toFixed(2)} per ${sub.billingFrequency === 'Monthly' ? 'month' : 'year'}`,
      `- Last charge: ${sub.lastCharged}`,
      `- Usage record: my account shows no meaningful use of the service in the current billing period`,
      '',
      `I did not receive a clear, affirmative reminder ahead of this renewal. Under applicable consumer protection standards (including credit-card chargeback rules for services not rendered as expected), I believe this charge is eligible for reversal. I would much rather resolve this directly with you than escalate it with my bank.`,
      '',
      `Please process the refund of $${sub.refundEligible > 0 ? sub.refundEligible.toFixed(2) : sub.amount.toFixed(2)} to my original payment method and confirm the cancellation in writing.`,
      '',
      'Thank you for your prompt attention.',
      '',
      'Kind regards,',
      '[Your Name]',
      '[Account email / last 4 digits of card]',
    ].join('\n');
  }

  return [
    `To: ${support}`,
    `Subject: ${subject}`,
    '',
    `Dear ${sub.supportName},`,
    '',
    `I noticed that my ${sub.name} plan renewed at $${sub.amount.toFixed(2)} on ${sub.lastCharged}, up from $${sub.hikeFrom?.toFixed(2)} — an increase of ${sub.hikePercent}% that I was not clearly notified about in advance.`,
    '',
    `I have been a consistent subscriber, and a price change of this size requires explicit advance notice and an opportunity to opt out. Because that notice was not provided (or was buried in promotional mail), I am exercising my right to:`,
    '',
    `1. Keep the service at the original rate of $${sub.hikeFrom?.toFixed(2)}, or`,
    `2. Receive a refund of the $${(sub.amount - (sub.hikeFrom ?? 0)).toFixed(2)} difference for this billing period, or`,
    `3. Cancel immediately with a pro-rated refund of the unused term.`,
    '',
    `Please confirm which option you will honor within 5 business days. If I do not hear back, I will dispute the charge difference with my card issuer, citing an unnotified material change to the terms of service.`,
    '',
    'I appreciate a quick resolution.',
    '',
    'Kind regards,',
    '[Your Name]',
    '[Account email / last 4 digits of card]',
  ].join('\n');
}

export function refundAmount(sub: Subscription, goal: Goal): number {
  if (goal === 'dispute' && sub.hikeFrom) return sub.amount - sub.hikeFrom;
  return sub.refundEligible > 0 ? sub.refundEligible : sub.amount;
}
