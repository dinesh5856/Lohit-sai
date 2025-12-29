import React, { useEffect, useState } from 'react';

const TreeStage: React.FC = () => {
  const [growState, setGrowState] = useState(0); // 0: void, 1: ground, 2: trunk, 3: branches, 4: leaves, 5: text

  useEffect(() => {
    const timeouts: ReturnType<typeof setTimeout>[] = [];

    // Cinematic Timing Sequence
    timeouts.push(setTimeout(() => setGrowState(1), 100));  // Ground Rise
    timeouts.push(setTimeout(() => setGrowState(2), 1500)); // Trunk Growth
    timeouts.push(setTimeout(() => setGrowState(3), 3000)); // Branch Extension
    timeouts.push(setTimeout(() => setGrowState(4), 4500)); // Leaf Bloom
    timeouts.push(setTimeout(() => setGrowState(5), 6500)); // Text Reveal

    return () => timeouts.forEach(clearTimeout);
  }, []);

  // Leaf Configuration: Strictly attached to branch paths
  // Coordinates match the SVG path endpoints and midpoints defined below
  const leaves = [
    // Top Branch Leaves
    { x: 200, y: 100, scale: 1.0, delay: '0.2s', rot: 0 },   // Tip
    { x: 195, y: 150, scale: 0.8, delay: '1.5s', rot: -10 }, // Mid
    
    // Top-Left Split Leaves
    { x: 140, y: 140, scale: 0.9, delay: '0.5s', rot: -20 }, // Tip
    { x: 170, y: 180, scale: 0.7, delay: '2.1s', rot: -15 }, // Mid

    // Right High Branch Leaves
    { x: 280, y: 180, scale: 1.1, delay: '0.8s', rot: 15 },  // Tip
    { x: 240, y: 210, scale: 0.8, delay: '1.2s', rot: 10 },  // Mid

    // Left Low Branch Leaves
    { x: 100, y: 260, scale: 1.0, delay: '1.0s', rot: -25 }, // Tip
    { x: 150, y: 290, scale: 0.7, delay: '2.5s', rot: -10 }, // Mid
    
    // Tiny decorative buds near trunk
    { x: 215, y: 320, scale: 0.5, delay: '3.0s', rot: 5 },
  ];

  return (
    <div className="absolute inset-0 z-10 w-full h-full pointer-events-none font-serif">
      
      {/* 1. Ground (Rising Hill) - Deep Pink/Black Gradient */}
      <div 
        className={`absolute bottom-0 left-0 w-full transition-transform duration-[2000ms] ease-cubic ${
            growState >= 1 ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <svg viewBox="0 0 1440 320" className="w-full h-auto block opacity-100" preserveAspectRatio="none">
           <defs>
             <linearGradient id="groundGradient" x1="0" y1="0" x2="0" y2="1">
               <stop offset="0%" stopColor="#831843" /> {/* Pink-900 */}
               <stop offset="100%" stopColor="#000000" />
             </linearGradient>
           </defs>
           <path fill="url(#groundGradient)" d="M0,224L80,213.3C160,203,320,181,480,181.3C640,181,800,203,960,213.3C1120,224,1280,224,1360,224L1440,224L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"></path>
        </svg>
      </div>

      {/* 2. The Love Tree (SVG) */}
      <div className="absolute bottom-[5%] left-0 md:left-[5%] w-[400px] h-[600px] z-20">
        <svg className="w-full h-full overflow-visible" viewBox="0 0 400 600">
            <g transform="translate(0, 50)"> {/* Shift down slightly */}
                
                {/* TRUNK & BRANCHES */}
                {/* Color: Dusty Rose/Deep Pink (No Brown) */}
                <g 
                    stroke="#9d174d" 
                    fill="none" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                    className="filter drop-shadow-lg"
                >
                    {/* Main Trunk: Wide base, tapering up. Uses a thick stroke that mimics a natural trunk */}
                    <path 
                        d="M200 550 C 200 450, 220 350, 200 250" 
                        strokeWidth="14"
                        className={`transition-all duration-[3000ms] ease-out ${growState >= 2 ? 'draw-active' : 'draw-inactive'}`}
                        style={{ strokeDasharray: 400 }}
                    />
                    
                    {/* Branch: Left Low */}
                    <path 
                        d="M200 380 Q 150 350 100 260" 
                        strokeWidth="8"
                        className={`transition-all duration-[2000ms] delay-500 ease-out ${growState >= 3 ? 'draw-active' : 'draw-inactive'}`}
                        style={{ strokeDasharray: 200 }}
                    />

                    {/* Branch: Right Mid */}
                    <path 
                        d="M210 320 Q 250 280 280 180" 
                        strokeWidth="8"
                        className={`transition-all duration-[2000ms] delay-700 ease-out ${growState >= 3 ? 'draw-active' : 'draw-inactive'}`}
                        style={{ strokeDasharray: 200 }}
                    />

                     {/* Branch: Top Center Extension */}
                    <path 
                        d="M200 250 Q 190 180 200 100" 
                        strokeWidth="6"
                        className={`transition-all duration-[2000ms] delay-1000 ease-out ${growState >= 3 ? 'draw-active' : 'draw-inactive'}`}
                        style={{ strokeDasharray: 200 }}
                    />

                    {/* Branch: Top Left Split */}
                    <path 
                        d="M200 220 Q 160 180 140 140" 
                        strokeWidth="5"
                        className={`transition-all duration-[2000ms] delay-1200 ease-out ${growState >= 3 ? 'draw-active' : 'draw-inactive'}`}
                        style={{ strokeDasharray: 200 }}
                    />
                </g>

                {/* LEAVES (HEARTS) */}
                <g className={`transition-opacity duration-[2000ms] ease-in-out ${growState >= 4 ? 'opacity-100' : 'opacity-0'}`}>
                    {leaves.map((leaf, i) => (
                        <g 
                            key={i} 
                            transform={`translate(${leaf.x}, ${leaf.y}) scale(${leaf.scale}) rotate(${leaf.rot})`}
                            style={{ 
                                animation: `breeze 4s ease-in-out infinite alternate ${leaf.delay}`,
                                transformOrigin: 'bottom center'
                            }}
                        >
                            {/* Heart Shape */}
                            <path 
                                d="M0 8 C -8 0 -12 -5 -12 -10 C -12 -16 -8 -19 -4 -19 C -1 -19 1 -17 3 -14 C 5 -17 7 -19 10 -19 C 14 -19 18 -16 18 -10 C 18 -5 14 0 6 8 L 3 11 L 0 8 Z"
                                fill={i % 2 === 0 ? "#fbcfe8" : "#f472b6"} // Mix of pink-200 and pink-400
                                transform="translate(-3, -11) scale(0.8)" // Center align the tip to the coordinate
                                className="drop-shadow-[0_0_8px_rgba(236,72,153,0.6)]"
                            />
                        </g>
                    ))}
                </g>
            </g>
        </svg>
      </div>

      {/* 3. Poetic Text (Right Side Balanced) */}
      <div 
        className={`absolute top-[25%] right-[5%] md:right-[10%] w-[90%] md:w-[50%] text-right z-30 transition-all duration-[3000ms] ease-out ${
            growState >= 5 ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-10 blur-sm'
        }`}
      >
        <div className="space-y-8 flex flex-col items-end">
            <p className="text-2xl md:text-3xl text-pink-200 font-light italic opacity-80 leading-relaxed" 
               style={{ textShadow: '0 0 10px rgba(0,0,0,0.5)' }}>
                I don’t promise perfection…<br/>
                I promise effort.
            </p>
            
            <div className={`h-[1px] bg-gradient-to-l from-pink-400 to-transparent transition-all duration-[2000ms] ${growState >= 5 ? 'w-32 opacity-60' : 'w-0 opacity-0'}`}></div>
            
            <div className="space-y-3">
                <h1 className="text-4xl md:text-6xl font-normal text-pink-50 tracking-wide drop-shadow-xl font-serif">
                    Happy Birthday Junnu
                </h1>
                <p className="text-xl md:text-2xl text-pink-300 font-light mt-2 opacity-90">
                    the only bug I never want to fix ❤️
                </p>
            </div>
        </div>
      </div>

      {/* Styles & Animations */}
      <style>{`
        .draw-inactive {
            stroke-dashoffset: 400; /* Must cover max path length */
        }
        .draw-active {
            stroke-dashoffset: 0;
        }
        .ease-cubic {
            transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
        }
        @keyframes breeze {
            0% { transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(calc(var(--tw-rotate) - 3deg)) scale(var(--tw-scale-x)); }
            100% { transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(calc(var(--tw-rotate) + 5deg)) scale(var(--tw-scale-x)); }
        }
      `}</style>
    </div>
  );
};

export default TreeStage;
