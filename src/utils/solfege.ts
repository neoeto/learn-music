import type { ScaleDegree } from '../types/jianpu';

const SOLFEGE_MAP: Record<ScaleDegree, string> = {
  1: 'do',
  2: 're',
  3: 'mi',
  4: 'fa',
  5: 'sol',
  6: 'la',
  7: 'si',
};

export function getSolfege(degree: ScaleDegree): string {
  return SOLFEGE_MAP[degree];
}
