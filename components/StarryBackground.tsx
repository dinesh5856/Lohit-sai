import React, { useEffect, useRef } from 'react';

const StarryBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', resize);
    resize();

    // Star configuration
    const stars: { x: number; y: number; radius: number; alpha: number; speed: number }[] = [];
    const numStars = 150;

    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.5,
        alpha: Math.random(),
        speed: 0.005 + Math.random() * 0.01,
      });
    }

    // Meteor configuration
    let meteors: { x: number; y: number; length: number; speed: number; opacity: number }[] = [];
    
    const createMeteor = () => {
      // Meteors fall roughly from top-right to bottom-left or top to bottom
      // We start them above the view or to the right
      const startX = Math.random() * width;
      const startY = -50;
      
      meteors.push({
        x: startX,
        y: startY,
        length: 50 + Math.random() * 100,
        speed: 4 + Math.random() * 5,
        opacity: 0.8,
      });
    };

    let animationFrameId: number;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Draw static background
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      // Draw Stars
      stars.forEach((star) => {
        star.alpha += star.speed;
        if (star.alpha > 1 || star.alpha < 0.2) {
          star.speed = -star.speed;
        }
        
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.abs(star.alpha)})`;
        ctx.shadowBlur = 4;
        ctx.shadowColor = "white";
        ctx.fill();
      });

      // Manage Meteors (Rare occurrences)
      if (Math.random() < 0.005) { // Adjust frequency here
        createMeteor();
      }

      meteors.forEach((meteor, index) => {
        meteor.x -= meteor.speed * 0.5; // Slight left angle
        meteor.y += meteor.speed;
        meteor.opacity -= 0.01;

        if (meteor.opacity <= 0) {
          meteors.splice(index, 1);
          return;
        }

        const gradient = ctx.createLinearGradient(meteor.x, meteor.y, meteor.x + meteor.length * 0.5, meteor.y - meteor.length);
        gradient.addColorStop(0, `rgba(255, 192, 203, ${meteor.opacity})`); // Pinkish tail
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.beginPath();
        ctx.moveTo(meteor.x, meteor.y);
        ctx.lineTo(meteor.x + meteor.length * 0.5, meteor.y - meteor.length);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full z-0 pointer-events-none"
    />
  );
};

export default StarryBackground;
