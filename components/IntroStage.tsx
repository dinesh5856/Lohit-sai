import React, { useState } from 'react';

interface IntroStageProps {
  onComplete: () => void;
}

const IntroStage: React.FC<IntroStageProps> = ({ onComplete }) => {
  const [fadingOut, setFadingOut] = useState(false);

  const handleClick = () => {
    setFadingOut(true);
    setTimeout(onComplete, 1500); // Wait for transition
  };

  return (
    <div
      className={`absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-1500 ease-in-out ${
        fadingOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <button
        onClick={handleClick}
        className="group flex items-center space-x-3 text-pink-200 hover:text-pink-100 transition-colors duration-500 cursor-pointer outline-none bg-transparent border-none"
      >
        <span className="text-2xl md:text-3xl tracking-widest font-light opacity-80 group-hover:opacity-100 transition-opacity">
          OK
        </span>
        <svg
          className="w-5 h-5 md:w-6 md:h-6 text-pink-400 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 ease-in-out"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </button>
    </div>
  );
};

export default IntroStage;
