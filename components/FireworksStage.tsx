import React, { useEffect, useRef, useState } from 'react';

interface FireworksStageProps {
  onComplete: () => void;
}

const FireworksStage: React.FC<FireworksStageProps> = ({ onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [showSeed, setShowSeed] = useState(false);
  const [seedDropped, setSeedDropped] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    const particles: { 
      x: number; y: number; 
      vx: number; vy: number; 
      alpha: number; color: string; 
      size: number; decay: number 
    }[] = [];

    // Create explosion
    const particleCount = 200;
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 6 + 2;
      const pinkShade = Math.random() > 0.5 ? '#ec4899' : '#fbcfe8'; // Pink-500 or Pink-200
      
      particles.push({
        x: centerX,
        y: centerY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color: pinkShade,
        size: Math.random() * 2 + 1,
        decay: Math.random() * 0.015 + 0.005
      });
    }

    let animationId: number;
    let frameCount = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      let activeParticles = 0;

      particles.forEach(p => {
        if (p.alpha <= 0) return;
        activeParticles++;

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05; // Gravity
        p.vx *= 0.98; // Air resistance
        p.vy *= 0.98;
        p.alpha -= p.decay;

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      frameCount++;
      
      // Trigger seed appearance when fireworks fade enough
      if (frameCount > 100 && !showSeed) {
        setShowSeed(true);
      }

      if (activeParticles > 0) {
        animationId = requestAnimationFrame(render);
      }
    };

    render();

    return () => cancelAnimationFrame(animationId);
  }, []);

  useEffect(() => {
    if (showSeed) {
        // Start dropping the seed after a brief moment
        const timer = setTimeout(() => {
            setSeedDropped(true);
            // Transition to Tree stage after seed falls
            setTimeout(onComplete, 2000); // 2s fall duration
        }, 500);
        return () => clearTimeout(timer);
    }
  }, [showSeed, onComplete]);

  return (
    <div className="absolute inset-0 z-20 pointer-events-none">
      <canvas ref={canvasRef} className="absolute inset-0" />
      
      {/* The Seed */}
      <div 
        className={`absolute left-1/2 transform -translate-x-1/2 z-30 transition-all duration-[2000ms] ease-in ${
            showSeed ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
            top: seedDropped ? '85%' : '50%', // Falls to ground level
            transitionTimingFunction: 'cubic-bezier(0.5, 0, 1, 1)' // Gravity acceleration approximation
        }}
      >
        <svg
          className="w-4 h-4 text-pink-300 fill-current drop-shadow-[0_0_8px_rgba(252,165,165,0.8)]"
          viewBox="0 0 24 24"
        >
           <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </div>
    </div>
  );
};

export default FireworksStage;
