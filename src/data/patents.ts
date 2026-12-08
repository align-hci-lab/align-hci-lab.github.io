export interface Patent {
  id: string;
  title: string;
  inventors: string[];
  year: number;
  status: 'Registered' | 'Filed';
  number?: string;
  jurisdiction?: string;
  url?: string;
  verified: boolean;
}

/**
 * Verified patents only.
 * Add entries here with `verified: true` to display them in the Patents section of /publications.
 */
export const PATENTS: Patent[] = [];

export function getVerifiedPatents(): Patent[] {
  return PATENTS.filter((patent) => patent.verified).sort((a, b) => b.year - a.year);
}
