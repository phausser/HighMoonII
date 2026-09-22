import {
  BACKGROUND_COLOR, SHAKE_DURATION_MS, SHAKE_INTENSITY,
  SHIP_MARGIN_RIGHT, ENEMY_MARGIN_LEFT, PROJECTILE_SPEED,
  LEVEL_INTRO_MS, LEVEL_INTRO_FADE_MS,
} from './constants.js';
import { state, canvas, context } from './state.js';
import { createStars, updateBlink, drawStars } from './stars.js';
import { drawAsteroids } from './asteroids.js';
import { updateZoom } from './physics.js';
import { updateParticles, drawParticles } from './particles.js';
import {
  initializeOrClampShip, updateShip, drawShip,
  updateProjectiles, drawProjectiles,
} from './ship.js';
import {
  initializeEnemyShip, updateEnemyShip, drawEnemyShip,
  updateEnemyProjectiles, drawEnemyProjectiles,
} from './enemy.js';

export function resizeCanvas(): void {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  state.stars = createStars(canvas.width, canvas.height);
  const horizontalDist = canvas.width - SHIP_MARGIN_RIGHT - ENEMY_MARGIN_LEFT;
  state.projectileMaxLifetimeMs =
    2 * horizontalDist * 1000 / PROJECTILE_SPEED;
  initializeOrClampShip(canvas.width, canvas.height);
  initializeEnemyShip(canvas.width, canvas.height);
}

function levelIntroAlpha(now: number): number {
  const elapsed = now - (state.levelIntroUntil - LEVEL_INTRO_MS);
  if (elapsed <= 0 || elapsed >= LEVEL_INTRO_MS) {
    return 0;
  }
  if (elapsed < LEVEL_INTRO_FADE_MS) {
    return elapsed / LEVEL_INTRO_FADE_MS;
  }
  const fadeOutAt = LEVEL_INTRO_MS - LEVEL_INTRO_FADE_MS;
  if (elapsed > fadeOutAt) {
    return (LEVEL_INTRO_MS - elapsed) / LEVEL_INTRO_FADE_MS;
  }
  return 1;
}

function drawLevelIntro(now: number): void {
  if (!state.gameActive || state.gameMode !== 'level') {
    return;
  }
  if (state.levelPhase !== 'intro') {
    return;
  }
  const alpha = levelIntroAlpha(now);
  if (alpha <= 0) {
    return;
  }
  const fontSize = canvas.width < 520 ? 36 : 48;
  context.save();
  context.font = `normal ${fontSize}px 'Varela Round', monospace`;
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.shadowColor = '#000022';
  context.shadowBlur = 12;
  context.fillStyle = `rgba(255, 255, 255, ${alpha})`;
  context.fillText(
    `LEVEL ${state.level}`,
    canvas.width / 2,
    canvas.height / 2,
  );
  context.restore();
}

function drawModeMenu(): void {
  const labels = ['ENDLOS', 'LEVEL'] as const;
  const modes = ['endless', 'level'] as const;
  const narrow = canvas.width < 520;
  const fontSize = narrow ? 24 : 32;
  const gap = narrow ? 40 : 72;
  const lineGap = fontSize + 28;
  const gameOver = state.ship.energy <= 0;
  const blinkOn = Math.floor(performance.now() / 300) % 2 !== 0;
  const rows = gameOver ? 3 : 2;
  let y = canvas.height / 2 - ((rows - 1) * lineGap) / 2;
  context.save();
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.font = `normal ${fontSize}px 'Varela Round', monospace`;
  context.shadowColor = '#000022';
  context.shadowBlur = 10;
  if (gameOver) {
    context.fillStyle = 'rgba(255, 255, 255, 0.95)';
    context.fillText('GAME OVER', canvas.width / 2, y);
    y += lineGap;
  }
  const widths = labels.map((label) => context.measureText(label).width);
  const total = widths[0] + gap + widths[1];
  let left = canvas.width / 2 - total / 2;
  for (let i = 0; i < labels.length; i++) {
    const selected = state.gameMode === modes[i];
    if (!(selected && !blinkOn)) {
      const alpha = selected ? 0.95 : 0.35;
      context.fillStyle = `rgba(255, 255, 255, ${alpha})`;
      context.fillText(labels[i], left + widths[i] / 2, y);
    }
    left += widths[i] + gap;
  }
  if (blinkOn) {
    context.fillStyle = 'rgba(255, 255, 255, 0.85)';
    context.fillText('PRESS RETURN', canvas.width / 2, y + lineGap);
  }
  context.restore();
}

export function render(now: number): void {
  const deltaSeconds = state.lastFrameTime === 0 ? 0 : (now - state.lastFrameTime) / 1000;
  state.lastFrameTime = now;

  context.fillStyle = BACKGROUND_COLOR;
  context.fillRect(0, 0, canvas.width, canvas.height);

  updateBlink(now);
  updateShip(deltaSeconds, now);
  updateEnemyShip(deltaSeconds, now);
  updateProjectiles(deltaSeconds, now);
  updateEnemyProjectiles(deltaSeconds, now);
  updateParticles(deltaSeconds, now);
  updateZoom(deltaSeconds);

  if (state.gameActive && state.ship.energy <= 0) {
    state.gameActive = false;
    state.projectiles = [];
    state.enemyProjectiles = [];
  }

  context.save();
  if (now < state.shakeUntil) {
    const progress = (state.shakeUntil - now) / SHAKE_DURATION_MS;
    const intensity = SHAKE_INTENSITY * progress;
    context.translate(
      (Math.random() * 2 - 1) * intensity,
      (Math.random() * 2 - 1) * intensity,
    );
  }

  drawStars(now);
  drawAsteroids();
  drawParticles(now);
  drawProjectiles(now);
  drawEnemyProjectiles(now);
  drawEnemyShip();
  drawShip();
  context.restore();

  // Score-Overlay oben mittig
  context.save();
  context.font = `normal 16px 'Varela Round', monospace`;
  context.textAlign = 'center';
  context.textBaseline = 'top';
  context.fillStyle = 'rgba(255, 255, 255, 0.85)';
  context.fillText(`SCORE ${('00000' + state.score).slice(-5)}`, canvas.width / 2, 16);
  context.restore();

  drawLevelIntro(now);
  if (!state.gameActive) {
    drawModeMenu();
  }

  requestAnimationFrame(render);
}

