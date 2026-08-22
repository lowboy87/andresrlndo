import React, { useEffect, useRef } from 'react';

export const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse tracking & ripple triggers
    const mouse = {
      x: -1000,
      y: -1000,
      targetX: -1000,
      targetY: -1000,
      isHovered: false,
      ripples: []
    };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.isHovered = true;

      // Add small continuous micro-ripples as cursor moves
      if (Math.random() > 0.4) {
        mouse.ripples.push({
          x: e.clientX,
          y: e.clientY,
          radius: 0,
          maxRadius: 220,
          intensity: 1,
          speed: 4.5
        });
        if (mouse.ripples.length > 8) mouse.ripples.shift();
      }
    };

    const handleClick = (e) => {
      // Big ripple on click / tap
      mouse.ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 0,
        maxRadius: 380,
        intensity: 1.6,
        speed: 6.0
      });
    };

    const handleMouseLeave = () => {
      mouse.isHovered = false;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initGrid();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('click', handleClick);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', handleResize);

    // Color gradient mapping based on position and excitation
    const getDotColor = (nx, ny, excitation, isDark) => {
      const baseProgress = Math.min(Math.max(nx * 0.7 + (1 - ny) * 0.3, 0), 1);
      
      let r, g, b;
      if (baseProgress < 0.33) {
        // Cyan (#06b6d4) to Blue (#3b82f6)
        const f = baseProgress / 0.33;
        r = Math.round(6 + (59 - 6) * f);
        g = Math.round(182 + (130 - 182) * f);
        b = Math.round(212 + (246 - 212) * f);
      } else if (baseProgress < 0.66) {
        // Blue (#3b82f6) to Violet/Pink (#d946ef)
        const f = (baseProgress - 0.33) / 0.33;
        r = Math.round(59 + (217 - 59) * f);
        g = Math.round(130 + (70 - 130) * f);
        b = Math.round(246 + (239 - 246) * f);
      } else {
        // Violet/Pink (#d946ef) to Amber/Orange (#f59e0b)
        const f = (baseProgress - 0.66) / 0.34;
        r = Math.round(217 + (245 - 217) * f);
        g = Math.round(70 + (158 - 70) * f);
        b = Math.round(239 + (11 - 239) * f);
      }

      // Base idle opacity vs excited ripple glow
      const baseAlpha = isDark ? 0.18 : 0.12;
      const finalAlpha = Math.min(baseAlpha + excitation * (isDark ? 0.75 : 0.65), 0.95);

      return `rgba(${r}, ${g}, ${b}, ${finalAlpha})`;
    };

    class MatrixDot {
      constructor(x, y) {
        this.originX = x;
        this.originY = y;
        this.x = x;
        this.y = y;
        this.baseRadius = 1.35;
        this.radius = this.baseRadius;
        this.excitation = 0;
      }

      update(time) {
        // 1. Subtle ambient breathing wave
        const ambientWave = Math.sin(time * 0.0018 + this.originX * 0.012 + this.originY * 0.012) * 1.5;
        let targetY = this.originY + ambientWave;
        let targetRadius = this.baseRadius;
        let totalExcitation = 0;

        // 2. Cursor hover proximity glow
        if (mouse.isHovered) {
          const dx = this.originX - mouse.x;
          const dy = this.originY - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 180;

          if (dist < maxDist) {
            const force = (1 - dist / maxDist);
            const smoothForce = Math.sin(force * (Math.PI / 2));
            targetRadius += smoothForce * 2.6;
            targetY -= smoothForce * 6; // Lift up towards cursor
            totalExcitation += smoothForce * 0.9;
          }
        }

        // 3. Dynamic Ripple Waves (Water Droplet propagation)
        for (let i = 0; i < mouse.ripples.length; i++) {
          const rip = mouse.ripples[i];
          const dx = this.originX - rip.x;
          const dy = this.originY - rip.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const rippleDelta = Math.abs(dist - rip.radius);
          const ringWidth = 45;

          if (rippleDelta < ringWidth) {
            const ringForce = (1 - rippleDelta / ringWidth) * rip.intensity;
            const wave = Math.sin((1 - rippleDelta / ringWidth) * Math.PI) * ringForce;
            targetRadius += wave * 2.8;
            targetY -= wave * 8;
            totalExcitation += wave * 1.2;
          }
        }

        // Lerp physics
        this.y += (targetY - this.y) * 0.15;
        this.radius += (targetRadius - this.radius) * 0.15;
        this.excitation += (totalExcitation - this.excitation) * 0.2;
      }

      draw(isDark) {
        const color = getDotColor(this.originX / width, this.originY / height, this.excitation, isDark);

        ctx.beginPath();
        ctx.arc(this.x, this.y, Math.max(this.radius, 0.5), 0, Math.PI * 2);
        ctx.fillStyle = color;

        if (this.excitation > 0.4 && isDark) {
          ctx.shadowBlur = 8 * this.excitation;
          ctx.shadowColor = color;
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    let dots = [];
    const initGrid = () => {
      dots = [];
      const spacing = 32; // Grid spacing in px

      for (let x = spacing / 2; x < width + spacing; x += spacing) {
        for (let y = spacing / 2; y < height + spacing; y += spacing) {
          dots.push(new MatrixDot(x, y));
        }
      }
    };

    initGrid();

    let startTime = performance.now();
    const render = (currentTime) => {
      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains('dark');
      const time = currentTime - startTime;

      // Mouse lerp
      mouse.x += (mouse.targetX - mouse.x) * 0.12;
      mouse.y += (mouse.targetY - mouse.y) * 0.12;

      // Update & expand ripple waves
      for (let i = mouse.ripples.length - 1; i >= 0; i--) {
        const rip = mouse.ripples[i];
        rip.radius += rip.speed;
        rip.intensity *= 0.965; // Fade out

        if (rip.radius > rip.maxRadius || rip.intensity < 0.02) {
          mouse.ripples.splice(i, 1);
        }
      }

      // Draw all matrix dots
      for (let i = 0; i < dots.length; i++) {
        dots[i].update(time);
        dots[i].draw(isDark);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Interactive Dot Matrix Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full opacity-90 dark:opacity-100 transition-opacity duration-500"
      />
    </div>
  );
};
