"use client"

import { CheckCircle, Zap, Award, Headphones } from "lucide-react"
import React, { useEffect, useRef, useState } from "react"
import * as THREE from "three"

const benefits = [
  {
    icon: CheckCircle,
    title: "FDA Certified",
    color: "from-blue-400 to-cyan-400",
    iconColor: "#60a5fa",
  },
  {
    icon: Zap,
    title: "Fast Shipping",
    color: "from-purple-400 to-pink-400",
    iconColor: "#a855f7",
  },
  {
    icon: Award,
    title: "Quality Guaranteed",
    color: "from-amber-400 to-orange-400",
    iconColor: "#f59e0b",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    color: "from-green-400 to-emerald-400",
    iconColor: "#10b981",
  },
]

interface RippleParticle {
  position: THREE.Vector3
  startPosition: THREE.Vector3
  endPosition: THREE.Vector3
  life: number
  maxLife: number
  color: THREE.Color
  type: number
  startTime: number
  delay: number
  flickerPhase: number
  flickerSpeed: number
  distanceFromCenter: number
}

// Device capability detection
const getDeviceCapability = () => {
  if (typeof window === 'undefined') return 'high'
  
  const ua = navigator.userAgent.toLowerCase()
  const isOldDevice = /android [2-4]|iphone os [5-9]|ipad os [5-9]/i.test(ua)
  
  if (isOldDevice) return 'disabled'
  
  // Check for low-end devices
  const memory = (navigator as any).deviceMemory
  if (memory && memory < 4) return 'low'
  
  return 'high'
}

