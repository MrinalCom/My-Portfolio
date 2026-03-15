"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Briefcase, Calendar, GraduationCap } from "lucide-react"

const timeline = [
  {
    type: "work",
    title: "System Software Engineer",
    company: "AMI (Kolkata, India)",
    date: "Sep 2025 - Present",
    description: "Architecting a new enterprise chatbot and leading the development of a proprietary AI model to enhance its conversational intelligence and reduce reliance on third-party APIs. Engineering proactive monitoring models for server infrastructure to predict and decrease latency.",
  },
  {
    type: "work",
    title: "AI Intern",
    company: "Neurolaw AI (Jaipur, India)",
    date: "May 2025 - Aug 2025",
    description: "Developed and integrated core AI features for multiple products, including the Neurolaw chatbot, a document translation service, and the True Copy system. Automated a large-scale data collection pipeline using Python and Selenium, reducing manual processing effort by 90%.",
  },
  {
    type: "work",
    title: "Founding Engineer",
    company: "Strength (Kolkata, India)",
    date: "Nov 2024 - May 2025",
    description: "Led full-stack development of a React Native/Node.js app, acquiring 1,000+ early adopters. Decreased query latency by 30% with Redis and fully automated the CI/CD pipeline with Docker.",
  },
  {
    type: "education",
    title: "Bachelor of Computer Science",
    company: "Institute of Engineering and Management, Kolkata",
    date: "July 2021 - July 2025",
    description: "CGPA: 8.82. Active competitive programmer (Top 2.5% TATA Imagination Challenge, 3rd Place Hackfest 2023). Certifications in IBM DevOps, AWS Cloud Practitioner, Google Cloud Associate.",
  }
]

export function Experience() {
  return (
    <section id="experience" className="relative py-24 bg-muted/30 border-t border-border/50 overflow-hidden">
      <div className="container px-4 md:px-6 mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center mb-20 text-center"
        >
          <div className="inline-flex items-center rounded-full border border-border bg-card/50 px-3 py-1 text-sm text-muted-foreground mb-4">
            <Briefcase className="mr-2 h-4 w-4 text-primary" />
            <span>Career</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            Experience & <span className="text-gradient">Education</span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />

          {timeline.map((item, index) => {
            const isEven = index % 2 === 0
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className={`relative flex items-center justify-between md:justify-normal w-full mb-12 last:mb-0 ${
                  isEven ? "md:flex-row-reverse" : "md:flex-row"
                }`}
              >
                {/* Timeline dot */}
                <div className={`
                  absolute left-[39px] md:left-1/2 w-10 h-10 rounded-full border-4 border-background bg-card z-10 -translate-x-1/2 flex items-center justify-center
                  shadow-[0_0_15px_rgba(0,0,0,0.2)] dark:shadow-[0_0_15px_rgba(0,0,0,0.6)]
                `}>
                  {item.type === "work" ? (
                    <Briefcase className="w-4 h-4 text-primary" />
                  ) : (
                    <GraduationCap className="w-4 h-4 text-[#ec4899]" />
                  )}
                </div>

                {/* Content Box */}
                <div className={`w-full md:w-5/12 ml-[80px] md:ml-0 ${
                  isEven ? "md:pr-12 md:text-right" : "md:pl-12 md:text-left"
                }`}>
                  <div className="glass-card p-6 rounded-2xl hover:border-primary/30 transition-colors">
                    <div className={`flex items-center gap-2 mb-2 text-primary font-mono text-sm ${
                      isEven ? "md:justify-end" : "md:justify-start"
                    }`}>
                      <Calendar className="w-4 h-4" />
                      {item.date}
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-1">{item.title}</h3>
                    <div className="text-muted-foreground font-medium mb-4">{item.company}</div>
                    <p className="text-sm text-muted-foreground/80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
