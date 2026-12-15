import { useEffect, useRef, useState } from 'react';

const PARTICLE_COLORS = [188, 215, 275, 145, 42, 18];

export default function ParticleIntro({ onComplete }) {
  const canvasRef = useRef(null);
  const onCompleteRef = useRef(onComplete);
  const [exploding, setExploding] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');

    if (!canvas || !context) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrame = null;
    let explosionTimer = null;
    let fadeTimer = null;
    let touchStartY = null;
    let isExploding = false;
    let lastTimestamp = null;
    let sphereParticles = [];
    let burstParticles = [];
    let rotationY = 0;
    let startTime = performance.now();
    const glowSprites = new Map();

    const createGlowSprite = (hue) => {
      const sprite = document.createElement('canvas');
      const spriteContext = sprite.getContext('2d');
      const spriteSize = 32;

      sprite.width = spriteSize;
      sprite.height = spriteSize;

      const gradient = spriteContext.createRadialGradient(
        spriteSize / 2,
        spriteSize / 2,
        0,
        spriteSize / 2,
        spriteSize / 2,
        spriteSize / 2,
      );
      gradient.addColorStop(0, `hsla(${hue}, 100%, 72%, 1)`);
      gradient.addColorStop(0.18, `hsla(${hue}, 100%, 62%, 0.95)`);
      gradient.addColorStop(0.48, `hsla(${hue}, 100%, 55%, 0.34)`);
      gradient.addColorStop(1, `hsla(${hue}, 100%, 50%, 0)`);
      spriteContext.fillStyle = gradient;
      spriteContext.fillRect(0, 0, spriteSize, spriteSize);

      return sprite;
    };

    PARTICLE_COLORS.forEach((hue) => {
      glowSprites.set(hue, createGlowSprite(hue));
    });

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const particleCount = width < 700 ? 120 : 180;
      const sphereRadius = Math.min(width, height) * (width < 700 ? 0.34 : 0.31);

      sphereParticles = Array.from({ length: particleCount }, (_, index) => {
        const azimuth = Math.random() * Math.PI * 2;
        const polar = Math.acos(2 * Math.random() - 1);
        const radius = sphereRadius * (0.88 + Math.random() * 0.12);

        return {
          x: radius * Math.sin(polar) * Math.cos(azimuth),
          y: radius * Math.sin(polar) * Math.sin(azimuth),
          z: radius * Math.cos(polar),
          screenX: width / 2,
          screenY: height / 2,
          screenZ: 0,
          size: 0.8 + Math.random() * 1.8,
          phase: Math.random() * Math.PI * 2,
          hue: PARTICLE_COLORS[index % PARTICLE_COLORS.length],
        };
      });
    };

    const projectParticle = (particle, rotationX, rotationYValue) => {
      const cosY = Math.cos(rotationYValue);
      const sinY = Math.sin(rotationYValue);
      const cosX = Math.cos(rotationX);
      const sinX = Math.sin(rotationX);

      const rotatedX = particle.x * cosY - particle.z * sinY;
      const rotatedZ = particle.x * sinY + particle.z * cosY;
      const rotatedY = particle.y * cosX - rotatedZ * sinX;
      const depth = particle.y * sinX + rotatedZ * cosX;
      const perspective = 900 / (900 + depth);

      return {
        x: width / 2 + rotatedX * perspective,
        y: height / 2 + rotatedY * perspective,
        z: depth,
        scale: perspective,
      };
    };

    const triggerExplosion = () => {
      if (isExploding) {
        return;
      }

      isExploding = true;
      setExploding(true);

      const centerX = width / 2;
      const centerY = height / 2;
      burstParticles = sphereParticles.map((particle) => {
        const deltaX = particle.screenX - centerX;
        const deltaY = particle.screenY - centerY;
        const distance = Math.max(1, Math.hypot(deltaX, deltaY));
        const speed = 4 + Math.random() * 9;

        return {
          x: particle.screenX,
          y: particle.screenY,
          previousX: particle.screenX,
          previousY: particle.screenY,
          vx: (deltaX / distance) * speed + (Math.random() - 0.5) * 3,
          vy: (deltaY / distance) * speed + (Math.random() - 0.5) * 3,
          size: particle.size * (1.4 + Math.random()),
          hue: particle.hue,
          life: 1,
          decay: 0.012 + Math.random() * 0.012,
        };
      });

      explosionTimer = window.setTimeout(() => {
        setFading(true);
        fadeTimer = window.setTimeout(() => {
          onCompleteRef.current?.();
        }, 900);
      }, 900);
    };

    const handleWheel = (event) => {
      if (event.deltaY > 0) {
        event.preventDefault();
        triggerExplosion();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        triggerExplosion();
      }
    };

    const handleTouchStart = (event) => {
      touchStartY = event.touches[0]?.clientY ?? null;
    };

    const handleTouchMove = (event) => {
      if (touchStartY === null) {
        return;
      }

      const touchY = event.touches[0]?.clientY;
      if (touchY !== undefined && touchStartY - touchY > 30) {
        event.preventDefault();
        triggerExplosion();
      }
    };

    const drawSphere = (timestamp) => {
      const deltaSeconds = lastTimestamp === null
        ? 0
        : Math.min((timestamp - lastTimestamp) / 1000, 0.05);

      lastTimestamp = timestamp;
      const elapsed = timestamp - startTime;
      const rotationX = Math.sin(elapsed * 0.00028) * 0.15;
      rotationY += deltaSeconds * 0.16;

      context.clearRect(0, 0, width, height);

      const glow = context.createRadialGradient(
        width / 2,
        height / 2,
        10,
        width / 2,
        height / 2,
        Math.min(width, height) * 0.35,
      );
      glow.addColorStop(0, 'rgba(255, 191, 0, 0.08)');
      glow.addColorStop(0.45, 'rgba(0, 180, 255, 0.035)');
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);

      const projected = sphereParticles.map((particle) => {
        const point = projectParticle(particle, rotationX, rotationY);
        particle.screenX = point.x;
        particle.screenY = point.y;
        particle.screenZ = point.z;
        return { ...point, particle };
      });

      context.globalCompositeOperation = 'lighter';

      for (let index = 0; index < projected.length; index += 6) {
        const point = projected[index];
        const next = projected[index + 1];

        if (next && Math.hypot(point.x - next.x, point.y - next.y) < Math.min(width, height) * 0.14) {
          context.beginPath();
          context.moveTo(point.x, point.y);
          context.lineTo(next.x, next.y);
          context.strokeStyle = `hsla(${point.particle.hue}, 90%, 65%, 0.16)`;
          context.lineWidth = 0.7;
          context.stroke();
        }
      }

      projected.forEach(({ x, y, z, scale, particle }) => {
        const depthAlpha = Math.max(0.22, Math.min(1, 0.68 - z / 1000));
        const pulse = 0.62 + Math.sin(elapsed * 0.0018 + particle.phase) * 0.38;
        const radius = particle.size * scale * (1.8 + pulse * 0.8);
        const sprite = glowSprites.get(particle.hue);

        context.globalAlpha = depthAlpha * (0.55 + pulse * 0.45);
        context.drawImage(sprite, x - radius, y - radius, radius * 2, radius * 2);
      });

      context.globalAlpha = 1;
      context.globalCompositeOperation = 'source-over';
    };

    const drawExplosion = (timestamp) => {
      const deltaSeconds = lastTimestamp === null
        ? 0
        : Math.min((timestamp - lastTimestamp) / 1000, 0.05);

      lastTimestamp = timestamp;
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = 'lighter';

      burstParticles.forEach((particle) => {
        particle.previousX = particle.x;
        particle.previousY = particle.y;
        particle.x += particle.vx * deltaSeconds * 60;
        particle.y += particle.vy * deltaSeconds * 60;
        particle.vx *= Math.pow(0.985, deltaSeconds * 60);
        particle.vy *= Math.pow(0.985, deltaSeconds * 60);
        particle.life -= particle.decay * deltaSeconds * 60;

        if (particle.life <= 0) {
          return;
        }

        context.beginPath();
        context.moveTo(particle.previousX, particle.previousY);
        context.lineTo(particle.x, particle.y);
        context.strokeStyle = `hsla(${particle.hue}, 100%, 66%, ${particle.life})`;
        context.lineWidth = particle.size * particle.life;
        context.stroke();

        const sprite = glowSprites.get(particle.hue);
        const radius = particle.size * particle.life * 4;
        context.globalAlpha = particle.life;
        context.drawImage(sprite, particle.x - radius, particle.y - radius, radius * 2, radius * 2);
      });

      context.globalAlpha = 1;
      context.globalCompositeOperation = 'source-over';
    };

    const render = (timestamp) => {
      if (isExploding) {
        drawExplosion(timestamp);
      } else {
        drawSphere(timestamp);
      }

      animationFrame = window.requestAnimationFrame(render);
    };

    resizeCanvas();
    animationFrame = window.requestAnimationFrame(render);

    canvas.addEventListener('pointerdown', triggerExplosion);
    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('resize', resizeCanvas);

    return () => {
      canvas.removeEventListener('pointerdown', triggerExplosion);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('resize', resizeCanvas);

      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
      window.clearTimeout(explosionTimer);
      window.clearTimeout(fadeTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div
      className={`particle-intro${exploding ? ' particle-intro--exploding' : ''}${fading ? ' particle-intro--fading' : ''}`}
      role="button"
      tabIndex="0"
      aria-label="Enter portfolio. Click, press Enter, or scroll down."
    >
      <canvas ref={canvasRef} className="particle-intro__canvas" />
    </div>
  );
}
