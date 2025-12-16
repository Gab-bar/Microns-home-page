'use client';

import React from 'react';
import './FlaskAnimation.css';

interface FlaskProps {
  className?: string;
  fluidColor?: string;
}

const AnimatedFlask: React.FC<FlaskProps> = ({ 
  className = '', 
  fluidColor = '#8B1538' // blood-red by default
}) => {
  return (
    <div className={`flask-container ${className}`}>
      <svg 
        width="140" 
        height="180" 
        viewBox="0 0 140 180" 
        xmlns="http://www.w3.org/2000/svg"
        className="flask-svg"
      >
        {/* Flask neck */}
        <rect 
          x="60" 
          y="10" 
          width="20" 
          height="40" 
          fill="none" 
          stroke="#2A52A0" 
          strokeWidth="2"
        />

        {/* Flask body - round shape */}
        <path
          d="M 70 50 
             A 45 45 0 1 0 70.1 50 Z"
          fill="none"
          stroke="#2A52A0"
          strokeWidth="2"
        />

        {/* Liquid clipping area */}
        <defs>
          <clipPath id="flaskClip">
            <path d="M 70 50 A 45 45 0 1 0 70.1 50 Z" />
          </clipPath>
        </defs>

        <g clipPath="url(#flaskClip)">
          {/* Blood liquid filling bottom fully */}
          <rect 
            x="25" 
            y="80" 
            width="90" 
            height="80"  // increased to ensure full coverage
            fill={fluidColor}
            opacity="0.85"
          />

          {/* Optional: gradient for realism */}
          <linearGradient id="bloodGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b51a3c" />
            <stop offset="100%" stopColor={fluidColor} />
          </linearGradient>

          {/* Optional overlay for smoother transition */}
          <rect 
            x="25" 
            y="80" 
            width="90" 
            height="80" 
            fill="url(#bloodGradient)" 
            opacity="0.9"
          />

          {/* Bubbles rising through blood */}
          <circle className="bubble bubble-1" cx="55" cy="110" r="4" fill="rgba(255,255,255,0.5)" />
          <circle className="bubble bubble-2" cx="70" cy="105" r="3" fill="rgba(255,255,255,0.5)" />
          <circle className="bubble bubble-3" cx="85" cy="115" r="3.5" fill="rgba(255,255,255,0.5)" />
          <circle className="bubble bubble-4" cx="60" cy="95" r="2.5" fill="rgba(255,255,255,0.5)" />
          <circle className="bubble bubble-5" cx="80" cy="100" r="3" fill="rgba(255,255,255,0.5)" />
          <circle className="bubble bubble-6" cx="65" cy="120" r="2" fill="rgba(255,255,255,0.5)" />
        </g>

        {/* Cork/Stopper */}
        <ellipse 
          cx="70" 
          cy="10" 
          rx="12" 
          ry="4" 
          fill="#D4A574" 
          stroke="#A67C52" 
          strokeWidth="1"
        />
        <rect 
          x="64" 
          y="5" 
          width="12" 
          height="5" 
          fill="#D4A574" 
          stroke="#A67C52" 
          strokeWidth="1"
          rx="1"
        />
      </svg>
    </div>
  );
};

export default AnimatedFlask;
