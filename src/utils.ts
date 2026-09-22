import { ENEMY_COLORS } from './constants.js';
import type { EnemyColor } from './types.js';

export function pickEnemyColor(): EnemyColor {
  const index = Math.floor(Math.random() * ENEMY_COLORS.length);
  return ENEMY_COLORS[index];
}

export function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}
export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
