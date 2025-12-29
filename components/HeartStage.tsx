import React, { useState } from 'react';

interface HeartStageProps {
  onComplete: () => void;
}

const HeartStage: React.FC<HeartStageProps> = ({ onComplete }) => {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    if (clicked) return;
    setClicked(true);
    // Slight delay to allow a scale-up or sound effect if we had one
    setTimeout(onComplete, 300); 
  };

  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center">
      {/* Heart Container */}
      <div 
        className={`cursor-pointer transform transition-all duration-300 ${clicked ? 'scale-150 opacity-0' : 'scale-100 opacity-100'}`}
        onClick={handleClick}
        style={{ animation: clicked ? 'none' : 'breathing 3s ease-in-out infinite' }}
      >
        <svg
          className="w-24 h-24 md:w-32 md:h-32 text-pink-500 drop-shadow-2xl filter blur-[0.5px]"
          fill="currentColor"
          viewBox="0 0 24 24"
          style={{ filter: 'drop-shadow(0 0 15px rgba(236, 72, 153, 0.6))' }}
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </div>

      {/* Text below heart */}
      <div 
        className={`mt-12 text-pink-200 text-lg md:text-xl font-light tracking-widest transition-opacity duration-1000 delay-1000 ${clicked ? 'opacity-0' : 'opacity-0 animate-fade-in'}`}
        style={{ animation: 'fadeInUp 2s ease-out forwards 0.5s' }}
      >
        Every beat… is you.
      </div>

      <style>{`
        @keyframes breathing {
          0% { transform: scale(1); }
          50% { transform: scale(1.1); filter: drop-shadow(0 0 25px rgba(236, 72, 153, 0.8)); }
          100% { transform: scale(1); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default HeartStage;
