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
    id: 'dis-2027-ac',
    dateLabel: 'Dec 14, 2026',
    body: 'Taewan will serve as an Associate Chair (AC) for DIS 2027, Artifacts & Systems subcommittee.',
    href: 'https://dis.acm.org/2027/',
    linkLabel: 'DIS 2027',
    verified: true,
  },
  {
    id: 'lab-launch-skku',
    dateLabel: 'Dec 9, 2026',
    body: 'Taewan will join Sungkyunkwan University as an incoming Assistant Professor in March 2027, launching ALIGN Lab.',
    href: '/join',
    linkLabel: 'Join us',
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
