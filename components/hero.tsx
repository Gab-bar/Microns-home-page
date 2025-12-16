"use client"

import { useState } from "react"
import { ArrowRight, Zap, Users, Award } from "lucide-react"
import AnimatedFlask from "./flask-animation/flask-animation"

export default function Hero() {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  const features = [
    { icon: Zap, title: "Fast Service", subtitle: "24-48 hrs results" },
    { icon: Users, title: "Experienced", subtitle: "Certified professionals" },
    { icon: Award, title: "Trusted", subtitle: "ISO certified labs" },
  ]

  return (
    <section className="relative py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-white overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-auto">
        {/* Test Tube - Top Left */}
        <div 
          className="absolute top-20 left-10 opacity-20 hover:opacity-40 transition-all duration-300 cursor-pointer"
          onMouseEnter={() => setHoveredItem('tube1')}
          onMouseLeave={() => setHoveredItem(null)}
        >
          <div className="relative w-16 h-40">
            <div
              className={`relative w-full h-full transition-transform duration-500 ${
                hoveredItem === "tube1" ? "tube-tilted" : ""
              }`}
            >
              <svg viewBox="0 0 60 100" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
                <defs>
                  <clipPath id="tubeShape">
                    <path d="M 18 8 L 18 65 Q 18 72 24 72 L 36 72 Q 42 72 42 65 L 42 8 Z" />
                  </clipPath>
                  <linearGradient id="dropGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#EF4444" />
                    <stop offset="100%" stopColor="#DC2626" />
                  </linearGradient>
                </defs>

                {/* Tube outline */}
                <path
                  d="M 18 8 L 18 65 Q 18 72 24 72 L 36 72 Q 42 72 42 65 L 42 8 Z"
                  fill="none"
                  stroke="#1F2937"
                  strokeWidth="1.5"
                />

                {/* Tube cap */}
                <rect x="20" y="2" width="20" height="6" rx="1" fill="#1F2937" />
                <rect x="19" y="6" width="22" height="2" fill="#1F2937" />

                <g clipPath="url(#tubeShape)">
                  <rect
                    x="18"
                    y={hoveredItem === "tube1" ? "20" : "55"}
                    width="24"
                    height={hoveredItem === "tube1" ? "52" : "17"}
                    fill="#DC2626"
                    opacity="0.7"
                    className="blood-rect"
                  />
                  {hoveredItem === "tube1" && <polygon points="18,20 42,8 42,20 18,20" fill="#DC2626" opacity="0.7" />}
                </g>

                {hoveredItem === "tube1" && (
                  <>
                    <circle
                      cx="42"
                      cy="8"
                      r="2"
                      fill="url(#dropGradient)"
                      opacity="0.8"
                      className="blood-drop-angled"
                      style={{ animationDelay: "0s" }}
                    />
                    <circle
                      cx="42"
                      cy="8"
                      r="2"
                      fill="url(#dropGradient)"
                      opacity="0.8"
                      className="blood-drop-angled"
                      style={{ animationDelay: "0.3s" }}
                    />
                    <circle
                      cx="42"
                      cy="8"
                      r="2"
                      fill="url(#dropGradient)"
                      opacity="0.8"
                      className="blood-drop-angled"
                      style={{ animationDelay: "0.6s" }}
                    />
                    <circle
                      cx="42"
                      cy="8"
                      r="2"
                      fill="url(#dropGradient)"
                      opacity="0.8"
                      className="blood-drop-angled"
                      style={{ animationDelay: "0.9s" }}
                    />
                    <circle
                      cx="42"
                      cy="8"
                      r="2"
                      fill="url(#dropGradient)"
                      opacity="0.8"
                      className="blood-drop-angled"
                      style={{ animationDelay: "1.2s" }}
                    />
                  </>
                )}
              </svg>
            </div>
          </div>
        </div>

        {/* DNA - TOP - Middle */}
         <div 
          className="absolute top-1/3 right-5 opacity-20 hover:opacity-40 rotate-16 transition-all duration-300 cursor-pointer"
          onMouseEnter={() => setHoveredItem('DNA')}
          onMouseLeave={() => setHoveredItem(null)}
        >
          <img src="/dna.svg" width={80} height={160} />
        </div>

        {/* Microscope - Top Right */}
        <div 
          className="absolute top-20 right-20 opacity-20 hover:opacity-40 transition-all duration-300 cursor-pointer"
          onMouseEnter={() => setHoveredItem('microscope')}
          onMouseLeave={() => setHoveredItem(null)}
        >
          <svg 
            width="80" 
            height="90" 
            viewBox="0 0 80 90" 
            fill="none"
            style={{
              transform: hoveredItem === 'microscope' ? 'scale(1.15)' : 'scale(1)',
              transition: 'transform 0.3s ease'
            }}
          >
            {/* Eyepiece */}
            <rect x="35" y="0" width="10" height="15" fill="#3B82F6" rx="2" />
            
            {/* Head/Body */}
            <path d="M25 15 L25 35 L35 45 L45 35 L45 15 Z" fill="#3B82F6" />
            
            {/* Objective lens */}
            <circle 
              cx="40" 
              cy="45" 
              r="8" 
              stroke="#60A5FA" 
              strokeWidth="2" 
              fill="none"
            />
            <circle cx="40" cy="45" r="4" fill="#60A5FA" opacity="0.6" />
            
            {/* Arm */}
            <rect x="38" y="45" width="4" height="25" fill="#3B82F6" />
            
            {/* Stage */}
            <rect x="20" y="65" width="40" height="4" fill="#3B82F6" rx="1" />
            
            {/* Base */}
            <ellipse cx="40" cy="80" rx="30" ry="8" fill="#3B82F6" />
            
            {hoveredItem === 'microscope' && (
              <>
                <circle cx="40" cy="45" r="6" fill="#60A5FA" opacity="0.4">
                  <animate attributeName="r" values="6;10;6" dur="1s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.4;0;0.4" dur="1s" repeatCount="indefinite" />
                </circle>
                <circle cx="40" cy="45" r="4" fill="#FFFFFF" opacity="0.6">
                  <animate attributeName="opacity" values="0.6;1;0.6" dur="1s" repeatCount="indefinite" />
                </circle>
              </>
            )}
          </svg>
        </div>

       {/* Bottom Left Flask */}
        <div className="absolute bottom-[-30px] left-[0%] opacity-25 pointer-events-auto">
          <AnimatedFlask fluidColor="#A01428" />
        </div>
        
        {/* Bottom Right Flask */}
        <div className="absolute bottom-[-15px] left-[2%] opacity-52 pointer-events-auto">
          <AnimatedFlask fluidColor="#8B1538" />
        </div>

        {/* Petri Dish - Bottom Left */}
        <div 
          className="absolute bottom-40 left-1/3 opacity-25 z-100 hover:opacity-40 hover:rotate-3 transition-all duration-300 cursor-pointer"
          onMouseEnter={() => setHoveredItem('petri')}
          onMouseLeave={() => setHoveredItem(null)}
        >
          <img src="./petri-dish.svg" alt="" width={70} height={70} />
        </div>

        {/* Beaker/Flask - Bottom Right */}
        <div 
          className="absolute bottom-20 right-40 opacity-20 hover:opacity-40 transition-all duration-300 cursor-pointer"
          onMouseEnter={() => setHoveredItem('beaker')}
          onMouseLeave={() => setHoveredItem(null)}
        >
          <svg width="50" height="70" viewBox="0 0 50 70" fill="none">
            <path d="M15 0 L15 30 L10 60 Q10 65 15 65 L35 65 Q40 65 40 60 L35 30 L35 0 Z" fill="none" stroke="#3B82F6" strokeWidth="2" />
            <rect 
              x="15" 
              y={hoveredItem === 'beaker' ? "45" : "40"} 
              width="20" 
              height="25" 
              fill="#60A5FA" 
              opacity="0.4"
              style={{
                transition: 'y 0.8s ease'
              }}
            />
          </svg>
        </div>

        {/* Blood Drop - Top Center */}
        <div 
          className="absolute top-24 left-1/2 -translate-x-1/2 opacity-20 hover:opacity-40 transition-all duration-300 cursor-pointer"
          onMouseEnter={() => setHoveredItem('blood')}
          onMouseLeave={() => setHoveredItem(null)}
        >
          <svg 
            width="40" 
            height="50" 
            viewBox="0 0 40 50" 
            fill="none"
            style={{
              transform: hoveredItem === 'blood' ? 'scale(1.2)' : 'scale(1)',
              transition: 'transform 0.3s ease'
            }}
          >
            <path 
              d="M20 5 C20 5 5 20 5 32 C5 40 11.7 45 20 45 C28.3 45 35 40 35 32 C35 20 20 5 20 5 Z" 
              fill="#DC2626" 
              opacity={hoveredItem === 'blood' ? "0.6" : "0.4"}
              style={{
                transition: 'opacity 0.3s ease'
              }}
            />
            {hoveredItem === 'blood' && (
              <circle cx="18" cy="25" r="3" fill="#FFFFFF" opacity="0.4" />
            )}
          </svg>
        </div>

      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Fast, Reliable Blood Tests at Home
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                Get comprehensive blood tests done by experienced phlebotomists. Quick results, trusted professionals,
                and convenient home collection.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 py-4">
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <div key={index} className="flex flex-col items-start">
                    <Icon className="w-6 h-6 text-blue-600 mb-2" />
                    <p className="text-sm font-semibold text-gray-900">{feature.title}</p>
                    <p className="text-xs text-gray-600">{feature.subtitle}</p>
                  </div>
                )
              })}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium flex items-center justify-center transition-colors">
                Book a Test
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
              <button className="px-6 py-3 border-2 border-blue-600 text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition-colors">
                View All Tests
              </button>
            </div>

            <div className="flex gap-8 pt-4">
              <div>
                <p className="text-2xl font-bold text-blue-600">50K+</p>
                <p className="text-sm text-gray-600">Happy Customers</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-600">99.9%</p>
                <p className="text-sm text-gray-600">Accuracy Rate</p>
              </div>
            </div>
          </div>

          {/* Right Side Visual */}
          <div className="relative h-96 md:h-full min-h-96 bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl flex items-center justify-center border border-blue-200 overflow-hidden">
            {/* Floating Lab Elements */}
            <div className="absolute inset-0">
              <div className="absolute top-10 left-10 animate-float">
                <svg width="40" height="50" viewBox="0 0 40 50" fill="none">
                  <rect x="15" y="0" width="10" height="5" fill="#3B82F6" opacity="0.3" />
                  <path d="M16 5 L16 40 Q16 43 19 43 L21 43 Q24 43 24 40 L24 5 Z" fill="#3B82F6" opacity="0.3" />
                  <rect x="16" y="30" width="8" height="13" fill="#60A5FA" opacity="0.5" />
                </svg>
              </div>
              <div className="absolute bottom-20 right-10 animate-float-delayed">
                <svg width="50" height="20" viewBox="0 0 50 20" fill="none">
                  <ellipse cx="25" cy="10" rx="20" ry="8" fill="#3B82F6" opacity="0.2" />
                  <circle cx="20" cy="10" r="2" fill="#3B82F6" opacity="0.4" />
                  <circle cx="30" cy="8" r="1.5" fill="#3B82F6" opacity="0.4" />
                </svg>
              </div>
            </div>
            
            <div className="text-center relative z-10">
              <div className="text-6xl mb-4">🩸</div>
              <p className="text-gray-600 font-medium">Professional Blood Test Services</p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        
        @keyframes float-delayed {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }
        
        @keyframes testDropFall {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 1;
          }
          100% {
            transform: translateY(50px) translateX(10px);
            opacity: 0;
          }
        }
        
        @keyframes testDropFallVertical {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 1;
          }
          100% {
            transform: translateY(60px) translateX(8px);
            opacity: 0;
          }
        }
        
        @keyframes dropFallAngled {
          0% {
            opacity: 1;
            transform: translate(0, 0);
          }
          100% {
            opacity: 0;
            transform: translate(200px, 350px);
          }
        }
        
        @keyframes bloodSparkle {
          0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
          100% {
            transform: translate(15px, 0) scale(0.3);
            opacity: 0;
          }
        }
        
        @keyframes liquidSprayCenter {
          0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(25px, 0) scale(0.2);
            opacity: 0;
          }
        }
        
        @keyframes liquidSprayUp {
          0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(20px, -10px) scale(0.2);
            opacity: 0;
          }
        }
        
        @keyframes liquidSprayDown {
          0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(20px, 10px) scale(0.2);
            opacity: 0;
          }
        }
        
        @keyframes roam1 {
          0%, 100% {
            transform: translate(0, 0);
          }
          25% {
            transform: translate(10px, -5px);
          }
          50% {
            transform: translate(5px, 8px);
          }
          75% {
            transform: translate(-8px, 3px);
          }
        }
        
        @keyframes roam2 {
          0%, 100% {
            transform: translate(0, 0);
          }
          25% {
            transform: translate(-12px, 6px);
          }
          50% {
            transform: translate(8px, -4px);
          }
          75% {
            transform: translate(-5px, -8px);
          }
        }
        
        @keyframes roam3 {
          0%, 100% {
            transform: translate(0, 0);
          }
          25% {
            transform: translate(6px, 10px);
          }
          50% {
            transform: translate(-10px, -6px);
          }
          75% {
            transform: translate(12px, -3px);
          }
        }
        
        @keyframes roam4 {
          0%, 100% {
            transform: translate(0, 0);
          }
          25% {
            transform: translate(-8px, -10px);
          }
          50% {
            transform: translate(10px, 5px);
          }
          75% {
            transform: translate(-6px, 8px);
          }
        }
        
        @keyframes splitLeft {
          0% {
            transform: translate(0, 0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translate(-15px, 20px) rotate(-30deg);
            opacity: 0;
          }
        }
        
        @keyframes splitRight {
          0% {
            transform: translate(0, 0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translate(15px, 20px) rotate(30deg);
            opacity: 0;
          }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
          animation-delay: 1s;
        }
        
        .test-drop {
          position: absolute;
          width: 6px;
          height: 10px;
          background: linear-gradient(to bottom, #60A5FA, #3B82F6);
          border-radius: 0 0 50% 50%;
          animation: testDropFall 0.8s ease-in infinite;
        }
        
        .test-drop-vertical {
          position: absolute;
          width: 6px;
          height: 10px;
          background: linear-gradient(to bottom, #60A5FA, #3B82F6);
          border-radius: 0 0 50% 50%;
          animation: testDropFallVertical 0.9s ease-in infinite;
        }
        
        .blood-drop-angled {
          animation: dropFallAngled 2s ease-in infinite;
        }
        
        .blood-rect {
          transition: y 0.5s ease-in-out, height 0.5s ease-in-out;
        }
        
        .tube-tilted {
          transform: rotate(25deg);
          transform-origin: center;
        }
        
        .blood-sparkle {
          position: absolute;
          width: 4px;
          height: 4px;
          background: #DC2626;
          border-radius: 50%;
          animation: bloodSparkle 0.6s ease-out infinite;
          box-shadow: 0 0 4px #DC2626;
        }
        
        .liquid-spray {
          position: absolute;
          width: 2px;
          height: 2px;
          background: #DC2626;
          border-radius: 50%;
          box-shadow: 0 0 2px #DC2626;
        }
        
        .spray-center {
          animation: liquidSprayCenter 0.5s ease-out infinite;
        }
        
        .spray-up {
          animation: liquidSprayUp 0.6s ease-out infinite;
        }
        
        .spray-down {
          animation: liquidSprayDown 0.6s ease-out infinite;
        }
        
        .organism1 {
          animation: roam1 4s ease-in-out infinite;
        }
        
        .organism2 {
          animation: roam2 5s ease-in-out infinite;
        }
        
        .organism3 {
          animation: roam3 4.5s ease-in-out infinite;
        }
        
        .organism4 {
          animation: roam4 5.5s ease-in-out infinite;
        }
        
        .blood-split-left {
          animation: splitLeft 0.6s ease-out forwards;
        }
        
        .blood-split-right {
          animation: splitRight 0.6s ease-out forwards;
        }
      `}</style>
    </section>
  )
}