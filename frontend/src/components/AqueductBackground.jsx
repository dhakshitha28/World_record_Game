import React, { useEffect, useRef } from 'react';

export default function AqueductBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId = 0;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      time += 0.016;
      const { width, height } = canvas;

      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, '#020814');
      grad.addColorStop(0.55, '#071a36');
      grad.addColorStop(1, '#030b1a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Animated braided delta aqueduct ribbons
      for (let r = 0; r < 5; r++) {
        const baseY = height * (0.25 + r * 0.13);
        ctx.beginPath();
        ctx.strokeStyle =
          r % 2 === 0 ? 'rgba(34, 211, 238, 0.14)' : 'rgba(56, 189, 248, 0.1)';
        ctx.lineWidth = 22 + r * 4;
        for (let x = 0; x <= width; x += 24) {
          const y =
            baseY +
            Math.sin(x * 0.005 + time * (0.8 + r * 0.15) + r) * 34 +
            Math.cos(x * 0.0025 - time * 0.6) * 18;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Crisp electric flow streak
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(103, 232, 249, 0.25)';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([28, 38]);
        ctx.lineDashOffset = -time * (80 + r * 18);
        for (let x = 0; x <= width; x += 24) {
          const y =
            baseY +
            Math.sin(x * 0.005 + time * (0.8 + r * 0.15) + r) * 34 +
            Math.cos(x * 0.0025 - time * 0.6) * 18;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Faint rotating gyroscope rings watermark
      const gx = width * 0.5;
      const gy = height * 0.5;
      ctx.save();
      ctx.translate(gx, gy);
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.09)';
      ctx.lineWidth = 2;
      ctx.rotate(time * 0.25);
      ctx.beginPath();
      ctx.arc(0, 0, Math.min(width, height) * 0.34, 0, Math.PI * 2);
      ctx.stroke();
      ctx.rotate(-time * 0.55);
      ctx.beginPath();
      ctx.ellipse(0, 0, Math.min(width, height) * 0.26, Math.min(width, height) * 0.15, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
