import React, { useEffect, useState } from 'react';

interface CodeStageProps {
  onComplete: () => void;
}

const lines = [
  "Initializing Heart.exe",
  "Loading Memories...",
  "YouFound = true",
  "LoveLevel = ∞"
];

const CodeStage: React.FC<CodeStageProps> = ({ onComplete }) => {
  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    if (currentLineIndex >= lines.length) {
      // All lines shown, wait then transition
      const timeout = setTimeout(() => {
        setFadingOut(true);
        setTimeout(onComplete, 1500);
      }, 2000);
      return () => clearTimeout(timeout);
    }

    const currentText = lines[currentLineIndex];
    let charIndex = 0;
    
    // Typing effect for the current line
    const typeInterval = setInterval(() => {
      charIndex++;
      setVisibleLines(prev => {
        const newLines = [...prev];
        if (newLines.length <= currentLineIndex) {
          newLines.push(currentText.slice(0, charIndex));
        } else {
          newLines[currentLineIndex] = currentText.slice(0, charIndex);
        }
        return newLines;
      });

      if (charIndex >= currentText.length) {
        clearInterval(typeInterval);
        // Wait before starting next line (breathing pause)
        setTimeout(() => {
          setCurrentLineIndex(prev => prev + 1);
        }, 800);
      }
    }, 60); // Slow typing speed

    return () => clearInterval(typeInterval);
  }, [currentLineIndex, onComplete]);

  return (
    <div className={`absolute inset-0 z-10 flex flex-col items-center justify-center transition-opacity duration-1500 ${fadingOut ? 'opacity-0' : 'opacity-100'}`}>
      <div className="flex flex-col items-center space-y-4">
        {visibleLines.map((line, idx) => (
          <p 
            key={idx} 
            className="text-xl md:text-2xl text-pink-300 font-light tracking-wide opacity-90"
            style={{ textShadow: '0 0 10px rgba(249, 168, 212, 0.3)' }}
          >
            {line}
          </p>
        ))}
      </div>
    </div>
  );
};

export default CodeStage;
