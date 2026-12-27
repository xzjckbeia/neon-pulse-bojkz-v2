export enum EnemyType {
  DRIFT_SHARD = 'E01',
  SEEKER_SHARD = 'E02',
  SNIPER_PRISM = 'E03',
  BURST_CLUSTER = 'E04',
  SPLITTER_CORE = 'E05',
  ROTARY_LASER = 'E06',
  SLIDING_BARRIER = 'E07',
}

export interface Enemy {
  type: EnemyType;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  update(dt: number, player: { x: number; y: number }): void;
  draw(ctx: CanvasRenderingContext2D): void;
}
