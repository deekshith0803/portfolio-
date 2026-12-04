import React, { useEffect, useRef } from "react";

/**
 * 3D Logarithmic Spiral Galaxy & Deep-Space Starfield Canvas.
 * Uses only the portfolio's obsidian (#090A0E), champagne gold (#D6C795),
 * ivory (#F5F5F7), and slate (#9CA0AC) color palette.
 */
const Ambient3DCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const scroll = {
      progress: 0,
      targetProgress: 0,
    };

    const updateScrollTarget = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scroll.targetProgress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    };
    updateScrollTarget();

    // 1. Spiral Galaxy Particles (3 logarithmic spiral arms + dense core dust)
    const GALAXY_COUNT = 580;
    const ARMS = 3;
    const galaxyParticles = Array.from({ length: GALAXY_COUNT }, (_, i) => {
      const arm = i % ARMS;
      const distNorm = Math.pow(Math.random(), 0.72); // denser near core
      const radius = distNorm * 4.4;
      const spin = radius * 1.45;
      const armAngle = (arm / ARMS) * Math.PI * 2;
      const scatter = (Math.random() - 0.5) * (0.42 + distNorm * 0.65);
      const angle = armAngle + spin + scatter;

      // Vertical thickness tapers away from galactic bulge
      const thickness = (Math.random() - 0.5) * (0.48 * (1 - distNorm * 0.65));

      const isCore = distNorm < 0.35;
      let tint = "214, 199, 149"; // champagne gold
      if (isCore && Math.random() > 0.35) tint = "244, 236, 207"; // bright warm core
      else if (distNorm > 0.6 && Math.random() > 0.55) tint = "156, 160, 172"; // outer slate dust
      else if (Math.random() > 0.75) tint = "245, 245, 247"; // crisp ivory star

      return {
        radius,
        angle,
        y: thickness,
        size: isCore ? Math.random() * 1.6 + 0.7 : Math.random() * 1.3 + 0.45,
        alpha: (1 - distNorm * 0.52) * (0.35 + Math.random() * 0.55),
        tint,
      };
    });

    // 2. Background Deep-Space Field Stars
    const BG_STAR_COUNT = 150;
    const bgStars = Array.from({ length: BG_STAR_COUNT }, () => {
      const pick = Math.random();
      let tint = "245, 245, 247";
      if (pick > 0.65) tint = "214, 199, 149";
      else if (pick > 0.4) tint = "156, 160, 172";

      return {
        x: Math.random(),
        y: Math.random(),
        depth: 0.25 + Math.random() * 0.75,
        size: Math.random() * 1.2 + 0.35,
        twinkleOffset: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.0012 + Math.random() * 0.002,
        tint,
      };
    });

    // 3. Subtle Occasional Shooting Star
    const meteor = {
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      life: 0,
      maxLife: 0,
      nextSpawn: 3200,
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      updateScrollTarget();
    };

    const handleMouseMove = (e) => {
      mouse.targetX = (e.clientX / width - 0.5) * 0.32;
      mouse.targetY = (e.clientY / height - 0.5) * 0.24;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", updateScrollTarget, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const drawFrame = (time = 0) => {
      mouse.x += (mouse.targetX - mouse.x) * 0.04;
      mouse.y += (mouse.targetY - mouse.y) * 0.04;
      scroll.progress += (scroll.targetProgress - scroll.progress) * 0.07;

      const p = scroll.progress;
      ctx.clearRect(0, 0, width, height);

      // Background Twinkling Field Stars (subtle vertical parallax on scroll)
      for (let i = 0; i < bgStars.length; i += 1) {
        const s = bgStars[i];
        const sx = ((s.x - mouse.x * 0.04 * s.depth + 1) % 1) * width;
        const sy =
          (((s.y - p * 0.18 * s.depth - mouse.y * 0.04 * s.depth) % 1) + 1) %
          1 *
          height;
        const twinkle = prefersReducedMotion
          ? 0.75
          : 0.5 + 0.5 * Math.sin(time * s.twinkleSpeed + s.twinkleOffset);

        ctx.beginPath();
        ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.tint}, ${0.38 * s.depth * twinkle})`;
        ctx.fill();
      }

      // Spiral Galaxy Position & 3D Camera Tilt (reacts smoothly to scroll)
      const gx = width * 0.5;
      const gy = height * (0.56 - p * 0.14);
      const minDim = Math.min(width, height);

      // Luminous Champagne Galactic Bulge / Core Halo
      const coreGlow = ctx.createRadialGradient(
        gx,
        gy,
        2,
        gx,
        gy,
        minDim * 0.48
      );
      coreGlow.addColorStop(0, "rgba(244, 236, 207, 0.22)");
      coreGlow.addColorStop(0.22, "rgba(214, 199, 149, 0.11)");
      coreGlow.addColorStop(0.55, "rgba(156, 160, 172, 0.035)");
      coreGlow.addColorStop(1, "rgba(9, 10, 14, 0)");
      ctx.fillStyle = coreGlow;
      ctx.fillRect(0, 0, width, height);

      // Rotate galaxy continuously + subtle scroll rotation & tilt
      const spinAngle = (prefersReducedMotion ? 0 : time * 0.00009) + p * 0.75;
      const tiltX = 1.06 + mouse.y * 0.45 - p * 0.22; // ~60 deg galactic inclination
      const rollZ = -0.24 + mouse.x * 0.35;
      const zoomScale = minDim * (0.14 + p * 0.035);

      const cosSpin = Math.cos(spinAngle);
      const sinSpin = Math.sin(spinAngle);
      const cosTilt = Math.cos(tiltX);
      const sinTilt = Math.sin(tiltX);
      const cosRoll = Math.cos(rollZ);
      const sinRoll = Math.sin(rollZ);

      for (let i = 0; i < galaxyParticles.length; i += 1) {
        const pt = galaxyParticles[i];
        const lx = Math.cos(pt.angle) * pt.radius;
        const lz = Math.sin(pt.angle) * pt.radius;
        const ly = pt.y;

        // Spin around galactic Y axis
        const x1 = lx * cosSpin - lz * sinSpin;
        const z1 = lx * sinSpin + lz * cosSpin;

        // Inclination around X axis
        const y2 = ly * cosTilt - z1 * sinTilt;
        const z2 = ly * sinTilt + z1 * cosTilt;

        // Gentle galactic roll around Z axis
        const x3 = x1 * cosRoll - y2 * sinRoll;
        const y3 = x1 * sinRoll + y2 * cosRoll;

        const cameraDist = 7.5;
        const perspective = cameraDist / (cameraDist + z2);
        const px = gx + x3 * zoomScale * perspective;
        const py = gy + y3 * zoomScale * perspective;

        if (px < -10 || px > width + 10 || py < -10 || py > height + 10) {
          continue;
        }

        const r = Math.max(0.45, pt.size * perspective);
        const depthFade = Math.max(0.2, Math.min(1, perspective * 0.95));

        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${pt.tint}, ${pt.alpha * depthFade})`;
        ctx.fill();
      }

      // Subtle Occasional Shooting Star
      if (!prefersReducedMotion) {
        if (!meteor.active && time > meteor.nextSpawn) {
          meteor.active = true;
          meteor.x = width * (0.15 + Math.random() * 0.55);
          meteor.y = height * (0.08 + Math.random() * 0.25);
          meteor.vx = 6.5 + Math.random() * 3.5;
          meteor.vy = 2.6 + Math.random() * 1.8;
          meteor.life = 0;
          meteor.maxLife = 44;
          meteor.nextSpawn = time + 5800 + Math.random() * 5200;
        }

        if (meteor.active) {
          meteor.x += meteor.vx;
          meteor.y += meteor.vy;
          meteor.life += 1;

          const progress = meteor.life / meteor.maxLife;
          const mAlpha = Math.sin(progress * Math.PI) * 0.5;
          const tailGrad = ctx.createLinearGradient(
            meteor.x,
            meteor.y,
            meteor.x - meteor.vx * 11,
            meteor.y - meteor.vy * 11
          );
          tailGrad.addColorStop(0, `rgba(234, 224, 186, ${mAlpha})`);
          tailGrad.addColorStop(0.5, `rgba(214, 199, 149, ${mAlpha * 0.45})`);
          tailGrad.addColorStop(1, "rgba(9, 10, 14, 0)");

          ctx.beginPath();
          ctx.moveTo(meteor.x, meteor.y);
          ctx.lineTo(meteor.x - meteor.vx * 11, meteor.y - meteor.vy * 11);
          ctx.strokeStyle = tailGrad;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          if (meteor.life >= meteor.maxLife) {
            meteor.active = false;
          }
        }

        animationId = requestAnimationFrame(drawFrame);
      }
    };

    if (prefersReducedMotion) {
      drawFrame(0);
    } else {
      animationId = requestAnimationFrame(drawFrame);
    }

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", updateScrollTarget);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
};

export default Ambient3DCanvas;
