
import React from 'react';
import { PLANETS } from '../constants';

interface SolarSystemProps {
  isPaused: boolean;
}

const SolarSystem: React.FC<SolarSystemProps> = ({ isPaused }) => {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      <div className="relative w-[1000px] h-[1000px] flex items-center justify-center">
        {/* Sun */}
        <div 
          className="absolute z-10 w-20 h-20 rounded-full bg-yellow-400 shadow-[0_0_80px_rgba(251,191,36,0.8)] flex items-center justify-center"
        >
          <div className="absolute w-full h-full rounded-full bg-yellow-300 animate-pulse opacity-50" />
        </div>

        {/* Planets and Orbits */}
        {PLANETS.map((planet) => (
          <div key={planet.id} className="absolute flex items-center justify-center">
            {/* Orbit Path */}
            <div 
              className="border border-white/10 rounded-full"
              style={{ 
                width: planet.distance * 2, 
                height: planet.distance * 2 
              }}
            />
            
            {/* Planet Container (Orbit Animation) */}
            <div 
              className={`absolute flex items-center justify-center orbit-animation ${isPaused ? '[animation-play-state:paused]' : ''}`}
              style={{ 
                width: planet.distance * 2, 
                height: planet.distance * 2,
                animationDuration: `${planet.orbitDuration}s`
              }}
            >
              <div 
                className="absolute"
                style={{ 
                  left: `calc(100% - ${planet.size / 2}px)`,
                  width: planet.size, 
                  height: planet.size,
                  backgroundColor: planet.color,
                  borderRadius: '50%',
                  boxShadow: `0 0 15px ${planet.color}88`,
                  transform: 'translateX(-50%)'
                }}
              >
                {/* Saturn's Rings */}
                {planet.hasRings && (
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180%] h-[40%] border-[2px] border-yellow-200/40 rounded-[50%] rotate-[25deg]" />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SolarSystem;
