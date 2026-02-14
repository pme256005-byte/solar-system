
import React, { useState } from 'react';
import SolarSystem from './components/SolarSystem';
import Starfield from './components/Starfield';
import { Pause, Play } from 'lucide-react';

const App: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className="relative w-screen h-screen bg-black text-white overflow-hidden flex flex-col items-center">
      <Starfield />

      {/* Header */}
      <header className="absolute top-0 left-0 w-full p-6 z-50 flex justify-between items-start pointer-events-none">
        <div className="pointer-events-auto p-10">
          <h1 className="text-3xl font-bold  tracking-tighter bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            CELESTIAL VOYAGER
          </h1>
          <p className="text-xs text-white/40 uppercase tracking-[0.2em]">Solar System Animation</p>
        </div>
        
        <div className="flex gap-4 p-10 pointer-events-auto">
          <button 
            onClick={() => setIsPaused(!isPaused)}
            className="p-3 bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 rounded-full transition-all group"
            title={isPaused ? "Play" : "Pause"}
          >
            {isPaused ? <Play size={20} className="fill-current" /> : <Pause size={20} className="fill-current" />}
          </button>
        </div>
      </header>

      {/* Solar System Canvas */}
      <main className="flex-1 w-full flex items-center justify-center">
        <SolarSystem isPaused={isPaused} />
      </main>
    </div>
  );
};

export default App;
