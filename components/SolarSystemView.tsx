import React, { useState, useMemo } from 'react';
import { PLANETS, SUN_DATA } from '../constants';
import { PlanetData } from '../types';
import { X, Thermometer, Ruler, Beaker, Lightbulb } from 'lucide-react';

interface SolarSystemViewProps {
  onObjectClick: (name: string, type: 'planet' | 'star') => void;
}

const SolarSystemView: React.FC<SolarSystemViewProps> = ({ onObjectClick }) => {
  const [hoveredPlanet, setHoveredPlanet] = useState<string | null>(null);
  const [activePlanetId, setActivePlanetId] = useState<string | null>(null);

  // Center coordinates for the SVG
  const centerX = 600;
  const centerY = 600;

  // Get the data object for the currently active planet/sun
  const activeData = useMemo(() => {
    if (activePlanetId === 'sun') return SUN_DATA;
    return PLANETS.find(p => p.id === activePlanetId);
  }, [activePlanetId]);

  const handlePlanetClick = (e: React.MouseEvent, planet: PlanetData) => {
    e.stopPropagation(); // Prevent closing the card
    setActivePlanetId(planet.id);
    onObjectClick(planet.name, 'planet');
  };

  const handleSunClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent closing the card
    setActivePlanetId('sun');
    onObjectClick('太阳', 'star');
  }

  const handleBackgroundClick = () => {
      setActivePlanetId(null);
  }

  // Helper to render planet details
  const renderPlanetBody = (planet: PlanetData) => {
    switch (planet.id) {
      case 'saturn':
        return (
          <g>
             {/* Ring - back part */}
             <ellipse rx={planet.size * 2.2} ry={planet.size * 0.6} fill="none" stroke="#cdb47e" strokeWidth="6" strokeOpacity="0.6" transform="rotate(-20)" />
             <circle r={planet.size} fill={planet.color} />
             {/* Ring - front part (simulated with arc or just simple for top-down) */}
             <path d={`M -${planet.size} 0 A ${planet.size} ${planet.size} 0 0 0 ${planet.size} 0`} fill="none" stroke={planet.color} strokeWidth="0" /> 
             <circle r={planet.size} fill="url(#saturnGradient)" />
             <ellipse rx={planet.size * 2.2} ry={planet.size * 0.6} fill="none" stroke="#eebb66" strokeWidth="2" transform="rotate(-20)" />
          </g>
        );
      case 'jupiter':
        return (
          <g>
            <circle r={planet.size} fill={planet.color} />
            {/* Stripes */}
            <rect x={-planet.size} y={-planet.size * 0.5} width={planet.size * 2} height={planet.size * 0.2} fill="#cca352" clipPath="url(#jupiterClip)" />
            <rect x={-planet.size} y={planet.size * 0.1} width={planet.size * 2} height={planet.size * 0.25} fill="#b08040" clipPath="url(#jupiterClip)" />
            <defs>
                <clipPath id="jupiterClip">
                    <circle r={planet.size} />
                </clipPath>
            </defs>
          </g>
        );
      case 'earth':
        return (
           <g>
             <circle r={planet.size} fill="#1a45ba" />
             {/* Simple land masses */}
             <path d={`M -${planet.size*0.6} -${planet.size*0.4} Q 0 -${planet.size} ${planet.size*0.6} -${planet.size*0.2} T ${planet.size*0.2} ${planet.size*0.5} Z`} fill="#2d8f38" opacity="0.8" />
             <circle r={planet.size} fill="url(#sphereHighlight)" opacity="0.3" />
           </g>
        );
      case 'mars':
        return (
            <g>
                <circle r={planet.size} fill="#d14a28" />
                <circle r={planet.size * 0.3} cx={planet.size*0.4} cy={-planet.size*0.3} fill="#b5381b" filter="blur(1px)" />
            </g>
        )
      default:
        return (
          <g>
             <circle r={planet.size} fill={planet.color} />
             <circle r={planet.size} fill="url(#sphereHighlight)" opacity="0.3" />
          </g>
        );
    }
  }

  return (
    <div 
        className="w-full h-full flex items-center justify-center bg-black relative overflow-hidden cursor-default"
        onClick={handleBackgroundClick}
    >
       {/* Background Stars */}
       <div className="absolute inset-0 opacity-50 pointer-events-none">
         {[...Array(100)].map((_, i) => (
           <div
             key={i}
             className="absolute bg-white rounded-full"
             style={{
               width: Math.random() * 2 + 'px',
               height: Math.random() * 2 + 'px',
               top: Math.random() * 100 + '%',
               left: Math.random() * 100 + '%',
               opacity: Math.random(),
             }}
           />
         ))}
       </div>

      <svg 
        viewBox="0 0 1200 1200" 
        className="w-full h-full max-w-[90vh] max-h-[90vh]"
        style={{ transform: 'scale(1)' }}
      >
        <defs>
          <radialGradient id="sunGradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
            <stop offset="0%" stopColor="#fff700" stopOpacity="1" />
            <stop offset="70%" stopColor="#ffaa00" stopOpacity="1" />
            <stop offset="100%" stopColor="#ff5500" stopOpacity="0.8" />
          </radialGradient>
          
          <radialGradient id="sphereHighlight" cx="30%" cy="30%" r="70%">
             <stop offset="0%" stopColor="white" stopOpacity="0.9" />
             <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="saturnGradient" cx="50%" cy="50%" r="50%">
             <stop offset="0%" stopColor="#f4d08d" />
             <stop offset="100%" stopColor="#d8b764" />
          </radialGradient>

          <filter id="glow">
            <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
            <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          
          <filter id="sunGlow">
             <feGaussianBlur stdDeviation="5" result="blur" />
             <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Orbits */}
        {PLANETS.map((planet) => (
          <circle
            key={`orbit-${planet.id}`}
            cx={centerX}
            cy={centerY}
            r={planet.distance}
            fill="none"
            stroke="rgba(255, 255, 255, 0.15)"
            strokeWidth="1"
            className="pointer-events-none"
          />
        ))}

        {/* Asteroid Belt (Approximate) */}
        <circle
          cx={centerX}
          cy={centerY}
          r={205}
          fill="none"
          stroke="rgba(150, 150, 150, 0.3)"
          strokeWidth="15"
          strokeDasharray="1 4"
          className="animate-spin-slow"
          style={{ animationDuration: '120s' }}
        />

        {/* Sun */}
        <g onClick={handleSunClick} className="cursor-pointer group">
            {/* Selection Highlight for Sun */}
            <circle
                cx={centerX}
                cy={centerY}
                r={48}
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="4 4"
                className={`transition-opacity duration-300 ${activePlanetId === 'sun' ? 'opacity-100 animate-pulse' : 'opacity-0 group-hover:opacity-50'}`}
            />
            <circle
                cx={centerX}
                cy={centerY}
                r={40}
                fill="url(#sunGradient)"
                filter="url(#glow)"
                className="transition-all duration-300"
            />
            <text
                x={centerX}
                y={centerY + 5}
                textAnchor="middle"
                fill="#880000"
                fontSize="12"
                fontWeight="bold"
                className="pointer-events-none select-none"
            >
                太阳
            </text>
        </g>

        {/* Planets */}
        {PLANETS.map((planet) => (
          <g key={planet.id}>
            <g
              style={{
                transformOrigin: `${centerX}px ${centerY}px`,
                animation: `orbit ${planet.speed}s linear infinite reverse`, // Reverse = Counter-Clockwise (CCW)
              }}
            >
              <g 
                transform={`translate(${centerX + planet.distance}, ${centerY})`}
                className="cursor-pointer group"
                onClick={(e) => handlePlanetClick(e, planet)}
                onMouseEnter={() => setHoveredPlanet(planet.name)}
                onMouseLeave={() => setHoveredPlanet(null)}
              >
                {/* Hit Area */}
                <circle r={Math.max(planet.size, 20)} fill="transparent" />
                
                {/* Planet Visuals */}
                {renderPlanetBody(planet)}
                
                {/* Selection Ring */}
                {activePlanetId === planet.id && (
                    <circle r={planet.size + 8} fill="none" stroke="white" strokeWidth="1.5" strokeDasharray="3 3" className="animate-spin-slow" />
                )}

                {/* Planet Label - Counter Rotated to stay upright */}
                {/* If parent rotates CCW (-360deg), child must rotate CW (+360deg) to stay upright. 'normal' orbit is CW. */}
                <g style={{ 
                    animation: `orbit ${planet.speed}s linear infinite`,
                    transformBox: 'fill-box',
                    transformOrigin: 'center' 
                }}>
                    <text
                    y={planet.size + 20}
                    textAnchor="middle"
                    fill="white"
                    fontSize="14"
                    fontWeight="bold"
                    className={`transition-opacity duration-300 select-none ${hoveredPlanet === planet.name || activePlanetId === planet.id ? 'opacity-100' : 'opacity-0'}`}
                    style={{ textShadow: '0 2px 4px black' }}
                    >
                    {planet.name}
                    </text>
                </g>
              </g>
            </g>
          </g>
        ))}
      </svg>
      
      {/* Planet Details Card */}
      {activeData && (
        <div 
            className="absolute bottom-20 right-4 md:bottom-8 md:right-8 w-72 bg-slate-900/95 border border-slate-600 rounded-xl shadow-2xl backdrop-blur-md overflow-hidden z-20 transition-all duration-300 animate-[fadeIn_0.3s_ease-out]"
            onClick={(e) => e.stopPropagation()} 
        >
            {/* Header */}
            <div className="relative h-24 overflow-hidden">
                <div 
                    className="absolute inset-0 opacity-50" 
                    style={{ background: `linear-gradient(to bottom right, ${activeData.color}, black)` }} 
                />
                <div className="absolute bottom-0 left-0 p-4 w-full bg-gradient-to-t from-slate-900 to-transparent">
                    <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                        {activeData.name}
                    </h2>
                </div>
                <button 
                    onClick={() => setActivePlanetId(null)}
                    className="absolute top-2 right-2 p-1 bg-black/30 hover:bg-black/50 rounded-full text-white/80 hover:text-white transition-colors"
                >
                    <X size={18} />
                </button>
            </div>
            
            {/* Content */}
            <div className="p-4 space-y-3 text-sm text-slate-200">
                <p className="text-slate-300 italic mb-3">{activeData.description}</p>
                
                <div className="space-y-2">
                    <div className="flex items-center gap-2">
                        <Ruler size={16} className="text-blue-400 shrink-0" />
                        <span className="text-slate-400">距离太阳:</span>
                        <span className="font-mono">{activeData.realDistance}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Thermometer size={16} className="text-red-400 shrink-0" />
                        <span className="text-slate-400">表面温度:</span>
                        <span className="font-mono">{activeData.temperature}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Beaker size={16} className="text-green-400 shrink-0" />
                        <span className="text-slate-400">主要成分:</span>
                        <span>{activeData.composition}</span>
                    </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-700">
                    <div className="flex gap-2">
                        <Lightbulb size={18} className="text-yellow-400 shrink-0 mt-0.5" />
                        <div>
                            <span className="text-xs font-bold text-yellow-400 uppercase tracking-wider block mb-1">冷知识</span>
                            <p className="text-xs leading-relaxed text-slate-300">
                                {activeData.funFact}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      )}

      {!activeData && (
        <div className="absolute bottom-4 left-4 text-gray-400 text-sm max-w-xs bg-black/60 p-2 rounded backdrop-blur-sm z-10 pointer-events-none">
            <p>提示: 点击星球可以查看详细档案。点击空白处关闭。</p>
        </div>
      )}
    </div>
  );
};

export default SolarSystemView;