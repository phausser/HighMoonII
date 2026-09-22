export const STAR_COUNT = 100;
export const BACKGROUND_COLOR = '#000022';
export const STAR_COLOR = '255, 255, 255';
export const STAR_ALPHA_LEVELS = [0.52, 0.68, 0.82, 0.95];

export const ASTEROID_COUNT = 5;
export const MIN_ASTEROID_RADIUS = 25;
export const MAX_ASTEROID_RADIUS = 70;
export const MIN_ASTEROID_GAP = 55;
export const MAX_ATTEMPTS_PER_ASTEROID = 240;
export const ASTEROID_DENSITY = 0.0024;
export const ASTEROID_GRAY_MIN = 40;
export const ASTEROID_GRAY_MAX = 100;
export const SHIP_MARGIN_RIGHT = 120;
export const SHIP_MAX_ASTEROID_DISTANCE_PX = 250;
export const SHIP_MAX_ENERGY = 100;
export const SHIP_COLOR = '#2244ff';
export const SHIP_COLOR_RGB = '34, 68, 255';
export const ENERGY_BAR_WIDTH = 15;
export const ENERGY_BAR_HEIGHT = 2;
export const ENERGY_BAR_OFFSET_Y = 25;

export const PROJECTILE_RADIUS = 4;
export const PROJECTILE_TRAIL_LENGTH = 26;
export const PROJECTILE_SPEED = 420;
export const PROJECTILE_MAX_LIFETIME_MS = 5000;
export const PROJECTILE_GRAVITY_CONSTANT = 5000;
export const PROJECTILE_GRAVITY_MIN_DISTANCE = 18;
export const PROJECTILE_MAX_GRAVITY_ACCELERATION = 4200;
export const PROJECTILE_COLLISION_MARGIN = 0;
export const PROJECTILE_MARGIN_FROM_EDGE = 20;
export const PROJECTILE_SHIP_COLLISION_GRACE_MS = 200;

export const ZOOM_IN_SPEED = 1.2;
export const ZOOM_OUT_SPEED = 1.2;
export const MIN_ZOOM = 0.8;

export const ENEMY_MARGIN_LEFT = 120;
export const ENEMY_MAX_ASTEROID_DISTANCE_PX = 250;
export const ENEMY_MAX_ENERGY = 100;
export const ENEMY_COLORS = [
  { fill: '#ff4444', rgb: '255, 68, 68' },
  { fill: '#44ff44', rgb: '68, 255, 68' },
  { fill: '#cc44ff', rgb: '204, 68, 255' },
  { fill: '#ffe044', rgb: '255, 224, 68' },
  { fill: '#ff8c44', rgb: '255, 140, 68' },
];
export const ENEMY_SPEED_Y = 180;
export const ENEMY_ENTRY_SPEED = 300;
export const ENEMY_FIRE_INTERVAL_MS = 2000;
export const ENEMY_AIM_SPREAD_RAD = 0.12;
export const ENEMY_STAY_MIN_MS = 10000;
export const ENEMY_STAY_MAX_MS = 15000;
export const ENEMY_MOVE_MIN_PX = 50;
export const ENEMY_MOVE_MAX_PX = 150;
export const ENEMY_PROJECTILE_HOMING_ACCELERATION = 160;
export const ENEMY_RESPAWN_DELAY_MS = 2000;
export const ENEMY_MAX_COUNT = 8;
export const ENEMY_SPAWN_INTERVAL_MS = 10000;
export const ENEMY_MIN_SEPARATION = 90;
export const ENEMY_SEPARATION_FORCE = 300;
export const ENEMY_STILL_THRESHOLD_PX = 4;
export const ENEMY_STILL_THRESHOLD_MS = 2000;
export const ENEMY_STILL_AIM_SPREAD_RAD = 0.03;
export const ENEMY_STILL_SIM_STEP = 1 / 60;
export const ENEMY_STILL_SIM_ANGLE_OFFSETS = [0, 0.05, -0.05, 0.1, -0.1, 0.15, -0.15, 0.2, -0.2];
export const ENEMY_STILL_SIM_Y_OFFSETS = [0, -80, 80, -160, 160, -240, 240, -320, 320];

export const LEVEL_INTRO_MS = 3000;
export const LEVEL_INTRO_FADE_MS = 500;

export const PARTICLE_COUNT = 50;
export const PARTICLE_MIN_RANGE = 25;
export const PARTICLE_MAX_RANGE = 100;
export const PARTICLE_LIFETIME_MS = 700;
export const SHAKE_DURATION_MS = 350;
export const SHAKE_INTENSITY = 20;

