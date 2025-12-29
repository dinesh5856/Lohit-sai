import React, { useState } from 'react';
import StarryBackground from './components/StarryBackground';
import IntroStage from './components/IntroStage';
import CodeStage from './components/CodeStage';
import HeartStage from './components/HeartStage';
import FireworksStage from './components/FireworksStage';
import TreeStage from './components/TreeStage';
import { Scene } from './types';

const App: React.FC = () => {
  const [scene, setScene] = useState<Scene>(Scene.INTRO);

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden font-serif selection:bg-pink-900 selection:text-white">
      {/* Persistent Background */}
      <StarryBackground />

      {/* Scene Manager */}
      <main className="relative z-10 w-full h-full">
        {scene === Scene.INTRO && (
          <IntroStage onComplete={() => setScene(Scene.CODE)} />
        )}

        {scene === Scene.CODE && (
          <CodeStage onComplete={() => setScene(Scene.HEART)} />
        )}

        {scene === Scene.HEART && (
          <HeartStage onComplete={() => setScene(Scene.FIREWORKS)} />
        )}

        {/* Fireworks transitions automatically into seed fall, but we keep it rendered while Tree starts? 
            Actually, let's have Fireworks handle the visual seed drop, then switch to Tree 
            once the seed hits the 'ground' logic.
        */}
        {scene === Scene.FIREWORKS && (
          <FireworksStage onComplete={() => setScene(Scene.TREE)} />
        )}

        {scene === Scene.TREE && (
          <TreeStage />
        )}
      </main>
    </div>
  );
};

export default App;
