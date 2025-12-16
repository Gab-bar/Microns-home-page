"use client"

import { BloodTestCard } from "./blood-test-card"
import { motion } from "motion/react"

const bloodTests = [
  {
    id: 1,
    name: "BLOOD GLUCOSE PP",
    testsIncluded: "1 test included",
    originalPrice: 125,
    currentPrice: 100,
    discountPercentage: 25,
  },
  {
    id: 2,
    name: "BLOOD GLUCOSE RANDOM",
    testsIncluded: "1 test included",
    originalPrice: 125,
    currentPrice: 100,
    discountPercentage: 25,
  },
  {
    id: 3,
    name: "BLOOD GROUP (ABO & Rh TYPING)",
    testsIncluded: "1 test included",
    originalPrice: 190,
    currentPrice: 150,
    discountPercentage: 27,
  },
  {
    id: 4,
    name: "BLOOD PICTURE - PERIPHERAL SMEAR EXAMINATION (P/S)",
    testsIncluded: "1 test included",
    originalPrice: 260,
    currentPrice: 200,
    discountPercentage: 30,
  },
  {
    id: 5,
    name: "BRUCELLA IgG & IgM ANTIBODIES",
    testsIncluded: "1 test included",
    originalPrice: 2579,
    currentPrice: 2080,
    discountPercentage: 25,
  },
  {
    id: 6,
    name: "BRUCELLA IGG ANTIBODY",
    testsIncluded: "1 test included",
    originalPrice: 1702,
    currentPrice: 1150,
    discountPercentage: 48,
  },
  {
    id: 7,
    name: "BRUCELLA IGM ANTIBODY",
    testsIncluded: "1 test included",
    originalPrice: 1483,
    currentPrice: 1150,
    discountPercentage: 29,
  },
  {
    id: 8,
    name: "BUN/CREATININE RATIO",
    testsIncluded: "1 test included",
    originalPrice: 345,
    currentPrice: 260,
    discountPercentage: 33,
  },
]

export function FeaturedProducts() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
          >
            Popular Blood Tests
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Choose from our wide range of comprehensive blood tests performed by experienced professionals
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bloodTests.map((test) => (
            <BloodTestCard key={test.id} {...test} />
          ))}
        </div>
      </div>
    </section>
  )
}
