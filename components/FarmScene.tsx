import React from 'react';
import { motion } from 'framer-motion';
import { TimeOfDay, SceneProps } from '../types';

const FarmScene: React.FC<SceneProps> = ({ speed, timeOfDay, isPlaying }) => {
  // Animation durations based on speed
  // Speed is 0 (stop) to 2 (fast). 
  // We invert speed for duration: higher speed = lower duration.
  const baseDuration = speed > 0.1 ? 2 / speed : 0;
  const isMoving = speed > 0.1 && isPlaying;
  
  // Colors based on time of day
  const skyColor = timeOfDay === TimeOfDay.DAY ? "#87CEEB" : "#1a1a2e";
  const grassColor = timeOfDay === TimeOfDay.DAY ? "#90EE90" : "#2d4a2d";
  const sunMoonColor = timeOfDay === TimeOfDay.DAY ? "#FFD700" : "#F4F6F0";

  const groundSpeed = isMoving ? baseDuration * 2 : 0;
  const gallopDuration = isMoving ? baseDuration * 0.3 : 0;
  const bounceDuration = isMoving ? baseDuration * 0.3 : 1;

  return (
    <div className="w-full h-full overflow-hidden rounded-xl shadow-2xl border-4 border-gray-800 relative">
      <svg viewBox="0 0 800 600" className="w-full h-full transition-colors duration-1000" style={{ backgroundColor: skyColor }}>
        <defs>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
            <feOffset dx="2" dy="4" result="offsetblur" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.3" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* --- Background Elements --- */}
        
        {/* Sun/Moon */}
        <motion.circle
          cx={timeOfDay === TimeOfDay.DAY ? 700 : 100}
          cy={100}
          r={40}
          fill={sunMoonColor}
          initial={false}
          animate={{ 
            cx: timeOfDay === TimeOfDay.DAY ? 700 : 100,
            fill: sunMoonColor 
          }}
          transition={{ duration: 1 }}
        />

        {/* Clouds */}
        <motion.g
          initial={{ x: 800 }}
          animate={isMoving ? { x: -200 } : {}}
          transition={{ 
            repeat: Infinity, 
            duration: isMoving ? 20 / speed : 0, 
            ease: "linear" 
          }}
        >
          <path d="M50,100 Q70,80 90,100 T130,100 T170,100" fill="none" stroke="white" strokeWidth="5" opacity="0.6" strokeLinecap="round"/>
          <circle cx="600" cy="150" r="20" fill="white" opacity="0.4" />
          <circle cx="630" cy="150" r="25" fill="white" opacity="0.4" />
          <circle cx="660" cy="150" r="20" fill="white" opacity="0.4" />
        </motion.g>

        {/* Ground */}
        <rect x="0" y="400" width="800" height="200" fill={grassColor} className="transition-colors duration-1000" />

        {/* Moving Fence/Ground Detail to show speed */}
        <motion.g
            initial={{ x: 0 }}
            animate={isMoving ? { x: -200 } : {}}
            transition={{ repeat: Infinity, duration: groundSpeed, ease: "linear" }}
        >
             {Array.from({ length: 10 }).map((_, i) => (
                 <g key={i} transform={`translate(${i * 200}, 0)`}>
                    <rect x="180" y="450" width="10" height="40" fill={timeOfDay === TimeOfDay.DAY ? "#8B4513" : "#3d2b1f"} rx="2" />
                    <rect x="0" y="460" width="200" height="5" fill={timeOfDay === TimeOfDay.DAY ? "#A0522D" : "#4a3c31"} />
                    <rect x="0" y="475" width="200" height="5" fill={timeOfDay === TimeOfDay.DAY ? "#A0522D" : "#4a3c31"} />
                    {/* Grass tufts */}
                    <path d="M50,500 l5,-10 l5,10 M120,550 l-5,-15 l10,15" stroke={timeOfDay === TimeOfDay.DAY ? "#006400" : "#1a331a"} strokeWidth="3" fill="none" />
                 </g>
             ))}
        </motion.g>


        {/* --- The Main Character Group --- */}
        {/* Bouncing Container for both animals */}
        <motion.g 
          transform="translate(300, 300)"
          animate={isMoving ? { y: [300, 290, 300] } : { y: 300 }}
          transition={{ repeat: Infinity, duration: gallopDuration, ease: "easeInOut" }}
        >
            
            {/* --- HORSE --- */}
            <g filter="url(#shadow)">
                {/* Tail */}
                <motion.path 
                    d="M -60, 20 Q -80, 10 -90, 40" 
                    stroke="#8B4513" 
                    strokeWidth="8" 
                    fill="none"
                    strokeLinecap="round"
                    animate={isMoving ? { rotate: [0, 20, 0] } : {}}
                    transition={{ repeat: Infinity, duration: gallopDuration * 2 }}
                    style={{ originX: "-60px", originY: "20px" }}
                />

                {/* Back Legs */}
                <motion.g 
                    animate={isMoving ? { rotate: [-10, 20, -10] } : { rotate: 0 }} 
                    transition={{ repeat: Infinity, duration: gallopDuration }}
                    style={{ originX: "-30px", originY: "40px" }}
                >
                    <path d="M -30, 40 L -40, 80 L -50, 110" stroke="#8B4513" strokeWidth="12" strokeLinecap="round" fill="none" />
                    <path d="M -10, 40 L -20, 85 L -10, 110" stroke="#65330E" strokeWidth="12" strokeLinecap="round" fill="none" />
                </motion.g>

                {/* Front Legs */}
                <motion.g 
                    animate={isMoving ? { rotate: [20, -10, 20] } : { rotate: 0 }} 
                    transition={{ repeat: Infinity, duration: gallopDuration }}
                    style={{ originX: "70px", originY: "40px" }}
                >
                    <path d="M 70, 40 L 80, 70 L 60, 110" stroke="#8B4513" strokeWidth="12" strokeLinecap="round" fill="none" />
                    <path d="M 90, 40 L 100, 70 L 120, 100" stroke="#65330E" strokeWidth="12" strokeLinecap="round" fill="none" />
                </motion.g>

                {/* Horse Body */}
                <rect x="-50" y="0" width="140" height="60" rx="30" fill="#8B4513" />
                
                {/* Horse Neck & Head */}
                <g transform="translate(90, -20)">
                    <path d="M 0,40 L 30,-20 L 70,0 L 40,50 Z" fill="#8B4513" /> {/* Neck */}
                    <motion.g 
                        animate={isMoving ? { rotate: [0, 5, 0] } : {}} 
                        transition={{ repeat: Infinity, duration: gallopDuration }}
                        style={{ originX: "30px", originY: "-10px" }}
                    >
                         {/* Head Shape */}
                        <path d="M 20,-30 Q 60,-40 70,-10 Q 75,10 50,20 Q 30,20 20,-10 Z" fill="#8B4513" />
                        <circle cx="50" cy="-10" r="3" fill="black" /> {/* Eye */}
                        <path d="M 65,5 Q 70,10 60,15" stroke="black" strokeWidth="2" fill="none" opacity="0.5"/> {/* Mouth */}
                        <path d="M 25,-35 L 30,-50 L 35,-32" fill="#8B4513" /> {/* Ear */}
                        {/* Mane */}
                        <path d="M 10,-20 Q 15,-40 25,-30" stroke="#4A2505" strokeWidth="8" strokeLinecap="round" />
                    </motion.g>
                </g>
            </g>

            {/* --- COW (Rider) --- */}
            {/* The cow bounces slightly delayed to the horse for physics effect */}
            <motion.g 
                transform="translate(20, -40)"
                animate={isMoving ? { y: [-45, -35, -45], rotate: [0, -2, 2, 0] } : { y: -40 }}
                transition={{ repeat: Infinity, duration: gallopDuration, delay: 0.1 }}
            >
                {/* Cow Legs straddling */}
                <path d="M 10, 40 L 10, 60" stroke="white" strokeWidth="10" strokeLinecap="round" />
                <path d="M 50, 40 L 50, 60" stroke="white" strokeWidth="10" strokeLinecap="round" />

                {/* Cow Body */}
                <rect x="0" y="0" width="70" height="50" rx="25" fill="white" />
                {/* Spots */}
                <circle cx="15" cy="15" r="8" fill="black" />
                <circle cx="50" cy="35" r="10" fill="black" />
                <path d="M 30,0 Q 40,10 50,0" fill="black" />

                {/* Cow Head */}
                <g transform="translate(35, -20)">
                     <ellipse cx="0" cy="0" rx="25" ry="20" fill="white" />
                     {/* Snout */}
                     <ellipse cx="0" cy="10" rx="15" ry="10" fill="#FFB6C1" />
                     <circle cx="-5" cy="10" r="2" fill="#black" opacity="0.5" />
                     <circle cx="5" cy="10" r="2" fill="#black" opacity="0.5" />
                     
                     {/* Eyes */}
                     <circle cx="-10" cy="-5" r="3" fill="black" />
                     <circle cx="10" cy="-5" r="3" fill="black" />
                     
                     {/* Horns */}
                     <path d="M -15,-15 Q -25,-25 -20,-35" stroke="#D3D3D3" strokeWidth="4" fill="none" strokeLinecap="round" />
                     <path d="M 15,-15 Q 25,-25 20,-35" stroke="#D3D3D3" strokeWidth="4" fill="none" strokeLinecap="round" />
                     
                     {/* Ears */}
                     <path d="M -25,0 Q -35,5 -25,10" fill="white" stroke="black" strokeWidth="1" />
                     <path d="M 25,0 Q 35,5 25,10" fill="white" stroke="black" strokeWidth="1" />
                </g>
            </motion.g>

        </motion.g>
      </svg>
      
      {/* Speed lines overlay when fast */}
      {speed > 1.5 && isPlaying && (
        <svg className="absolute top-0 left-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
           <motion.g
             initial={{ x: 800 }}
             animate={{ x: -800 }}
             transition={{ repeat: Infinity, duration: 0.5, ease: "linear" }}
           >
             <line x1="0" y1="100" x2="200" y2="100" stroke="white" strokeWidth="2" opacity="0.3" />
             <line x1="100" y1="300" x2="400" y2="300" stroke="white" strokeWidth="2" opacity="0.5" />
             <line x1="50" y1="500" x2="250" y2="500" stroke="white" strokeWidth="2" opacity="0.3" />
           </motion.g>
        </svg>
      )}
    </div>
  );
};

export default FarmScene;