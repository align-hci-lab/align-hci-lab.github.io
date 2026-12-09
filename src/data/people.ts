export type PersonLinkKind = 'website' | 'scholar' | 'linkedin' | 'email';

export interface PersonLink {
  kind: PersonLinkKind;
  label: string;
  href: string;
}

export interface Person {
  id: string;
  name: string;
  koreanName?: string;
  role: string;
  affiliation: string;
  bio: string;
  interests: string[];
  photo?: string;
  links?: PersonLink[];
  verified: boolean;
}

export const PEOPLE: Person[] = [
  {
    id: 'taewan-kim',
    name: 'Taewan Kim',
    koreanName: '김태완',
    role: 'Principal Investigator',
    affiliation: 'Sungkyunkwan University',
    bio: 'HCI researcher and designer working at the intersection of human-AI interaction and service design. Previously at TwelveLabs, Samsung Electronics, and NAVER AI Lab; Ph.D. from KAIST.',
    interests: [
      'Human-AI Interaction',
      'Self-reflection & Well-being',
      'Interactive Systems',
    ],
    photo: '/images/people/taewan-kim.jpg',
    links: [
      { kind: 'website', label: 'Website', href: 'https://taewankim.io' },
      {
        kind: 'scholar',
        label: 'Google Scholar',
        href: 'https://scholar.google.com/citations?user=1OB4lOYAAAAJ&hl=ko',
      },
      {
        kind: 'linkedin',
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/twkim24/',
      },
      { kind: 'email', label: 'Email', href: 'mailto:twkim24@gmail.com' },
    ],
    verified: true,
  },
];

export function getVerifiedPeople(): Person[] {
  return PEOPLE.filter((person) => person.verified);
}
