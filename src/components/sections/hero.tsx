"use client"

import * as React from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

const floatingIcons = [
  { icon: React.createElement("div", { className: "w-12 h-12 bg-blue-500 rounded-2xl flex items-center justify-center text-white font-bold text-xl" }, "React"), top: "20%", left: "10%", delay: 0 },
  { icon: React.createElement("div", { className: "w-12 h-12 bg-black rounded-full flex items-center justify-center text-white font-bold border border-gray-700" }, "Next"), top: "15%", left: "80%", delay: 0.2 },
  { icon: React.createElement("div", { className: "w-12 h-12 bg-blue-400 rounded-xl flex items-center justify-center text-white font-bold" }, "TS"), top: "70%", left: "15%", delay: 0.4 },
  { icon: React.createElement("div", { className: "w-12 h-12 bg-sky-400 rounded-full flex items-center justify-center text-white font-bold" }, "TW"), top: "60%", left: "85%", delay: 0.6 },
]

export function Hero() {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 1000], [0, 200])
  const y2 = useTransform(scrollY, [0, 1000], [0, -200])
  const opacity = useTransform(scrollY, [0, 500], [1, 0])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background gradients */}
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1], 
          x: ["-50%", "-45%", "-50%"],
          y: ["-50%", "-55%", "-50%"]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-primary/20 blur-[150px] rounded-full opacity-50 pointer-events-none" 
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1], 
          x: [0, -50, 0],
          y: [0, 50, 0]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 w-[600px] h-[600px] bg-pink-500/10 blur-[120px] rounded-full pointer-events-none" 
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1], 
          x: [0, 50, 0],
          y: [0, -50, 0]
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" 
      />
      
      {/* Floating Icons Background */}
      <div className="absolute inset-0 pointer-events-none hidden md:block">
        {floatingIcons.map((item, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{ top: item.top, left: item.left, y: i % 2 === 0 ? y1 : y2 }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              delay: item.delay,
              ease: "easeInOut",
            }}
          >
            <div className="opacity-40 hover:opacity-100 transition-opacity blur-[1px] hover:blur-none cursor-pointer pointer-events-auto">
              {item.icon}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div 
        style={{ opacity }}
        className="container relative z-10 px-4 md:px-6 flex flex-col items-center text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
          className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm text-primary mb-8 backdrop-blur-md"
        >
          <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-[pulse_2s_cubic-bezier(0.4,0,0.6,1)_infinite]" />
          Available for new opportunities
        </motion.div>

        <motion.h1 
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Hi, I&apos;m <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-primary via-pink-500 to-blue-500 animate-gradient-x">Mrinal Anand</span>
          <br />
          <motion.span 
            className="inline-block"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Full-Stack Engineer.
          </motion.span>
        </motion.h1>

        <motion.p 
          className="max-w-[700px] text-lg md:text-xl text-muted-foreground mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          I specialize in scalable distributed systems, real-time mobile apps, and AI-driven solutions.
          Proven expertise in performance optimization and end-to-end product development.
        </motion.p>

        <motion.div 
          className="flex flex-col sm:flex-row gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button size="lg" className="w-full sm:w-auto rounded-full h-12 px-8 bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-all border-0" onClick={() => {
              const element = document.getElementById("projects")
              element?.scrollIntoView({ behavior: "smooth" })
            }}>
              View Projects <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button variant="outline" size="lg" className="w-full sm:w-auto rounded-full h-12 px-8 border-border hover:bg-white/5 backdrop-blur-sm text-foreground" onClick={() => window.open("/Mrinal_Anand_Resume.pdf", "_blank")}>
              <Download className="mr-2 h-4 w-4" /> Download Resume
            </Button>
          </motion.div>
        </motion.div>
        
        <motion.div
          className="flex items-center gap-4 mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/10 text-muted-foreground hover:text-foreground" onClick={() => window.open("https://github.com/MrinalCom", "_blank", "noopener,noreferrer")}>
            <Github className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/10 text-muted-foreground hover:text-foreground" onClick={() => window.open("https://www.linkedin.com/in/mrinalanand2001/", "_blank", "noopener,noreferrer")}>
            <Linkedin className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/10 text-muted-foreground hover:text-foreground" onClick={() => window.location.href = "mailto:mrinalanandiem@gmail.com"}>
            <Mail className="h-5 w-5" />
          </Button>
        </motion.div>
      </motion.div>
      
      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-xs text-muted-foreground mb-2 tracking-widest uppercase">Scroll</span>
        <div className="w-[1px] h-12 bg-border relative overflow-hidden">
          <motion.div
            className="w-full h-1/2 bg-primary absolute top-0"
            animate={{ top: ["-50%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
        </div>
      </motion.div>
    </section>
  )
}
