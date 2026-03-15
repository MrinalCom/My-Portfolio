"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Terminal, Code2, Cpu } from "lucide-react"

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      <div className="container px-4 md:px-6 mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center mb-16"
        >
          <div className="inline-flex items-center rounded-full border border-border bg-card/50 px-3 py-1 text-sm text-muted-foreground mb-4">
            <Terminal className="mr-2 h-4 w-4 text-primary" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-center">
            Crafting Digital <span className="text-gradient">Experiences</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col space-y-6 text-lg text-muted-foreground leading-relaxed"
          >
            <p>
              Hello! I&apos;m Mrinal, a Full-Stack Engineer specializing in scalable distributed systems, 
              real-time mobile apps, and AI-driven solutions.
            </p>
            <p>
              My journey in software engineering has been driven by a fascination with performance optimization, 
              CI/CD automation, and leading end-to-end product development in fast-paced startup environments. 
              I thrive on the intersection of design and robust engineering—creating products that not only 
              look beautiful but are also highly functional and accessible. 
            </p>
            <p>
              Whether it&apos;s crafting complex interactive UIs, automating data pipelines with Python, or designing 
              robust backend architectures, I bring a detail-oriented approach to everything I build.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-[#a855f7]/20 to-[#ec4899]/20 blur-3xl rounded-full" />
            <div className="glass-card rounded-2xl p-8 relative z-10 group overflow-hidden border-primary/20 hover:border-primary/50 transition-colors">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors" />
              
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <Code2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-xl">Clean Code</h3>
                    <p className="text-muted-foreground text-sm mt-1">Writing maintainable, typed, and self-documenting code is my priority.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="h-10 w-10 rounded-full bg-pink-500/20 flex items-center justify-center shrink-0">
                    <Cpu className="h-5 w-5 text-pink-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-xl">Modern Architectures</h3>
                    <p className="text-muted-foreground text-sm mt-1">Building scalable systems using Next.js, React, and serverless technologies.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
