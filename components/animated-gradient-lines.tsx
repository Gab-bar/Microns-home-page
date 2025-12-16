"use client"

import { motion } from "motion/react"

export function AnimatedGradientLines() {
  return (
    <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none">
      <svg className="w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="gradient2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.7" />
            <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.3" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Animated flowing lines */}
        <motion.path
          d="M -200,100 Q 300,50 600,150 T 1400,200"
          stroke="url(#gradient1)"
          strokeWidth="3"
          fill="none"
          filter="url(#glow)"
          initial={{ strokeDashoffset: 1000 }}
          animate={{ strokeDashoffset: -1000 }}
          transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          strokeDasharray="1000"
        />

        <motion.path
          d="M -100,300 Q 200,250 500,350 T 1300,400"
          stroke="url(#gradient2)"
          strokeWidth="2.5"
          fill="none"
          filter="url(#glow)"
          initial={{ strokeDashoffset: 1000 }}
          animate={{ strokeDashoffset: -1000 }}
          transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "linear", delay: 0.5 }}
          strokeDasharray="1000"
        />

        <motion.path
          d="M -150,500 Q 250,450 550,550 T 1350,600"
          stroke="url(#gradient1)"
          strokeWidth="2"
          fill="none"
          filter="url(#glow)"
          initial={{ strokeDashoffset: 1000 }}
          animate={{ strokeDashoffset: -1000 }}
          transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY, ease: "linear", delay: 1 }}
          strokeDasharray="1000"
        />

        <motion.path
          d="M -50,700 Q 300,650 600,750 T 1400,800"
          stroke="url(#gradient2)"
          strokeWidth="2.5"
          fill="none"
          filter="url(#glow)"
          initial={{ strokeDashoffset: 1000 }}
          animate={{ strokeDashoffset: -1000 }}
          transition={{ duration: 9, repeat: Number.POSITIVE_INFINITY, ease: "linear", delay: 1.5 }}
          strokeDasharray="1000"
        />
      </svg>
    </div>
  )
}
