"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Terminal } from "lucide-react"

export function LoadingScreen() {
  const [isLoading, setIsLoading] = React.useState(true)
  const [progress, setProgress] = React.useState(0)

  React.useEffect(() => {
    // Prevent scrolling while loading
    document.body.style.overflow = "hidden"
    
    // Simulate loading progress
    const duration = 2000 // 2 seconds total loading
    const interval = 20
    let currentProgress = 0
    
    const timer = setInterval(() => {
      currentProgress += (interval / duration) * 100
      if (currentProgress >= 100) {
        clearInterval(timer)
        setProgress(100)
        setTimeout(() => {
          setIsLoading(false)
          document.body.style.overflow = "auto"
        }, 300)
      } else {
        setProgress(currentProgress)
      }
    }, interval)

    return () => {
      clearInterval(timer)
      document.body.style.overflow = "auto"
    }
  }, [])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
        >
          {/* Logo container with pulse and spin */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8 relative"
          >
            <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl animate-pulse" />
            <div className="relative h-20 w-20 rounded-full bg-card border border-border flex items-center justify-center shadow-2xl">
              <Terminal className="h-10 w-10 text-primary" />
            </div>
          </motion.div>

          {/* Loading bar */}
          <div className="w-64 max-w-[80vw]">
            <div className="flex justify-between text-xs text-muted-foreground mb-2 font-mono">
              <span>SYSTEM.INITIALIZE</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-1 w-full bg-secondary rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-primary via-[#a855f7] to-[#ec4899] rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "linear", duration: 0.05 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
