export interface NewsItem {
  id: string;
  dateLabel: string;
  body: string;
  href?: string;
  linkLabel?: string;
  verified: boolean;
}

export const NEWS: NewsItem[] = [
  {
    id: 'chi-2027-papers',
    dateLabel: 'Dec 18, 2026',
    body: 'Two papers accepted to CHI 2027: one on how youth create AI characters, and one on memory for AI agents in design co-creation.',
    href: 'https://chi2027.acm.org/',
    linkLabel: 'CHI 2027',
    verified: true,
  },
  {
    id: 'seminar-ai-with-me',
    dateLabel: 'Dec 17, 2026',
    body: 'Taewan gave an invited talk, AI와 함께 알아가는 나, at the KSJCS × Jeju National University year-end seminar.',
    href: '/notes/ai-with-me-self-reflection/',
    linkLabel: 'AI와 함께 알아가는 나',
    verified: true,
  },
  {
    id: 'dis-2027-ac',
    dateLabel: 'Dec 14, 2026',
    body: 'Taewan will serve as an Associate Chair (AC) for DIS 2027, Artifacts & Systems subcommittee.',
    href: 'https://dis.acm.org/2027/',
    linkLabel: 'DIS 2027',
    verified: true,
  },
  {
    id: 'lab-launch-skku',
    dateLabel: 'Sep 1, 2026',
    body: 'Taewan will start as an Assistant Professor at Sungkyunkwan University in March 2027, launching ALIGN Lab. The lab and this website are under construction until then.',
    href: '/join/',
    linkLabel: 'ALIGN Lab',
    verified: true,
  },
];

export interface NewsBodyParts {
  before: string;
  linkText: string | null;
  after: string;
}

/** Splits a news body so the words in `linkLabel` can carry `href`, when the body contains them. */
export function getNewsBodyParts(item: NewsItem): NewsBodyParts {
  const index = item.href && item.linkLabel ? item.body.indexOf(item.linkLabel) : -1;
  if (index < 0 || !item.linkLabel) {
    return { before: item.body, linkText: null, after: '' };
  }
  return {
    before: item.body.slice(0, index),
    linkText: item.linkLabel,
    after: item.body.slice(index + item.linkLabel.length),
  };
}

export function isExternalHref(href: string): boolean {
  return /^https?:\/\//.test(href);
}

export function getVerifiedNews(): NewsItem[] {
  return NEWS.filter((item) => item.verified);
}