const ParticleCanvas = React.memo(function ParticleCanvas({
  isActive,
  particleColor,
  isMobile,
}: {
  isActive: boolean
  particleColor: string
  isMobile: boolean
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const particlesRef = useRef<RippleParticle[]>([])
  const geometryRef = useRef<THREE.BufferGeometry | null>(null)
  const pointsRef = useRef<THREE.Points | null>(null)
  const animationIdRef = useRef<number | null>(null)
  const particleGridRef = useRef<RippleParticle[]>([])
  const mountedRef = useRef(false)

  useEffect(() => {
    if (!containerRef.current || mountedRef.current) return
    mountedRef.current = true

    const container = containerRef.current
    const width = container.clientWidth
    const height = container.clientHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000)
    camera.position.z = 50

    const renderer = new THREE.WebGLRenderer({ 
      antialias: false, 
      alpha: true,
      premultipliedAlpha: false,
      powerPreference: isMobile ? 'low-power' : 'high-performance'
    })
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    sceneRef.current = scene
    cameraRef.current = camera
    rendererRef.current = renderer

    // Create square texture for particles
    const canvas = document.createElement('canvas')
    canvas.width = 8
    canvas.height = 8
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, 8, 8)
    
    const texture = new THREE.CanvasTexture(canvas)
    texture.needsUpdate = true

    const geometry = new THREE.BufferGeometry()
    const material = new THREE.PointsMaterial({
      size: 1.575,
      sizeAttenuation: false,
      transparent: true,
      opacity: 1,
      vertexColors: true,
      blending: THREE.NormalBlending,
      depthWrite: false,
      map: texture
    })

    geometryRef.current = geometry
    const points = new THREE.Points(geometry, material)
    scene.add(points)
    pointsRef.current = points

    // Adjust particle gap and skip rate for mobile
    const particleGap = isMobile ? 4.0 : 3.0
    const skipRate = isMobile ? 0.55 : 0.40
    
    const gridCols = Math.floor(width / particleGap)
    const gridRows = Math.floor(height / particleGap)
    
    const aspectRatio = width / height
    const viewHeight = 2 * Math.tan((75 * Math.PI / 180) / 2) * 50
    const viewWidth = viewHeight * aspectRatio
    
    const cellSizeX = viewWidth / gridCols
    const cellSizeY = viewHeight / gridRows

    const grid: RippleParticle[] = []
    const color = new THREE.Color(particleColor)
    
    // Center point for ripple effect
    const centerX = gridCols / 2
    const centerY = gridRows / 2

    for (let gridY = 0; gridY < gridRows; gridY++) {
      for (let gridX = 0; gridX < gridCols; gridX++) {
        if (Math.random() < skipRate) continue

        const endX = (gridX - gridCols / 2 + 0.5) * cellSizeX
        const endY = (gridY - gridRows / 2 + 0.5) * cellSizeY
        
        // Calculate distance from center for ripple effect
        const dx = gridX - centerX
        const dy = gridY - centerY
        const distanceFromCenter = Math.sqrt(dx * dx + dy * dy)
        
        // Ripple delay based on distance from center
        const rippleSpeed = 0.015
        const delay = distanceFromCenter * rippleSpeed
        
        const particleType = Math.random() < 0.6 ? 2 : Math.random() < 0.8 ? 1 : 0

        grid.push({
          position: new THREE.Vector3(0, 0, 0),
          startPosition: new THREE.Vector3(0, 0, 0),
          endPosition: new THREE.Vector3(endX, endY, 0),
          life: 0,
          maxLife: 1.2 + Math.random() * 0.4,
          color: color.clone(),
          type: particleType,
          startTime: 0,
          delay: delay,
          flickerPhase: Math.random() * Math.PI * 2,
          flickerSpeed: 0.84 + Math.random() * 1.26,
          distanceFromCenter: distanceFromCenter,
        })
      }
    }

    particleGridRef.current = grid

    const animate = () => {
      animationIdRef.current = requestAnimationFrame(animate)

      const currentTime = Date.now() / 1000

      if (isActive && particlesRef.current.length === 0) {
        particlesRef.current = grid.map((p) => ({
          ...p,
          position: p.startPosition.clone(),
          life: 0,
          startTime: currentTime,
        }))
      }

      if (particlesRef.current.length > 0) {
        particlesRef.current.forEach((p) => {
          const elapsedTime = currentTime - p.startTime - p.delay

          if (elapsedTime < 0) {
            p.life = 0
            return
          }

          const progress = Math.min(elapsedTime / p.maxLife, 1)
          p.life = progress

          // Smooth easing with ripple effect
          const easeProgress = 1 - Math.pow(1 - progress, 3)
          p.position.lerpVectors(p.startPosition, p.endPosition, easeProgress)
        })

        const positions = new Float32Array(particlesRef.current.length * 3)
        const colors = new Float32Array(particlesRef.current.length * 3)

        particlesRef.current.forEach((p, i) => {
          positions[i * 3] = p.position.x
          positions[i * 3 + 1] = p.position.y
          positions[i * 3 + 2] = p.position.z

          const progress = p.life
          let opacity = 0

          if (progress < 1) {
            // Animation phase with ripple-like appearance
            if (p.type === 2) {
              // Bright particles
              if (progress < 0.3) {
                opacity = (progress / 0.3) * 0.5
              } else {
                opacity = 0.5
              }
            } else if (p.type === 1) {
              // Medium particles
              if (progress < 0.3) {
                opacity = (progress / 0.3) * 0.3
              } else {
                opacity = 0.3
              }
            } else {
              // Dim particles
              if (progress < 0.3) {
                opacity = (progress / 0.3) * 0.15
              } else {
                opacity = 0.15
              }
            }
          } else {
            // Steady state with subtle flicker
            const flickerValue = Math.sin(currentTime * p.flickerSpeed + p.flickerPhase) * 0.5 + 0.5
            const baseOpacity = p.type === 2 ? 0.5 : p.type === 1 ? 0.3 : 0.15
            opacity = baseOpacity * (0.58 + flickerValue * 0.42)
          }

          colors[i * 3] = p.color.r * opacity
          colors[i * 3 + 1] = p.color.g * opacity
          colors[i * 3 + 2] = p.color.b * opacity
        })

        geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))
        geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3))
        geometry.attributes.position.needsUpdate = true
        geometry.attributes.color.needsUpdate = true
      }

      renderer.render(scene, camera)
    }

    animate()

    const handleResize = () => {
      if (!container) return
      const newWidth = container.clientWidth
      const newHeight = container.clientHeight
      camera.aspect = newWidth / newHeight
      camera.updateProjectionMatrix()
      renderer.setSize(newWidth, newHeight)
    }

    window.addEventListener("resize", handleResize)

    return () => {
      mountedRef.current = false
      window.removeEventListener("resize", handleResize)
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current)
      }
      renderer.dispose()
      geometry.dispose()
      material.dispose()
      if (container?.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [particleColor, isActive, isMobile])

  useEffect(() => {
    if (!isActive) {
      particlesRef.current = []
    }
  }, [isActive])

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none"
      style={{ width: "100%", height: "100%" }}
    />
  )
})

