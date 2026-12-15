import {nodes} from './rooms.js';

const limits = {left: 400, right: 1250, top: 360, bottom: 850};
const center = {x: 830, y: 550};
const origin = {x: 830, y: 820};
const speed = 220;
const rows = {up: 0, right: 1, down: 2, left: 3};
const directions = ['ArrowLeft', 'ArrowUp', 'ArrowDown', 'ArrowRight'];
const lights = [
  [818, 263, 94, 41], [1313, 400, 116, 47],
  [1272, 699, 132, 45], [369, 693, 88, 44], [336, 417, 89, 36]
];
const links = [
  [858, 474, 846, 421], [930, 538, 1026, 512],
  [942, 592, 1048, 665], [733, 610, 602, 705]
];

function image(url) {
  const result = new Image();
  result.src = url;
  return result;
}

const clamp = (value, low, high) => Math.max(low, Math.min(high, value));

export class City {
  constructor(canvas, onOpen) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', {alpha:false});
    this.onOpen = onOpen;
    this.motion = matchMedia('(prefers-reduced-motion: reduce)');
    this.keys = new Set();
    this.visits = new Map();
    this.position = {...origin};
    this.direction = 'up';
    this.frame = 0;
    this.blocked = -1;
    this.visible = false;

    canvas.addEventListener('click', (event) => {
      if (!this.visible || !this.ready || this.outroTime != null) return;
      const box = canvas.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width * canvas.width;
      const y = (event.clientY - box.top) / box.height * canvas.height;
      const node = nodes.findIndex((item) => Math.hypot(x - item.x, y - item.y) < 43);
      if (node >= 0) {
        this.onOpen(node, canvas);
        return;
      }
      this.target = {x: clamp(x, limits.left, limits.right), y: clamp(y, limits.top, limits.bottom)};
      this.request();
    });
    document.addEventListener('visibilitychange', () => this.setVisible(this.visible));
    this.motion.addEventListener('change', () => this.request());
  }

  load() {
    if (!this.loading) {
      this.background = image('assets/city/map.webp');
      this.sprites = image('assets/city/sprites.webp');
      this.loading = Promise.all([this.background.decode(), this.sprites.decode()])
        .then(() => {
          this.ready = true;
          this.request();
        })
        .catch((error) => {
          this.loading = null;
          throw error;
        });
    }
    return this.loading;
  }

  request() {
    if (this.raf || !this.ready || !this.visible || document.hidden) return;
    this.raf = requestAnimationFrame((time) => this.draw(time));
  }

  setVisible(visible) {
    this.visible = visible;
    this.last = null;
    if (!visible || document.hidden) {
      cancelAnimationFrame(this.raf);
      this.raf = null;
      this.stop();
    } else this.request();
  }

  setKey(key, pressed) {
    if (!directions.includes(key)) return;
    if (pressed && this.visible && this.outroTime == null) {
      this.keys.add(key);
      this.target = null;
      this.request();
    } else this.keys.delete(key);
  }

  stop() {
    this.keys.clear();
    this.target = null;
  }

  reset() {
    this.stop();
    this.position = {...origin};
    this.blocked = -1;
    this.direction = 'up';
    this.frame = 0;
    this.visits.clear();
    this.request();
  }

  visit(index) {
    if (!this.visits.has(index)) this.visits.set(index, null);
    this.blocked = index;
  }

  cancelPulse() {
    this.outroTime = null;
    this.request();
  }

  closePulse() {
    this.outroTime = performance.now();
    this.request();
  }

  resume() {
    this.blocked = this.nearby(48);
    this.outroTime = null;
    this.setVisible(true);
  }

  nearby(radius) {
    return nodes.findIndex((node) => Math.hypot(node.x - this.position.x, node.y - this.position.y) < radius);
  }

  update(dt) {
    const pos = this.position;
    let dx = Number(this.keys.has('ArrowRight')) - Number(this.keys.has('ArrowLeft'));
    let dy = Number(this.keys.has('ArrowDown')) - Number(this.keys.has('ArrowUp'));
    if (this.target) {
      dx = this.target.x - pos.x;
      dy = this.target.y - pos.y;
    }
    const length = Math.hypot(dx, dy);
    if (!length) {
      this.target = null;
      return false;
    }
    const step = this.target ? Math.min(length, speed * dt) : speed * dt;
    const x = clamp(pos.x + dx * step / length, limits.left, limits.right);
    const y = clamp(pos.y + dy * step / length, limits.top, limits.bottom);
    if (this.target && step >= length) this.target = null;
    const moved = Math.hypot(x - pos.x, y - pos.y);
    if (moved < .01) return false;
    this.direction = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
    this.frame += moved / 31;
    this.position = {x, y};
    return true;
  }

  lighting(time) {
    const ctx = this.ctx;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (const [index, [x, y, rx, ry]] of lights.entries()) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(rx, ry);
      const glow = ctx.createRadialGradient(0, 0, .08, 0, 0, 1);
      const active = this.visits.has(index);
      const amplitude = this.motion.matches ? 0 : .025 * Math.sin(time / 1350 + index);
      glow.addColorStop(0, `rgba(255, ${active ? 126 : 196}, 100, ${(active ? .19 : .09) + amplitude})`);
      glow.addColorStop(1, 'rgba(255,170,100,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(-1, -1, 2, 2);
      ctx.restore();
    }
    ctx.restore();
  }

  connections(time) {
    const ctx = this.ctx;
    for (const [index, opened] of this.visits) {
      const controls = links[index];
      if (!controls) continue;
      const node = nodes[index];
      ctx.beginPath();
      ctx.moveTo(center.x, center.y);
      ctx.bezierCurveTo(...controls, node.x, node.y);
      ctx.lineWidth = 7;
      ctx.strokeStyle = '#5610229c';
      ctx.stroke();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#ffd4c1e6';
      ctx.stroke();

      if (opened === null) this.visits.set(index, time);
      const outro = this.outroTime != null && time - this.outroTime < 750;
      const elapsed = outro ? time - this.outroTime : time - (opened ?? time);
      if (this.motion.matches || elapsed > 950) continue;
      ctx.save();
      ctx.setLineDash([72, 930]);
      const distance = Math.hypot(node.x - center.x, node.y - center.y) + 18;
      const travel = Math.min(1, elapsed / (outro ? 550 : 750));
      ctx.lineDashOffset = 72 - (outro ? 1 - travel : travel) * distance;
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#fff3dc';
      ctx.shadowColor = '#ff6050';
      ctx.shadowBlur = 14;
      ctx.stroke();
      ctx.restore();
    }
  }

  markers() {
    const ctx = this.ctx;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '600 21px system-ui';
    for (const [index, node] of nodes.entries()) {
      const active = this.visits.has(index);
      ctx.beginPath();
      ctx.arc(node.x, node.y, 22, 0, Math.PI * 2);
      ctx.fillStyle = active ? '#a51131' : '#19181ce8';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = active ? '#ffe2d3' : '#f9efdb';
      ctx.stroke();
      ctx.fillStyle = '#fff8ed';
      ctx.fillText(index === 4 ? '★' : active ? '✓' : index + 1, node.x, node.y + 1);
    }
  }

  avatar(moved) {
    const ctx = this.ctx;
    const {x, y} = this.position;
    const groundY = y + 7;
    ctx.save();
    ctx.translate(x, groundY);
    ctx.scale(18, 6);
    const shadow = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    shadow.addColorStop(0, '#25171db0');
    shadow.addColorStop(1, '#25171d00');
    ctx.fillStyle = shadow;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();

    const frame = moved && !this.motion.matches ? Math.floor(this.frame) % 4 : 0;
    ctx.drawImage(this.sprites, frame * 120, rows[this.direction] * 240, 120, 240, x - 30, groundY - 115, 60, 120);
  }

  draw(time) {
    this.raf = null;
    const idle = !this.target && !this.keys.size && this.outroTime == null;
    const recentVisit = [...this.visits.values()].some((visit) => visit === null || time - visit < 950);
    if (idle && !recentVisit && this.last != null && time - this.last < 30) {
      this.request();
      return;
    }
    const dt = this.last === null ? 0 : Math.min((time - this.last) / 1000, .04);
    this.last = time;
    const moved = this.update(dt);
    const nearby = this.nearby(43);
    if (this.blocked !== -1 && this.nearby(48) !== this.blocked) this.blocked = -1;

    this.ctx.drawImage(this.background, 0, 0);
    this.lighting(time);
    this.connections(time);
    this.markers();
    this.avatar(moved);

    if (nearby >= 0 && nearby !== this.blocked) {
      this.onOpen(nearby, this.canvas);
      return;
    }
    if (this.target || this.keys.size || !this.motion.matches) this.request();
    else this.last = null;
  }
}
