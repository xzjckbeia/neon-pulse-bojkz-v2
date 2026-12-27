import { Enemy, EnemyType } from '../entities';

export class EnemyManager {
  private enemies: Enemy[] = [];
  spawn(type: EnemyType, x: number, y: number) {
    let enemy: Enemy = { type, x, y, vx: 0, vy: 0, r: 10, update:()=>{}, draw:()=>{} };
    if (type === EnemyType.DRIFT_SHARD) { enemy.vx = 200; enemy.update = (dt) => { enemy.x += enemy.vx * dt; }; }
    // ... implement other types ...
    this.enemies.push(enemy);
  }
  update(dt: number, player: { x: number; y: number }) {
    this.enemies.forEach(e => e.update(dt, player));
  }
  draw(ctx: CanvasRenderingContext2D) {
    this.enemies.forEach(e => e.draw(ctx));
  }
}