export default function Benefits() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [tappedIndex, setTappedIndex] = useState<number | null>(null)
  // FIX: Initialize all client-dependent states as false/null to match SSR
  const [mounted, setMounted] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [deviceCapability, setDeviceCapability] = useState<'high' | 'low' | 'disabled'>('high')

  useEffect(() => {
    setMounted(true)
    
    // Check if mobile
    const checkMobile = () => window.innerWidth < 768
    setIsMobile(checkMobile())
    
    // Check device capability
    setDeviceCapability(getDeviceCapability())
    
    const handleResize = () => {
      setIsMobile(checkMobile())
    }
    
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const handleCardInteraction = (index: number) => {
    if (deviceCapability === 'disabled') return
    
    if (isMobile) {
      // Toggle on tap for mobile
      setTappedIndex(tappedIndex === index ? null : index)
    } else {
      // Hover for desktop
      setHoveredIndex(index)
    }
  }

  const handleCardLeave = () => {
    if (!isMobile) {
      setHoveredIndex(null)
    }
  }

  const activeIndex = isMobile ? tappedIndex : hoveredIndex
  const shouldShowEffect = deviceCapability !== 'disabled'

  // FIX: Don't render content that depends on client-only state until mounted
  if (!mounted) {
    return (
      <div className="min-h-screen py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
        {/* Lab Equipment Background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          {/* ... background elements ... */}
          <div className="absolute top-10 left-10 w-24 h-24 border-2 border-blue-400 rounded-b-full animate-float" style={{ animationDelay: '0s' }} />
          <div className="absolute top-32 right-20 w-16 h-20 border-2 border-purple-400 rounded-t-lg animate-float" style={{ animationDelay: '2s' }} />
          <div className="absolute bottom-20 left-1/4 w-20 h-24 border-2 border-green-400 rounded-b-full animate-float" style={{ animationDelay: '4s' }} />
          <div className="absolute top-1/3 right-1/4 flex gap-1 animate-float" style={{ animationDelay: '1s' }}>
            <div className="w-3 h-16 border-2 border-cyan-400 rounded-b-lg" />
            <div className="w-3 h-20 border-2 border-cyan-400 rounded-b-lg" />
            <div className="w-3 h-14 border-2 border-cyan-400 rounded-b-lg" />
          </div>
          <div className="absolute bottom-32 right-1/3 animate-float" style={{ animationDelay: '3s' }}>
            <div className="relative">
              <div className="w-20 h-24 border-2 border-amber-400 rounded-lg" />
              <div className="absolute top-0 left-1/2 w-8 h-12 border-2 border-amber-400 rounded-t-full transform -translate-x-1/2" />
            </div>
          </div>
          <div className="absolute top-1/2 left-16 w-16 h-16 border-2 border-pink-400 rounded-full animate-float" style={{ animationDelay: '2.5s' }}>
            <div className="absolute inset-2 border border-pink-400 rounded-full" />
          </div>
          <div className="absolute bottom-1/4 right-16 w-20 h-20 border-2 border-rose-400 rounded-full animate-float" style={{ animationDelay: '5s' }}>
            <div className="absolute inset-3 border border-rose-400 rounded-full" />
          </div>
          <div className="absolute top-20 right-1/3 animate-float" style={{ animationDelay: '1.5s' }}>
            <div className="relative w-12 h-32">
              <div className="absolute left-0 w-2 h-full border-2 border-indigo-400 rounded-full" />
              <div className="absolute right-0 w-2 h-full border-2 border-indigo-400 rounded-full" />
              <div className="absolute top-1/4 left-0 w-full h-0.5 bg-indigo-400" />
              <div className="absolute top-2/4 left-0 w-full h-0.5 bg-indigo-400" />
              <div className="absolute top-3/4 left-0 w-full h-0.5 bg-indigo-400" />
            </div>
          </div>
          <div className="absolute bottom-40 left-1/3 animate-float" style={{ animationDelay: '4.5s' }}>
            <div className="relative">
              <div className="w-8 h-8 border-2 border-teal-400 border-b-0" />
              <div className="w-24 h-28 border-2 border-teal-400 rounded-b-full" style={{ clipPath: 'polygon(25% 0, 75% 0, 100% 100%, 0% 100%)' }} />
            </div>
          </div>
          <div className="absolute top-2/3 right-1/4 flex items-center animate-float" style={{ animationDelay: '3.5s' }}>
            <div className="w-8 h-8 border-2 border-violet-400 rounded-full" />
            <div className="w-16 h-0.5 bg-violet-400" />
            <div className="w-6 h-6 border-2 border-violet-400 rounded-full" />
          </div>
          <div className="absolute inset-0" style={{ 
            backgroundImage: 'linear-gradient(rgba(100, 116, 139, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(100, 116, 139, 0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }} />
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl font-bold text-center text-white mb-12">
            Why Choose Us
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <div key={index} className="group relative opacity-0">
                  <div className="relative bg-slate-900/80 backdrop-blur-sm rounded-lg p-6 text-center border border-slate-700/50 h-full flex flex-col items-center justify-center min-h-[240px]">
                    <div className="flex items-center justify-center relative z-10 mb-4">
                      <div style={{ color: '#94a3b8' }}>
                        <Icon size={40} strokeWidth={1.5} />
                      </div>
                    </div>
                    <h3 className="font-semibold text-lg text-white relative z-10 h-7 opacity-0">
                      {benefit.title}
                    </h3>
                  </div>
                </div>
              )
            })}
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
          .animate-float {
            animation: float 6s ease-in-out infinite;
          }
        `}</style>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Lab Equipment Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-24 h-24 border-2 border-blue-400 rounded-b-full animate-float" style={{ animationDelay: '0s' }} />
        <div className="absolute top-32 right-20 w-16 h-20 border-2 border-purple-400 rounded-t-lg animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-20 left-1/4 w-20 h-24 border-2 border-green-400 rounded-b-full animate-float" style={{ animationDelay: '4s' }} />
        <div className="absolute top-1/3 right-1/4 flex gap-1 animate-float" style={{ animationDelay: '1s' }}>
          <div className="w-3 h-16 border-2 border-cyan-400 rounded-b-lg" />
          <div className="w-3 h-20 border-2 border-cyan-400 rounded-b-lg" />
          <div className="w-3 h-14 border-2 border-cyan-400 rounded-b-lg" />
        </div>
        <div className="absolute bottom-32 right-1/3 animate-float" style={{ animationDelay: '3s' }}>
          <div className="relative">
            <div className="w-20 h-24 border-2 border-amber-400 rounded-lg" />
            <div className="absolute top-0 left-1/2 w-8 h-12 border-2 border-amber-400 rounded-t-full transform -translate-x-1/2" />
          </div>
        </div>
        <div className="absolute top-1/2 left-16 w-16 h-16 border-2 border-pink-400 rounded-full animate-float" style={{ animationDelay: '2.5s' }}>
          <div className="absolute inset-2 border border-pink-400 rounded-full" />
        </div>
        <div className="absolute bottom-1/4 right-16 w-20 h-20 border-2 border-rose-400 rounded-full animate-float" style={{ animationDelay: '5s' }}>
          <div className="absolute inset-3 border border-rose-400 rounded-full" />
        </div>
        <div className="absolute top-20 right-1/3 animate-float" style={{ animationDelay: '1.5s' }}>
          <div className="relative w-12 h-32">
            <div className="absolute left-0 w-2 h-full border-2 border-indigo-400 rounded-full" />
            <div className="absolute right-0 w-2 h-full border-2 border-indigo-400 rounded-full" />
            <div className="absolute top-1/4 left-0 w-full h-0.5 bg-indigo-400" />
            <div className="absolute top-2/4 left-0 w-full h-0.5 bg-indigo-400" />
            <div className="absolute top-3/4 left-0 w-full h-0.5 bg-indigo-400" />
          </div>
        </div>
        <div className="absolute bottom-40 left-1/3 animate-float" style={{ animationDelay: '4.5s' }}>
          <div className="relative">
            <div className="w-8 h-8 border-2 border-teal-400 border-b-0" />
            <div className="w-24 h-28 border-2 border-teal-400 rounded-b-full" style={{ clipPath: 'polygon(25% 0, 75% 0, 100% 100%, 0% 100%)' }} />
          </div>
        </div>
        <div className="absolute top-2/3 right-1/4 flex items-center animate-float" style={{ animationDelay: '3.5s' }}>
          <div className="w-8 h-8 border-2 border-violet-400 rounded-full" />
          <div className="w-16 h-0.5 bg-violet-400" />
          <div className="w-6 h-6 border-2 border-violet-400 rounded-full" />
        </div>
        <div className="absolute inset-0" style={{ 
          backgroundImage: 'linear-gradient(rgba(100, 116, 139, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(100, 116, 139, 0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold text-center text-white mb-12">
          {isMobile ? 'Tap on the cards to see the particle effect' : 'Hover over the cards to see the particle effect'}
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div
                key={index}
                className="group relative animate-fade-in-up"
                onMouseEnter={() => !isMobile && handleCardInteraction(index)}
                onMouseLeave={handleCardLeave}
                onClick={() => isMobile && handleCardInteraction(index)}
                style={{
                  animationDelay: `${index * 0.1}s`,
                  cursor: isMobile ? 'pointer' : 'default'
                }}
              >
                <div
                  className="relative bg-slate-900/80 backdrop-blur-sm rounded-lg p-6 text-center border border-slate-700/50 hover:border-slate-600 transition-all duration-300 h-full overflow-hidden flex flex-col items-center justify-center min-h-[240px]"
                  style={{
                    transform: activeIndex === index ? 'translateY(-8px)' : 'translateY(0)',
                    transition: 'transform 0.3s ease-out'
                  }}
                >
                  {shouldShowEffect && activeIndex === index && (
                    <ParticleCanvas isActive={true} particleColor={benefit.iconColor} isMobile={isMobile} />
                  )}

                  <div
                    className="flex items-center justify-center relative z-10 mb-4"
                    style={{
                      transform: activeIndex === index ? 'translateY(-20px)' : 'translateY(0)',
                      transition: 'all 0.4s ease-out'
                    }}
                  >
                    <div
                      style={{
                        color: activeIndex === index ? benefit.iconColor : '#94a3b8',
                        transition: 'color 0.4s ease-out'
                      }}
                    >
                      <Icon size={40} strokeWidth={1.5} />
                    </div>
                  </div>

                  <h3
                    className="font-semibold text-lg text-white relative z-10 h-7"
                    style={{
                      opacity: activeIndex === index ? 1 : 0,
                      transition: 'opacity 0.4s ease-out'
                    }}
                  >
                    {benefit.title}
                  </h3>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.4s ease-out forwards;
        }
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}