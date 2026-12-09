export interface SelectedWorkItem {
  id: string;
  title: string;
  subtitle: string;
  venue: string;
  description: string;
  image: string;
  imageAlt: string;
  imageTransform?: string;
  video?: string;
  href: string;
  verified: boolean;
}

export const SELECTED_WORK: SelectedWorkItem[] = [
  {
    id: 'diarymate',
    title: 'DiaryMate',
    subtitle: 'Writing a diary together with an LLM',
    venue: 'ACM CHI 2024',
    description:
      'A technology probe investigating how AI sentence suggestions shape perspective-taking and emotional agency.',
    image: '/images/work/diarymate-demo.webp',
    imageAlt: 'DiaryMate journaling interface',
    imageTransform: 'translateY(6%) scale(1.18)',
    video: '/videos/diarymate-intro.mp4',
    href: 'https://dl.acm.org/doi/full/10.1145/3613904.3642693',
    verified: true,
  },
  {
    id: 'mindfuldiary',
    title: 'MindfulDiary',
    subtitle: 'LLM journaling for psychiatric patients',
    venue: 'ACM CHI 2024',
    description:
      'A mobile journaling app co-designed with clinicians to support patients in a four-week hospital field study.',
    image: '/images/work/mindfuldiary-demo.webp',
    imageAlt: 'MindfulDiary journaling app screens',
    imageTransform: 'translateY(8%) scale(1.24)',
    video: '/videos/mindfuldiary-intro.mp4',
    href: 'https://dl.acm.org/doi/full/10.1145/3613904.3642937',
    verified: true,
  },
  {
    id: 'gloomy',
    title: 'Gloomy',
    subtitle: 'A social bot that receives care',
    venue: 'ACM CHI 2020',
    description:
      'A vulnerable social bot that asks for comfort instead of offering it, helping students reframe negative experiences and reduce stigma in a three-week study.',
    image: '/images/work/gloomy-demo.png',
    imageAlt: 'Gloomy social bot profile and post interaction screens',
    video: '/videos/gloomy-intro.mp4',
    href: 'https://dl.acm.org/doi/abs/10.1145/3313831.3376743',
    verified: true,
  },
  {
    id: 'aqua',
    title: 'AQUA',
    subtitle: 'LLM-assisted Q&A articles for research promotion',
    venue: 'ACM DIS 2024',
    description:
      'An authoring tool that helps researchers co-create Q&A-style articles with LLMs to communicate papers beyond static links.',
    image: '/images/work/aqua-demo.png',
    imageAlt: 'AQUA Q&A article authoring interface',
    video: '/videos/aqua-intro.mp4',
    href: 'https://dl.acm.org/doi/10.1145/3643834.3660705',
    verified: true,
  },
  {
    id: 'mindscope',
    title: 'MindScope',
    subtitle: 'Algorithmic stress prediction for self-reflection',
    venue: 'ACM CHI 2022',
    description:
      'A personal informatics system that predicts stress and explains its predictions to prompt self-reflection in a 25-day field study.',
    image: '/images/work/mindscope-demo.png',
    imageAlt: 'MindScope stress calendar and explanation screens',
    video: '/videos/mindscope-intro.mp4',
    href: 'https://doi.org/10.1145/3491102.3517701',
    verified: true,
  },
];

export function getSelectedWork(): SelectedWorkItem[] {
  return SELECTED_WORK.filter((item) => item.verified);
}
