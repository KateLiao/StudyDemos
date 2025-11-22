import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Star } from 'lucide-react';
import { CONSTELLATIONS } from '../constants';

interface GalaxyViewProps {
  onLearnMore: () => void;
}

const GalaxyView: React.FC<GalaxyViewProps> = ({ onLearnMore }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedConstellationId, setSelectedConstellationId] = useState<string | null>(null);

  const selectedConstellation = selectedConstellationId 
    ? CONSTELLATIONS.find(c => c.id === selectedConstellationId) 
    : null;

  // If a constellation is selected, we show its info. Otherwise default Galaxy info.
  const cardTitle = selectedConstellation ? selectedConstellation.name : "银河系小知识";
  const cardContent = selectedConstellation 
    ? selectedConstellation.description 
    : "如果你从宇宙中看，太阳系只是银河系中一个微小的光点。银河系包含数千亿颗恒星，太阳只是其中普通的一员。图中的绿点大概就是我们在银河系中的位置（猎户座旋臂）。";
    
  const handleConstellationClick = (e: React.MouseEvent, id: string) => {
      e.stopPropagation();
      setSelectedConstellationId(id);
      setIsExpanded(true);
  };

  const handleBackgroundClick = () => {
      setSelectedConstellationId(null);
  };

  return (
    <div 
        className="w-full h-full flex flex-col items-center justify-center bg-black relative overflow-hidden cursor-default"
        onClick={handleBackgroundClick}
    >
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Simple Spiral Galaxy using CSS gradients and rotation */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-blue-900 via-purple-900 to-black rounded-full opacity-30 blur-3xl animate-spin-slow"></div>
      </div>

      <div className="relative z-10 w-full h-full flex items-center justify-center">
         <svg viewBox="0 0 800 800" className="w-[90%] h-[90%]">
            <defs>
               <radialGradient id="galaxyCore" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#fff" stopOpacity="1" />
                  <stop offset="20%" stopColor="#ffeb3b" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="transparent" stopOpacity="0" />
               </radialGradient>
            </defs>
            
            {/* Galaxy Rotation Container */}
            <g className="animate-spin-slow" style={{ animationDuration: '200s', transformOrigin: '400px 400px' }}>
                {/* Galaxy Arms - Simulated with dots */}
                {[0, 90, 180, 270].map((rotation, i) => (
                <g key={i} transform={`rotate(${rotation} 400 400)`}>
                    {[...Array(80)].map((_, j) => {
                        const r = 50 + j * 3.5;
                        const angle = j * 0.1;
                        const x = 400 + r * Math.cos(angle);
                        const y = 400 + r * Math.sin(angle);
                        return (
                        <circle 
                            key={j} 
                            cx={x} 
                            cy={y} 
                            r={Math.random() * 2 + 0.5} 
                            fill="white" 
                            opacity={0.8 - j/100} 
                        />
                        )
                    })}
                </g>
                ))}

                {/* Core */}
                <circle cx="400" cy="400" r="40" fill="url(#galaxyCore)" />

                {/* Solar System Marker */}
                <g transform="rotate(160 400 400)">
                    <g transform="translate(400, 250)">
                        <circle r="4" fill="#00ff00" className="animate-pulse">
                            <animate attributeName="r" values="4;8;4" dur="2s" repeatCount="indefinite" />
                            <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
                        </circle>
                        {/* Text moves with galaxy */}
                        <text x="10" y="5" fill="#00ff00" fontSize="14" fontWeight="bold" style={{ textShadow: '0 0 5px black'}}>太阳系在这里</text>
                    </g>
                </g>
            </g>

            {/* Constellations (Static Overlay) */}
            {CONSTELLATIONS.map((constellation) => {
                const isSelected = selectedConstellationId === constellation.id;
                return (
                    <g 
                        key={constellation.id} 
                        className="cursor-pointer group"
                        onClick={(e) => handleConstellationClick(e, constellation.id)}
                    >
                        {/* Connection Lines - Animated with dashoffset */}
                        {constellation.lines.map(([startIdx, endIdx], i) => {
                            const start = constellation.stars[startIdx];
                            const end = constellation.stars[endIdx];
                            return (
                                <line
                                    key={i}
                                    x1={start.x}
                                    y1={start.y}
                                    x2={end.x}
                                    y2={end.y}
                                    stroke="white"
                                    strokeWidth={1.5}
                                    className={`transition-all duration-1000 ease-in-out ${isSelected ? 'opacity-60' : 'opacity-0 group-hover:opacity-40'}`}
                                    strokeDasharray="100"
                                    strokeDashoffset={isSelected ? 0 : 100}
                                />
                            );
                        })}

                        {/* Stars */}
                        {constellation.stars.map((star, i) => (
                            <g key={i}>
                                <circle
                                    cx={star.x}
                                    cy={star.y}
                                    r={isSelected ? 4 : 2.5}
                                    fill="white"
                                    className={`transition-all duration-300 ${isSelected ? 'fill-blue-200 shadow-[0_0_10px_rgba(255,255,255,0.8)]' : 'group-hover:fill-blue-100'}`}
                                />
                                {/* Transparent Hit Area for easier clicking */}
                                <circle cx={star.x} cy={star.y} r={15} fill="transparent" />
                            </g>
                        ))}
                    </g>
                );
            })}
         </svg>
      </div>
      
      {/* Info Card - Top Left */}
      <div className="absolute top-4 left-4 z-20 w-[90%] max-w-sm pointer-events-none">
          <div 
            className={`bg-slate-800/90 backdrop-blur rounded-xl border border-slate-600 pointer-events-auto transition-all duration-300 overflow-hidden shadow-2xl ${isExpanded ? 'ring-2 ring-blue-500/50' : ''}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div 
              className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-white/5 transition-colors"
              onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="flex items-center gap-2">
                    {selectedConstellationId ? (
                        <Star size={18} className="text-yellow-400 fill-yellow-400" />
                    ) : (
                        <span className="bg-blue-500 w-2 h-2 rounded-full"></span>
                    )}
                    <h3 className="text-base font-bold text-white">{cardTitle}</h3>
                </div>
                {isExpanded ? <ChevronUp size={20} className="text-slate-400"/> : <ChevronDown size={20} className="text-slate-400"/>}
            </div>
            
            {isExpanded && (
                <div className="px-4 pb-4 pt-2 border-t border-white/10 bg-slate-900/50">
                    <p className="text-slate-300 mb-4 text-sm leading-relaxed animate-[fadeIn_0.3s_ease-out]">
                        {cardContent}
                    </p>
                    
                    {!selectedConstellationId && (
                        <button 
                        onClick={onLearnMore}
                        className="w-full bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg transition-colors text-sm font-medium"
                        >
                        问问老师更多关于宇宙的事
                        </button>
                    )}

                    {selectedConstellationId && (
                        <div className="text-xs text-slate-500 italic text-center pt-2">
                            点击其他星座或空白处可切换。
                        </div>
                    )}
                </div>
            )}
          </div>
      </div>
    </div>
  );
};

export default GalaxyView;