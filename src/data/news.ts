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
    id: 'lab-launch-skku',
    dateLabel: 'Dec 9, 2026',
    body: 'Taewan Kim will join Sungkyunkwan University as an incoming professor in March 2027, launching ALIGN Lab.',
    href: '/join',
    linkLabel: 'Join us',
    verified: true,
  },
];

export function getVerifiedNews(): NewsItem[] {
  return NEWS.filter((item) => item.verified);
}
