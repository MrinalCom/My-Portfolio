"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Layers } from "lucide-react"
import { useState, useRef } from "react"
import { 
  useFloating, 
  autoUpdate, 
  offset, 
  flip, 
  shift, 
  useHover, 
  useFocus, 
  useDismiss, 
  useRole, 
  useInteractions 
} from "@floating-ui/react"

const skills = [
  { name: "React", level: "Frontend", color: "bg-[#61DAFB]", text: "text-[#61DAFB]", iconUrl: "https://cdn.simpleicons.org/react/61DAFB" },
  { name: "React Native", level: "Mobile", color: "bg-[#61DAFB]", text: "text-[#61DAFB]", iconUrl: "https://cdn.simpleicons.org/react/61DAFB" },
  { name: "Node.js", level: "Backend", color: "bg-[#339933]", text: "text-[#339933]", iconUrl: "https://cdn.simpleicons.org/nodedotjs/339933" },
  { name: "Python", level: "Language/AI", color: "bg-[#3776AB]", text: "text-[#3776AB]", iconUrl: "https://cdn.simpleicons.org/python/3776AB" },
  { name: "Java", level: "Language", color: "bg-[#ED8B00]", text: "text-[#ED8B00]", iconUrl: "https://cdn.simpleicons.org/java/ED8B00" },
  { name: "C++", level: "Language", color: "bg-[#00599C]", text: "text-[#00599C]", iconUrl: "https://cdn.simpleicons.org/cplusplus/00599C" },
  { name: "Tailwind CSS", level: "Frontend", color: "bg-[#38B2AC]", text: "text-[#38B2AC]", iconUrl: "https://cdn.simpleicons.org/tailwindcss/38B2AC" },
  { name: "MongoDB", level: "Database", color: "bg-[#47A248]", text: "text-[#47A248]", iconUrl: "https://cdn.simpleicons.org/mongodb/47A248" },
  { name: "Redis", level: "Database", color: "bg-[#DC382D]", text: "text-[#DC382D]", iconUrl: "https://cdn.simpleicons.org/redis/DC382D" },
  { name: "AWS", level: "Cloud", color: "bg-[#FF9900]", text: "text-[#FF9900]", iconUrl: "https://cdn.simpleicons.org/amazonaws/FF9900" },
  { name: "Docker", level: "DevOps", color: "bg-[#2496ED]", text: "text-[#2496ED]", iconUrl: "https://cdn.simpleicons.org/docker/2496ED" },
  { name: "Git", level: "DevOps", color: "bg-[#F05032]", text: "text-[#F05032]", iconUrl: "https://cdn.simpleicons.org/git/F05032" },
  { name: "GenAI & LLMs", level: "AI & Data", color: "bg-[#8B5CF6]", text: "text-[#8B5CF6]", iconUrl: "https://cdn.simpleicons.org/openai/ffffff" },
  { name: "LangChain", level: "AI", color: "bg-white", text: "text-foreground", iconUrl: "https://cdn.simpleicons.org/langchain/ffffff" },
  { name: "LangGraph", level: "AI", color: "bg-white", text: "text-foreground", iconUrl: "https://cdn.simpleicons.org/langchain/ffffff" },
  { name: "Spring Boot", level: "Backend", color: "bg-[#6DB33F]", text: "text-[#6DB33F]", iconUrl: "https://cdn.simpleicons.org/springboot/6DB33F" },
  { name: "WebSockets", level: "Backend", color: "bg-[#FF0042]", text: "text-[#FF0042]", iconUrl: "https://cdn.simpleicons.org/socketdotio/ffffff" },
]

// Floating UI Tooltip Component
function SkillTooltip({ skill, children }: { skill: typeof skills[0], children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)

  const { refs, floatingStyles, context } = useFloating({
    open: isOpen,
    onOpenChange: setIsOpen,
    placement: "top",
    whileElementsMounted: autoUpdate,
    middleware: [
      offset(10),
      flip({ fallbackAxisSideDirection: "start" }),
      shift(),
    ],
  })

  const hover = useHover(context, { move: false })
  const focus = useFocus(context)
  const dismiss = useDismiss(context)
  const role = useRole(context, { role: "tooltip" })

  const { getReferenceProps, getFloatingProps } = useInteractions([
    hover,
    focus,
    dismiss,
    role,
  ])

  return (
    <>
      <div ref={refs.setReference} {...getReferenceProps()} className="w-full">
        {children}
      </div>
      {isOpen && (
        <div
          ref={refs.setFloating}
          style={floatingStyles}
          {...getFloatingProps()}
          className="z-50 px-3 py-2 bg-popover text-popover-foreground text-sm rounded-md shadow-md border border-border"
        >
          <div className="flex flex-col items-center">
            <span className="font-semibold">{skill.name}</span>
            <span className="text-xs text-muted-foreground">{skill.level}</span>
          </div>
        </div>
      )}
    </>
  )
}

const containerVars = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

const itemVars = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring" as const, bounce: 0.4 } }
}

export function Skills() {
  return (
    <section id="skills" className="relative py-24 bg-muted/30 border-y border-border/50">
      <div className="container px-4 md:px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center mb-16 text-center"
        >
          <div className="inline-flex items-center rounded-full border border-border bg-card/50 px-3 py-1 text-sm text-muted-foreground mb-4">
            <Layers className="mr-2 h-4 w-4 text-primary" />
            <span>Skills & Technologies</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            My Tech <span className="text-gradient">Stack</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-[600px] text-lg">
            A comprehensive list of the tools and technologies I use to build modern, scalable web applications.
          </p>
        </motion.div>

        <motion.div
          variants={containerVars}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto"
        >
          {skills.map((skill, index) => (
            <motion.div key={index} variants={itemVars}>
              <SkillTooltip skill={skill}>
                <motion.div 
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="group flex flex-col items-center justify-center p-6 bg-card border border-border rounded-xl hover:border-primary/50 hover:shadow-[0_0_20px_rgba(168,85,247,0.15)] transition-all cursor-pointer h-32 relative overflow-hidden"
                >
                  <motion.div 
                    animate={{ y: [0, -5, 0] }} 
                    transition={{ duration: 3, repeat: Infinity, delay: index * 0.1, ease: "easeInOut" }}
                    className={`w-12 h-12 rounded-full ${skill.color}/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300 z-10`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={skill.iconUrl} alt={skill.name} className="w-6 h-6 object-contain filter drop-shadow-md" />
                  </motion.div>
                  <span className="font-medium text-foreground z-10">{skill.name}</span>
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </motion.div>
              </SkillTooltip>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
