// 2D Side-scrolling runner: GHOST JUMP - ESCAPE THE SHADOWS
// Original HTML5 Canvas engine with parallax layers, collision detection, and particle FX

import { sounds } from './audio';

export type GameState = 'START' | 'PLAYING' | 'GAMEOVER' | 'VICTORY' | 'PAUSED';

export interface Obstacle {
  x: number;
  y: number;
  width: number;
  height: number;
  type: 'tombstone' | 'branch' | 'shadow_creature';
  passed?: boolean;
}

export interface SoulItem {
  x: number;
  y: number;
  radius: number;
  collected: boolean;
  pulseOffset: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
}

export interface FogOrb {
  x: number;
  y: number;
  radius: number;
  vx: number;
  alpha: number;
}

export class GhostGameEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private animationFrameId: number | null = null;
  private lastTime: number = 0;

  // Game state
  public state: GameState = 'START';
  public score: number = 0;
  public soulsCollected: number = 0;
  public readonly targetSouls: number = 3;

  // World physics
  private speed: number = 240; // pixels per second
  private gravity: number = 980;
  private groundY: number = 0;

  // Player Ghost
  public ghost = {
    x: 70,
    y: 0,
    width: 36,
    height: 42,
    vy: 0,
    isGrounded: false,
    floatTime: 0,
    eyeBlinkTimer: 0,
    isBlinking: false,
  };

  // World entities
  private obstacles: Obstacle[] = [];
  private souls: SoulItem[] = [];
  private particles: Particle[] = [];
  private fogOrbs: FogOrb[] = [];

  // Spawning logic
  private nextObstacleDistance: number = 300;
  private distanceTraveled: number = 0;
  private soulSpawnInterval: number = 1800; // spawn souls regularly across 30s
  private nextSoulAtDistance: number = 700;

  // Callbacks
  public onStateChange?: (state: GameState) => void;
  public onSoulsChange?: (count: number) => void;
  public onScoreChange?: (score: number) => void;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Could not get 2D context');
    this.ctx = context;

    this.resize();
    this.initFog();
    this.resetPlayer();
  }

  public resize() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = rect.width * dpr;
    this.canvas.height = rect.height * dpr;
    this.ctx.resetTransform?.();
    this.ctx.scale(dpr, dpr);

    this.groundY = rect.height - 48;
    if (this.ghost.isGrounded) {
      this.ghost.y = this.groundY - this.ghost.height;
    }
  }

  private initFog() {
    const width = this.canvas.getBoundingClientRect().width || 600;
    const height = this.canvas.getBoundingClientRect().height || 300;
    this.fogOrbs = [];
    for (let i = 0; i < 7; i++) {
      this.fogOrbs.push({
        x: Math.random() * width,
        y: height - 60 - Math.random() * 80,
        radius: 40 + Math.random() * 50,
        vx: 15 + Math.random() * 20,
        alpha: 0.08 + Math.random() * 0.1,
      });
    }
  }

  private resetPlayer() {
    const rect = this.canvas.getBoundingClientRect();
    this.groundY = rect.height - 48;
    this.ghost.x = Math.max(50, Math.min(100, rect.width * 0.15));
    this.ghost.y = this.groundY - this.ghost.height;
    this.ghost.vy = 0;
    this.ghost.isGrounded = true;
    this.ghost.floatTime = 0;
  }

  public start() {
    this.score = 0;
    this.soulsCollected = 0;
    this.obstacles = [];
    this.souls = [];
    this.particles = [];
    this.distanceTraveled = 0;
    this.speed = 240;
    this.nextObstacleDistance = 350;
    this.nextSoulAtDistance = 650;
    this.resetPlayer();

    this.state = 'PLAYING';
    this.onStateChange?.(this.state);
    this.onSoulsChange?.(this.soulsCollected);
    this.onScoreChange?.(this.score);

    this.lastTime = performance.now();
    if (!this.animationFrameId) {
      this.loop(this.lastTime);
    }
  }

  public restart() {
    this.start();
  }

  public pause() {
    if (this.state === 'PLAYING') {
      this.state = 'PAUSED';
      this.onStateChange?.(this.state);
    } else if (this.state === 'PAUSED') {
      this.state = 'PLAYING';
      this.onStateChange?.(this.state);
      this.lastTime = performance.now();
    }
  }

  public jump(): boolean {
    if (this.state === 'START') {
      this.start();
      return true;
    }
    if (this.state === 'GAMEOVER') {
      this.restart();
      return true;
    }
    if (this.state !== 'PLAYING') return false;

    // Coyote time / Jump when grounded
    if (this.ghost.isGrounded || this.ghost.y >= this.groundY - this.ghost.height - 8) {
      this.ghost.vy = -480; // responsive crisp jump
      this.ghost.isGrounded = false;
      sounds.playJump();
      this.spawnGhostJumpPuff();
      return true;
    }
    return false;
  }

  private spawnGhostJumpPuff() {
    for (let i = 0; i < 6; i++) {
      this.particles.push({
        x: this.ghost.x + this.ghost.width / 2 + (Math.random() * 16 - 8),
        y: this.ghost.y + this.ghost.height,
        vx: (Math.random() - 0.5) * 80,
        vy: Math.random() * 40 + 20,
        size: Math.random() * 4 + 3,
        alpha: 0.6,
        decay: 1.6,
        color: '#9DFF7A',
      });
    }
  }

  private spawnSoulCollectFX(x: number, y: number) {
    for (let i = 0; i < 16; i++) {
      const angle = (Math.PI * 2 * i) / 16 + Math.random() * 0.2;
      const speed = Math.random() * 120 + 60;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 5 + 3,
        alpha: 0.9,
        decay: 1.2,
        color: '#9DFF7A',
      });
    }
  }

  private spawnCollisionFX(x: number, y: number) {
    for (let i = 0; i < 18; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 150 + 50;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 4 + 2,
        alpha: 0.9,
        decay: 1.8,
        color: '#FF5C61',
      });
    }
  }

  private update(dt: number) {
    if (this.state !== 'PLAYING') return;

    // Slight acceleration as distance grows (gentle cap)
    this.speed = Math.min(340, 240 + Math.floor(this.distanceTraveled / 600) * 12);

    const deltaX = this.speed * dt;
    this.distanceTraveled += deltaX;
    this.score = Math.floor(this.distanceTraveled / 10);
    this.onScoreChange?.(this.score);

    // Update Ghost Physics
    this.ghost.vy += this.gravity * dt;
    this.ghost.y += this.ghost.vy * dt;

    if (this.ghost.y >= this.groundY - this.ghost.height) {
      this.ghost.y = this.groundY - this.ghost.height;
      this.ghost.vy = 0;
      this.ghost.isGrounded = true;
    } else {
      this.ghost.isGrounded = false;
    }

    // Floating bobbing & blinking
    this.ghost.floatTime += dt * 4;
    this.ghost.eyeBlinkTimer += dt;
    if (this.ghost.eyeBlinkTimer > 3.2) {
      this.ghost.isBlinking = true;
      if (this.ghost.eyeBlinkTimer > 3.35) {
        this.ghost.isBlinking = false;
        this.ghost.eyeBlinkTimer = 0;
      }
    }

    // Ghost trailing particles
    if (Math.random() < 0.35) {
      this.particles.push({
        x: this.ghost.x + 4,
        y: this.ghost.y + this.ghost.height * 0.7 + (Math.random() * 6 - 3),
        vx: -this.speed * 0.3 - Math.random() * 30,
        vy: (Math.random() - 0.5) * 20,
        size: Math.random() * 3 + 2,
        alpha: 0.5,
        decay: 1.8,
        color: '#F1E6D6',
      });
    }

    const rect = this.canvas.getBoundingClientRect();
    const screenWidth = rect.width;

    // Obstacle Spawning
    if (this.distanceTraveled >= this.nextObstacleDistance) {
      const types: ('tombstone' | 'branch' | 'shadow_creature')[] = ['tombstone', 'branch', 'shadow_creature'];
      const chosenType = types[Math.floor(Math.random() * types.length)];
      let w = 32;
      let h = 42;
      if (chosenType === 'tombstone') {
        w = 30;
        h = 38;
      } else if (chosenType === 'branch') {
        w = 34;
        h = 32;
      } else if (chosenType === 'shadow_creature') {
        w = 36;
        h = 44;
      }

      this.obstacles.push({
        x: screenWidth + 20,
        y: this.groundY - h,
        width: w,
        height: h,
        type: chosenType,
      });

      // Variable fair gap between obstacles (min 280px to allow easy clearing)
      this.nextObstacleDistance = this.distanceTraveled + 280 + Math.random() * 180;
    }

    // Soul Spawning (Total 3 needed for victory)
    if (this.soulsCollected < this.targetSouls && this.distanceTraveled >= this.nextSoulAtDistance) {
      this.souls.push({
        x: screenWidth + 40,
        y: this.groundY - 70 - Math.random() * 30, // in the air where a jump collects it
        radius: 14,
        collected: false,
        pulseOffset: Math.random() * Math.PI,
      });

      // Next soul in ~900 to 1400 px
      this.nextSoulAtDistance = this.distanceTraveled + 900 + Math.random() * 500;
    }

    // Move Obstacles
    for (let i = this.obstacles.length - 1; i >= 0; i--) {
      const obs = this.obstacles[i];
      obs.x -= deltaX;

      // Inset fair collision check
      const hitBoxInset = 7;
      const ghostBox = {
        left: this.ghost.x + hitBoxInset,
        right: this.ghost.x + this.ghost.width - hitBoxInset,
        top: this.ghost.y + hitBoxInset,
        bottom: this.ghost.y + this.ghost.height - 2,
      };

      const obsBox = {
        left: obs.x + hitBoxInset,
        right: obs.x + obs.width - hitBoxInset,
        top: obs.y + hitBoxInset,
        bottom: obs.y + obs.height,
      };

      if (
        ghostBox.right > obsBox.left &&
        ghostBox.left < obsBox.right &&
        ghostBox.bottom > obsBox.top &&
        ghostBox.top < obsBox.bottom
      ) {
        // Collision!
        sounds.playCollision();
        this.spawnCollisionFX(this.ghost.x + this.ghost.width / 2, this.ghost.y + this.ghost.height / 2);
        this.state = 'GAMEOVER';
        this.onStateChange?.(this.state);
        return;
      }

      // Cleanup off-screen
      if (obs.x + obs.width < -50) {
        this.obstacles.splice(i, 1);
      }
    }

    // Move and collect Souls
    for (let i = this.souls.length - 1; i >= 0; i--) {
      const s = this.souls[i];
      s.x -= deltaX;

      // Ghost collision with soul
      const dist = Math.hypot(
        this.ghost.x + this.ghost.width / 2 - s.x,
        this.ghost.y + this.ghost.height / 2 - s.y
      );

      if (dist < s.radius + this.ghost.width / 2) {
        s.collected = true;
        this.spawnSoulCollectFX(s.x, s.y);
        this.soulsCollected += 1;
        sounds.playSoulPickup(this.soulsCollected);
        this.onSoulsChange?.(this.soulsCollected);
        this.souls.splice(i, 1);

        if (this.soulsCollected >= this.targetSouls) {
          // VICTORY!
          this.state = 'VICTORY';
          this.onStateChange?.(this.state);
          return;
        }
      } else if (s.x < -40) {
        this.souls.splice(i, 1);
      }
    }

    // Update Particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.alpha -= p.decay * dt;
      if (p.alpha <= 0) {
        this.particles.splice(i, 1);
      }
    }

    // Update Fog
    for (const fog of this.fogOrbs) {
      fog.x -= fog.vx * dt;
      if (fog.x + fog.radius < 0) {
        fog.x = screenWidth + fog.radius;
        fog.y = rect.height - 60 - Math.random() * 80;
      }
    }
  }

  public render() {
    const rect = this.canvas.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const ctx = this.ctx;

    ctx.clearRect(0, 0, width, height);

    // 1. Moonlit Sky gradient
    const skyGradient = ctx.createLinearGradient(0, 0, 0, height);
    skyGradient.addColorStop(0, '#12090C');
    skyGradient.addColorStop(0.7, '#241117');
    skyGradient.addColorStop(1, '#1A0E13');
    ctx.fillStyle = skyGradient;
    ctx.fillRect(0, 0, width, height);

    // 2. Full Moon with ghostly halo
    const moonX = width * 0.8;
    const moonY = height * 0.25;
    const moonGlow = ctx.createRadialGradient(moonX, moonY, 15, moonX, moonY, 70);
    moonGlow.addColorStop(0, 'rgba(241, 230, 214, 0.4)');
    moonGlow.addColorStop(0.5, 'rgba(157, 255, 122, 0.08)');
    moonGlow.addColorStop(1, 'rgba(18, 9, 12, 0)');
    ctx.fillStyle = moonGlow;
    ctx.beginPath();
    ctx.arc(moonX, moonY, 70, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#F1E6D6';
    ctx.beginPath();
    ctx.arc(moonX, moonY, 22, 0, Math.PI * 2);
    ctx.fill();

    // Subtle moon crater shadows
    ctx.fillStyle = 'rgba(129, 119, 128, 0.35)';
    ctx.beginPath();
    ctx.arc(moonX - 5, moonY - 4, 4, 0, Math.PI * 2);
    ctx.arc(moonX + 6, moonY + 3, 5, 0, Math.PI * 2);
    ctx.arc(moonX - 2, moonY + 8, 3, 0, Math.PI * 2);
    ctx.fill();

    // 3. Parallax Mountain / Distant Haunted Trees Silhouette
    ctx.fillStyle = '#180B10';
    ctx.beginPath();
    ctx.moveTo(0, height - 80);
    for (let x = 0; x <= width; x += 60) {
      const y = height - 80 - Math.sin((x + this.distanceTraveled * 0.1) * 0.015) * 22;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fill();

    // Silhouetted eerie dead trees in midground
    ctx.fillStyle = '#1D0E14';
    const treeSpacing = 280;
    const treeOffset = (this.distanceTraveled * 0.3) % treeSpacing;
    for (let tx = -treeSpacing + 40 - treeOffset; tx < width + treeSpacing; tx += treeSpacing) {
      this.drawSpookyTree(ctx, tx, height - 48, 65);
    }

    // 4. Ground Layer
    const groundGrad = ctx.createLinearGradient(0, this.groundY, 0, height);
    groundGrad.addColorStop(0, '#321921');
    groundGrad.addColorStop(0.2, '#211016');
    groundGrad.addColorStop(1, '#12090C');
    ctx.fillStyle = groundGrad;
    ctx.fillRect(0, this.groundY, width, height - this.groundY);

    // Glowing ground trim line (phosphor green neon moss)
    ctx.strokeStyle = '#9DFF7A';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, this.groundY);
    ctx.lineTo(width, this.groundY);
    ctx.stroke();

    // Ground details / grass tufts
    ctx.fillStyle = '#817780';
    const grassOffset = (this.distanceTraveled * 0.8) % 40;
    for (let gx = -grassOffset; gx < width; gx += 40) {
      ctx.fillRect(gx, this.groundY + 3, 2, 4);
      ctx.fillRect(gx + 4, this.groundY + 2, 2, 6);
      ctx.fillRect(gx + 8, this.groundY + 4, 2, 3);
    }

    // 5. Draw Obstacles
    for (const obs of this.obstacles) {
      this.drawObstacle(ctx, obs);
    }

    // 6. Draw Souls
    for (const s of this.souls) {
      this.drawSoul(ctx, s);
    }

    // 7. Draw Player Ghost
    this.drawGhost(ctx);

    // 8. Particles
    for (const p of this.particles) {
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1.0;

    // 9. Low Atmospheric Fog
    for (const fog of this.fogOrbs) {
      const fogGrad = ctx.createRadialGradient(fog.x, fog.y, 5, fog.x, fog.y, fog.radius);
      fogGrad.addColorStop(0, `rgba(157, 255, 122, ${fog.alpha})`);
      fogGrad.addColorStop(0.6, `rgba(241, 230, 214, ${fog.alpha * 0.5})`);
      fogGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = fogGrad;
      ctx.beginPath();
      ctx.arc(fog.x, fog.y, fog.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  private drawSpookyTree(ctx: CanvasRenderingContext2D, x: number, y: number, h: number) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x - 5, y);
    ctx.lineTo(x - 2, y - h);
    ctx.lineTo(x + 2, y - h);
    ctx.lineTo(x + 5, y);
    ctx.closePath();
    ctx.fill();

    // Gnarled branches
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = ctx.fillStyle;
    ctx.beginPath();
    ctx.moveTo(x, y - h * 0.6);
    ctx.lineTo(x - 16, y - h * 0.75);
    ctx.lineTo(x - 24, y - h * 0.95);

    ctx.moveTo(x, y - h * 0.7);
    ctx.lineTo(x + 18, y - h * 0.85);
    ctx.lineTo(x + 28, y - h * 1.05);
    ctx.stroke();
    ctx.restore();
  }

  private drawObstacle(ctx: CanvasRenderingContext2D, obs: Obstacle) {
    ctx.save();
    if (obs.type === 'tombstone') {
      // Aged stone gravestone
      ctx.fillStyle = '#817780';
      ctx.beginPath();
      ctx.roundRect(obs.x, obs.y, obs.width, obs.height, [14, 14, 2, 2]);
      ctx.fill();

      // Shadow line
      ctx.fillStyle = '#514750';
      ctx.fillRect(obs.x + 3, obs.y + 4, obs.width - 6, obs.height - 6);

      // Engraved cross
      ctx.strokeStyle = '#F1E6D6';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(obs.x + obs.width / 2, obs.y + 10);
      ctx.lineTo(obs.x + obs.width / 2, obs.y + 26);
      ctx.moveTo(obs.x + obs.width / 2 - 6, obs.y + 16);
      ctx.lineTo(obs.x + obs.width / 2 + 6, obs.y + 16);
      ctx.stroke();

      // "R.I.P." text
      ctx.fillStyle = '#F1E6D6';
      ctx.font = '8px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('404', obs.x + obs.width / 2, obs.y + 34);
    } else if (obs.type === 'branch') {
      // Twisted briar thorn with glowing red eyes
      ctx.fillStyle = '#241117';
      ctx.strokeStyle = '#FF5C61';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(obs.x, obs.y + obs.height);
      ctx.quadraticCurveTo(obs.x + 12, obs.y + 10, obs.x + obs.width, obs.y + 6);
      ctx.stroke();

      // Sharp thorns
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(obs.x + 8, obs.y + 22);
      ctx.lineTo(obs.x + 2, obs.y + 16);
      ctx.moveTo(obs.x + 20, obs.y + 16);
      ctx.lineTo(obs.x + 22, obs.y + 6);
      ctx.stroke();

      // Menacing red thorn glint
      ctx.fillStyle = '#FF5C61';
      ctx.beginPath();
      ctx.arc(obs.x + 14, obs.y + 14, 2.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (obs.type === 'shadow_creature') {
      // Pulsating dark shadow creature
      const pulse = Math.sin(performance.now() * 0.008) * 3;
      ctx.fillStyle = '#12090C';
      ctx.beginPath();
      ctx.ellipse(
        obs.x + obs.width / 2,
        obs.y + obs.height / 2,
        obs.width / 2 + pulse * 0.5,
        obs.height / 2,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();

      // Muted blood red glowing creature eyes
      ctx.fillStyle = '#FF5C61';
      ctx.beginPath();
      ctx.ellipse(obs.x + obs.width * 0.35, obs.y + obs.height * 0.4, 3, 2, 0, 0, Math.PI * 2);
      ctx.ellipse(obs.x + obs.width * 0.65, obs.y + obs.height * 0.4, 3, 2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  private drawSoul(ctx: CanvasRenderingContext2D, s: SoulItem) {
    ctx.save();
    const time = performance.now() * 0.005 + s.pulseOffset;
    const pulseRadius = s.radius + Math.sin(time) * 3;

    // Outer ethereal ring
    const glow = ctx.createRadialGradient(s.x, s.y, 4, s.x, s.y, pulseRadius * 2);
    glow.addColorStop(0, 'rgba(157, 255, 122, 0.9)');
    glow.addColorStop(0.5, 'rgba(157, 255, 122, 0.3)');
    glow.addColorStop(1, 'rgba(157, 255, 122, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(s.x, s.y, pulseRadius * 2, 0, Math.PI * 2);
    ctx.fill();

    // Core soul orb
    ctx.fillStyle = '#F1E6D6';
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.radius * 0.6, 0, Math.PI * 2);
    ctx.fill();

    // Floating signal wave symbol inside
    ctx.strokeStyle = '#241117';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(s.x, s.y, 4, -Math.PI * 0.4, Math.PI * 0.4);
    ctx.stroke();

    ctx.restore();
  }

  private drawGhost(ctx: CanvasRenderingContext2D) {
    ctx.save();
    const g = this.ghost;
    // Sinusoidal float bob
    const bob = Math.sin(g.floatTime) * 4;
    const gx = g.x;
    const gy = g.y + bob;

    // Ghost glow
    const ghostGlow = ctx.createRadialGradient(
      gx + g.width / 2,
      gy + g.height / 2,
      10,
      gx + g.width / 2,
      gy + g.height / 2,
      g.width * 1.3
    );
    ghostGlow.addColorStop(0, 'rgba(241, 230, 214, 0.3)');
    ghostGlow.addColorStop(0.6, 'rgba(157, 255, 122, 0.15)');
    ghostGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = ghostGlow;
    ctx.beginPath();
    ctx.arc(gx + g.width / 2, gy + g.height / 2, g.width * 1.3, 0, Math.PI * 2);
    ctx.fill();

    // Ghost body (round head with wavy undulating skirt)
    ctx.fillStyle = '#F1E6D6';
    ctx.beginPath();
    // Head arc
    ctx.arc(gx + g.width / 2, gy + g.width / 2, g.width / 2, Math.PI, 0);

    // Right body side
    ctx.lineTo(gx + g.width, gy + g.height - 8);

    // Wavy bottom skirt (4 ripples)
    const waveW = g.width / 3;
    const waveH = 4 + Math.sin(g.floatTime * 2) * 2;
    ctx.quadraticCurveTo(
      gx + g.width - waveW / 2,
      gy + g.height + waveH,
      gx + g.width - waveW,
      gy + g.height - 6
    );
    ctx.quadraticCurveTo(
      gx + waveW * 1.5,
      gy + g.height + waveH * 1.2,
      gx + waveW,
      gy + g.height - 6
    );
    ctx.quadraticCurveTo(
      gx + waveW / 2,
      gy + g.height + waveH,
      gx,
      gy + g.height - 8
    );

    // Left body side
    ctx.lineTo(gx, gy + g.width / 2);
    ctx.closePath();
    ctx.fill();

    // Cute blush cheeks
    ctx.fillStyle = 'rgba(255, 92, 97, 0.4)';
    ctx.beginPath();
    ctx.arc(gx + 8, gy + 22, 3, 0, Math.PI * 2);
    ctx.arc(gx + g.width - 8, gy + 22, 3, 0, Math.PI * 2);
    ctx.fill();

    // Cute Expressive Eyes
    ctx.fillStyle = '#12090C';
    if (g.isBlinking) {
      // Blinking slit
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#12090C';
      ctx.beginPath();
      ctx.moveTo(gx + 12, gy + 17);
      ctx.lineTo(gx + 18, gy + 17);
      ctx.moveTo(gx + g.width - 18, gy + 17);
      ctx.lineTo(gx + g.width - 12, gy + 17);
      ctx.stroke();
    } else {
      // Open cute dark eyes with white pupil reflections
      ctx.beginPath();
      ctx.ellipse(gx + 15, gy + 16, 3, 4.5, 0, 0, Math.PI * 2);
      ctx.ellipse(gx + g.width - 13, gy + 16, 3, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Eye glint
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(gx + 16, gy + 14.5, 1.3, 0, Math.PI * 2);
      ctx.arc(gx + g.width - 12, gy + 14.5, 1.3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  private loop = (time: number) => {
    const dt = Math.min((time - this.lastTime) / 1000, 0.1);
    this.lastTime = time;

    this.update(dt);
    this.render();

    this.animationFrameId = requestAnimationFrame(this.loop);
  };

  public destroy() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }
}
