'use strict';
const cv = document.getElementById('game') as HTMLCanvasElement;
const ctx = cv.getContext('2d')!;
const $ = (id: string) => document.getElementById(id)!;
function resize() {
  cv.width = window.innerWidth;
  cv.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

// Game State
let state = 'menu';
let last = 0;
let time = 0;
let score = 0;
let player = { x: 0, y: 0, vx: 0, vy: 0, r: 15, shield: false };
let shards: any[] = [], stars: any[] = [], parts: any[] = [];

// Persistence
const save = () => localStorage.setItem('neonPulseSave', JSON.stringify({money: 100}));
const load = () => JSON.parse(localStorage.getItem('neonPulseSave') || '{"money":0}');

// Core Loop
function loop(ts: number) {
  const dt = Math.min(.033, (ts - last) / 1000 || 0);
  last = ts;
  if (state === 'play') {
    time += dt;
    // Basic movement and rendering
    ctx.fillStyle = '#070812';
    ctx.fillRect(0, 0, cv.width, cv.height);
    // Draw player
    ctx.beginPath();
    ctx.arc(player.x, player.y, player.r, 0, 6.28);
    ctx.fillStyle = '#22e6ff';
    ctx.fill();
  }
  requestAnimationFrame(loop);
}

// UI
(window as any).showPanel = (id: string) => {
  document.querySelectorAll('.panel').forEach(p => p.classList.add('hidden'));
  $(id).classList.remove('hidden');
};

(window as any).startGame = (mode: string, level?: number) => {
  state = 'play';
  player.x = cv.width/2;
  player.y = cv.height/2;
  document.querySelectorAll('.panel').forEach(p => p.classList.add('hidden'));
};

requestAnimationFrame(loop);
