"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export function AnimatedBackground() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-gradient-to-br from-[#ffffff] via-[#f8f9fb] to-[#f2f4f7] dark:from-[#09090b] dark:via-[#111114] dark:to-[#0a0a0c]">
      {/* Subtle White & Silver Pearl Radial Sheen */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_0%,rgba(255,255,255,0.9),transparent)] dark:bg-[radial-gradient(ellipse_90%_60%_at_50%_0%,rgba(255,255,255,0.06),transparent)]" />

      {/* Soft Silver-White Ambient Orb (Top Left) */}
      <motion.div
        className="absolute -top-[12%] -left-[8%] w-[55vw] h-[55vw] max-w-[820px] max-h-[820px] rounded-full bg-zinc-200/50 dark:bg-white/[0.04] blur-[110px]"
        animate={{
          x: [0, 70, 0],
          y: [0, 50, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Pure White Highlight Orb (Top Right) */}
      <motion.div
        className="absolute top-[12%] -right-[10%] w-[50vw] h-[50vw] max-w-[740px] max-h-[740px] rounded-full bg-white/80 dark:bg-zinc-400/[0.05] blur-[110px]"
        animate={{
          x: [0, -60, 0],
          y: [0, 65, 0],
          scale: [1, 1.12, 1],
        }}
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Mid-Page Soft Neutral Silver Orb */}
      <motion.div
        className="absolute top-[45%] left-[25%] w-[48vw] h-[48vw] max-w-[680px] max-h-[680px] rounded-full bg-neutral-200/45 dark:bg-white/[0.035] blur-[120px]"
        animate={{
          x: [0, -50, 40, 0],
          y: [0, 40, -30, 0],
          scale: [1, 1.1, 0.96, 1],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Soft Pearl-White Orb (Bottom) */}
      <motion.div
        className="absolute -bottom-[15%] right-[15%] w-[50vw] h-[50vw] max-w-[720px] max-h-[720px] rounded-full bg-stone-200/45 dark:bg-zinc-300/[0.04] blur-[120px]"
        animate={{
          x: [0, 60, 0],
          y: [0, -45, 0],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  )
}
