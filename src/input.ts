import {
  SHIP_MAX_ENERGY, ENEMY_MAX_ENERGY, ENEMY_SPEED_Y,
  ENEMY_SPAWN_INTERVAL_MS, ENEMY_MARGIN_LEFT, LEVEL_INTRO_MS,
} from './constants.js';
import { state, canvas } from './state.js';
import type { EnemyShipState } from './types.js';
import { spawnProjectile } from './ship.js';
import { initializeEnemyShip } from './enemy.js';
import { startMusic } from './audio.js';
import { pickEnemyColor } from './utils.js';

function setInputByKey(key: string, isPressed: boolean): void {
  switch (key) {
    case "ArrowLeft": state.input.left = isPressed; break;
    case "ArrowRight": state.input.right = isPressed; break;
    case "ArrowUp": state.input.up = isPressed; break;
    case "ArrowDown": state.input.down = isPressed; break;
    default: break;
  }
}

function beginNewGame(now: number): void {
  state.gameActive = true;
  state.ship.energy = SHIP_MAX_ENERGY;
  state.score = 0;
  state.enemyShotCount = 0;
  state.projectiles = [];
  state.enemyProjectiles = [];
  if (state.gameMode === 'level') {
    state.level = 1;
    state.levelPhase = 'intro';
    state.levelIntroUntil = now + LEVEL_INTRO_MS;
    state.enemyShips = [];
    state.nextEnemySpawnAt = now + LEVEL_INTRO_MS;
  } else {
    state.levelPhase = 'combat';
    state.levelIntroUntil = 0;
    const enemyColor = pickEnemyColor();
    state.enemyShips = [
      {
        x: ENEMY_MARGIN_LEFT,
        y: canvas.height / 2,
        angle: 0,
        length: 33,
        width: 20,
        speedY: ENEMY_SPEED_Y,
        energy: ENEMY_MAX_ENERGY,
        lastFiredAt: -Infinity,
        active: true,
        targetY: canvas.height / 2,
        nextMoveAt: -1,
        entering: false,
        respawnAt: -1,
        color: enemyColor.fill,
        colorRGB: enemyColor.rgb,
      } as EnemyShipState,
    ];
    initializeEnemyShip(canvas.width, canvas.height);
    state.nextEnemySpawnAt = now + ENEMY_SPAWN_INTERVAL_MS;
  }
  startMusic();
}

export function setupInput(): void {
  window.addEventListener("keydown", (event) => {
    if (event.key.startsWith("Arrow") || event.code === "Space" || event.code === "Enter") {
      event.preventDefault();
    }

    if (!state.gameActive && !event.repeat) {
      if (event.code === "ArrowLeft" || event.code === "ArrowUp") {
        state.gameMode = 'endless';
      } else if (event.code === "ArrowRight" || event.code === "ArrowDown") {
        state.gameMode = 'level';
      }
    }

    if (event.code === "Enter" && !event.repeat && !state.gameActive) {
      beginNewGame(performance.now());
    }

    if (event.code === "Space" && !event.repeat && state.gameActive) {
      spawnProjectile(performance.now());
    }

    setInputByKey(event.key, true);
  });

  window.addEventListener("keyup", (event) => {
    if (event.key.startsWith("Arrow") || event.code === "Space") {
      event.preventDefault();
    }
    setInputByKey(event.key, false);
  });
}

