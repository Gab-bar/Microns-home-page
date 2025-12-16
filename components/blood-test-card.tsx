"use client"

import { Button } from "@/components/ui/button"
import { ShoppingCart, Droplet } from "lucide-react"
import { motion } from "motion/react"
import { useState } from "react"

interface BloodTestCardProps {
  id: number
  name: string
  testsIncluded: string
  originalPrice: number
  currentPrice: number
  discountPercentage: number
}

export function BloodTestCard({
  id,
  name,
  testsIncluded,
  originalPrice,
  currentPrice,
  discountPercentage,
}: BloodTestCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: (id % 4) * 0.1 }}
      viewport={{ once: true, margin: "-100px" }}
      className="h-72 cursor-pointer"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
        style={{
          transformStyle: "preserve-3d",
        }}
        className="relative w-full h-full"
      >
        <motion.div
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
          className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-50 rounded-2xl p-4 border border-blue-100/50 shadow-lg hover:shadow-2xl transition-shadow flex flex-col"
        >
          {/* Icon */}
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-2 shadow-lg flex-shrink-0"
          >
            <Droplet className="w-7 h-7 text-white fill-white" />
          </motion.div>

          {/* Name and Tests */}
          <h3 className="font-bold text-foreground text-base line-clamp-2 mb-0.5">{name}</h3>
          <p className="text-xs text-muted-foreground mb-3">{testsIncluded}</p>

          {/* Pricing Section */}
          <div className="mt-auto space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                ₹{currentPrice.toLocaleString()}
              </span>
              <div className="flex flex-col">
                <span className="text-xs text-muted-foreground line-through">₹{originalPrice.toLocaleString()}</span>
                <span className="text-xs font-bold text-emerald-500">{discountPercentage}% off</span>
              </div>
            </div>

            {/* Add to Cart Button */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold py-2 rounded-lg shadow-lg text-sm">
                <ShoppingCart className="w-3.5 h-3.5 mr-1.5" />
                ADD TO CART
              </Button>
            </motion.div>

            <p className="text-xs text-center text-muted-foreground">Click to flip</p>
          </div>
        </motion.div>

        <motion.div
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            rotateY: "180deg",
          }}
          className="absolute inset-0 bg-black rounded-2xl p-4 border border-slate-700/50 shadow-lg flex flex-col justify-between"
        >
          <div>
            <h4 className="text-white font-bold text-base mb-3">Pricing Details</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center pb-1.5 border-b border-slate-700">
                <span className="text-slate-300 text-sm">Original Price:</span>
                <span className="text-white font-semibold text-sm">₹{originalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center pb-1.5 border-b border-slate-700">
                <span className="text-slate-300 text-sm">Discount:</span>
                <span className="text-emerald-400 font-semibold text-sm">{discountPercentage}% off</span>
              </div>
              <div className="flex justify-between items-center pt-1.5">
                <span className="text-slate-300 font-semibold text-sm">Final Price:</span>
                <span className="text-xl font-bold text-cyan-400">₹{currentPrice.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold py-1.5 rounded-lg transition-all text-sm"
          >
            Back to Pricing
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
