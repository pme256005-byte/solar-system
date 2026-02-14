
import { PlanetData } from './types';

export const PLANETS: PlanetData[] = [
  {
    id: 'mercury',
    name: 'Mercury',
    color: '#9CA3AF',
    size: 6,
    distance: 60,
    orbitDuration: 4,
    description: 'The smallest and innermost planet.'
  },
  {
    id: 'venus',
    name: 'Venus',
    color: '#FBBF24',
    size: 10,
    distance: 90,
    orbitDuration: 8,
    description: 'The hottest planet in our solar system.'
  },
  {
    id: 'earth',
    name: 'Earth',
    color: '#3B82F6',
    size: 11,
    distance: 125,
    orbitDuration: 12,
    description: 'Our home, the blue marble.'
  },
  {
    id: 'mars',
    name: 'Mars',
    color: '#EF4444',
    size: 8,
    distance: 160,
    orbitDuration: 18,
    description: 'The Red Planet.'
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    color: '#F97316',
    size: 24,
    distance: 210,
    orbitDuration: 30,
    description: 'The largest planet in the Solar System.'
  },
  {
    id: 'saturn',
    name: 'Saturn',
    color: '#FDE047',
    size: 20,
    distance: 270,
    orbitDuration: 45,
    hasRings: true,
    description: 'Famed for its spectacular ring system.'
  },
  {
    id: 'uranus',
    name: 'Uranus',
    color: '#A5F3FC',
    size: 15,
    distance: 330,
    orbitDuration: 65,
    description: 'An ice giant with a tilted axis.'
  },
  {
    id: 'neptune',
    name: 'Neptune',
    color: '#1E40AF',
    size: 15,
    distance: 380,
    orbitDuration: 80,
    description: 'The most distant planet.'
  }
];
