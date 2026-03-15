"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ExternalLink, FolderGit2, Github, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    id: "proj-1",
    title: "Car Rental Website",
    description: "A fully functional car rental platform built with the MERN stack with secure bookings.",
    longDescription: "A production-ready car rental booking website. Features include user authentication via JWT, dynamic car listings, a complete booking workflow with dates, an admin dashboard for inventory management, and media optimization using ImageKit.",
    imageUrl: "/projects/car-rental.png",
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "ImageKit"],
    links: { github: "https://github.com/MrinalCom", live: "https://car-rental-silk-pi.vercel.app/" }
  },
  {
    id: "proj-2",
    title: "EduCore - Student CMS",
    description: "A comprehensive administrative platform for managing students, teachers, and academic records.",
    longDescription: "Developed a robust full-stack Student Management System that allows school administrators to manage faculty, track student grades, and handle analytics on attendance and performance.",
    imageUrl: "/projects/student-manage.png",
    tags: ["React", "SQL", "Node.js", "Express"],
    links: { github: "https://github.com/MrinalCom", live: "#" }
  },
  {
    id: "proj-3",
    title: "Ride-Booking Platform",
    description: "Real-time ride application with geolocation tracking and live driver-rider matching.",
    longDescription: "Engineered a full-stack, real-time ride app featuring precise geolocation tracking, live driver-rider matching powered by WebSockets, and a scalable, secure backend booking system provisioned on AWS.",
    imageUrl: "/projects/ride-app.png",
    tags: ["React Native", "Node.js", "MongoDB", "WebSockets", "AWS EC2"],
    links: { github: "https://github.com/MrinalCom/Ride_App", live: "https://github.com/MrinalCom/Ride_App" }
  },
  {
    id: "proj-4",
    title: "DocUp",
    description: "A comprehensive doctor and patient healthcare appointment booking platform.",
    longDescription: "Developed a secure and user-friendly medical platform that allows patients to search for healthcare professionals, view availability, and book appointments directly through the platform.",
    imageUrl: "/projects/docup.png",
    tags: ["React", "Express", "Node.js", "MongoDB"],
    links: { github: "https://github.com/MrinalCom/DocUp", live: "https://github.com/MrinalCom/DocUp" }
  },
  {
    id: "proj-5",
    title: "VibeGenerator",
    description: "An AI-powered web application that generates personalized experiences and content.",
    longDescription: "Built with a modern full-stack architecture separating frontend and backend services. Features include dynamic AI prompt generation, responsive UI, and secure user authentication.",
    imageUrl: "/projects/vibegen.png",
    tags: ["React", "Node.js", "GenAI", "Tailwind CSS"],
    links: { github: "https://github.com/MrinalCom/vibegenerator-frontend", live: "https://github.com/MrinalCom/vibegenerator-frontend" }
  },
  {
    id: "proj-6",
    title: "Live Polling Dashboard",
    description: "A real-time live polling application allowing users to vote and see live results.",
    longDescription: "Created a highly interactive live polling dashboard built to handle real-time vote updates and user interactions. Features beautiful live data visualizations and an intuitive interface.",
    imageUrl: "/projects/live-poll.png",
    tags: ["React", "Node.js", "WebSockets", "Tailwind CSS"],
    links: { github: "https://github.com/MrinalCom", live: "https://live-poll-eight.vercel.app/" }
  }
]

export function Projects() {
  const [selectedProject, setSelectedProject] = React.useState<typeof projects[0] | null>(null)

  // Lock body scroll when modal is open
  React.useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "auto"
    }
    return () => { document.body.style.overflow = "auto" }
  }, [selectedProject])

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="container px-4 md:px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center mb-16 text-center"
        >
          <div className="inline-flex items-center rounded-full border border-border bg-card/50 px-3 py-1 text-sm text-muted-foreground mb-4">
            <FolderGit2 className="mr-2 h-4 w-4 text-primary" />
            <span>Featured Work</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            Selected <span className="text-gradient">Projects</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              layoutId={`project-${project.id}`}
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedProject(project)}
              className="group glass cursor-pointer rounded-2xl overflow-hidden border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_40px_rgba(168,85,247,0.2)] flex flex-col h-full"
            >
              {/* Image Placeholder */}
              <div className={`w-full h-48 sm:h-64 relative overflow-hidden bg-muted`}>
                <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <motion.div 
                  className="w-full h-full bg-cover bg-center opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  style={{ backgroundImage: `url('${project.imageUrl}')` }}
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-6 line-clamp-2">
                  {project.description}
                </p>
                
                <div className="mt-auto pt-4 flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground border border-border/50">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal Dialog using Framer Motion AnimatePresence */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6" style={{ pointerEvents: "auto" }}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />
            
            <motion.div
              layoutId={`project-${selectedProject.id}`}
              className="relative w-full max-w-3xl glass-card rounded-2xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col"
            >
              <Button 
                variant="ghost" 
                size="icon" 
                className="absolute top-4 right-4 z-20 rounded-full bg-background/50 hover:bg-background/80 text-foreground"
                onClick={() => setSelectedProject(null)}
              >
                <X className="h-4 w-4" />
              </Button>

              <div className={`w-full h-48 sm:h-64 shrink-0 bg-cover bg-center border-b border-border/50`} style={{ backgroundImage: `url('${selectedProject.imageUrl}')` }} />
              
              <div className="p-6 sm:p-8 overflow-y-auto">
                <h2 className="text-3xl font-bold mb-4">{selectedProject.title}</h2>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.tags.map(tag => (
                    <span key={tag} className="text-sm px-3 py-1 rounded-md bg-primary/10 text-primary border border-primary/20">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  {selectedProject.longDescription}
                </p>
                
                <div className="flex gap-4 pt-6 border-t border-border/50">
                  <Button className="rounded-full" onClick={() => window.open(selectedProject.links.live, "_blank", "noopener,noreferrer")}>
                    <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                  </Button>
                  <Button variant="outline" className="rounded-full" onClick={() => window.open(selectedProject.links.github, "_blank", "noopener,noreferrer")}>
                    <Github className="mr-2 h-4 w-4" /> Source Code
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
