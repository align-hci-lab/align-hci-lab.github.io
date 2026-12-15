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
    id: 'dis-2027-ac',
    dateLabel: 'Dec 14, 2026',
    body: 'Taewan will serve as an Associate Chair (AC) for DIS 2027, Artifacts & Systems subcommittee.',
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

export function getVerifiedNews(): NewsItem[] {
  return NEWS.filter((item) => item.verified);
}
