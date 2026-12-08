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
    venue: 'CHI 2024',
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
    venue: 'CHI 2024',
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
    id: 'mindscope',
    title: 'MindScope',
    subtitle: 'Algorithmic stress prediction for self-reflection',
    venue: 'CHI 2022',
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
