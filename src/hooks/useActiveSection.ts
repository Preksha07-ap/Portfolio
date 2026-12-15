export type SectionId =
  | 'home'
  | 'about'
  | 'projects'
  | 'skills'
  | 'sketchbook'
  | 'contact'
  | 'closing';

export interface CinematicMomentMeta {
  id: SectionId;
  label: string;
  /** Normalized timeline target (0..1) where this moment is centered */
  progressTarget: number;
}

export const NAV_SECTIONS: CinematicMomentMeta[] = [
  { id: 'home', label: 'Opening', progressTarget: 0 },
  { id: 'about', label: 'About', progressTarget: 0.21 },
  { id: 'projects', label: 'Projects', progressTarget: 0.44 },
  { id: 'skills', label: 'Skills', progressTarget: 0.64 },
  { id: 'sketchbook', label: 'Journey', progressTarget: 0.78 },
  { id: 'contact', label: 'Contact', progressTarget: 0.89 },
  { id: 'closing', label: 'Closing', progressTarget: 0.99 },
];

export function getMomentFromProgress(progress: number): SectionId {
  if (progress < 0.13) return 'home';
  if (progress < 0.31) return 'about';
  if (progress < 0.56) return 'projects';
  if (progress < 0.72) return 'skills';
  if (progress < 0.84) return 'sketchbook';
  if (progress < 0.94) return 'contact';
  return 'closing';
}
