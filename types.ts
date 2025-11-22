export enum LearningStage {
  INTRO = 'INTRO',
  SOLAR_SYSTEM = 'SOLAR_SYSTEM',
  MILKY_WAY = 'MILKY_WAY',
  SUMMARY = 'SUMMARY'
}

export interface PlanetData {
  id: string;
  name: string;
  color: string;
  size: number; // Relative size for visualization
  distance: number; // Relative distance from sun
  speed: number; // Orbit speed (seconds for one revolution)
  description: string;
  // New fields for detail card
  realDistance: string;
  temperature: string;
  composition: string;
  funFact: string;
}

export interface ConstellationData {
  id: string;
  name: string;
  description: string;
  stars: { x: number; y: number }[];
  lines: [number, number][]; // Indices of stars to connect
}

export interface ChatMessage {
  role: 'user' | 'model' | 'system';
  text: string;
  isTyping?: boolean;
}

export interface CelestialBody {
  name: string;
  type: 'star' | 'planet' | 'galaxy' | 'other';
  description: string;
}