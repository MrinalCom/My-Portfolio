"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Send, MapPin, Mail, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function Contact() {
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [formStatus, setFormStatus] = React.useState<{type: 'success' | 'error' | null, message: string}>({ type: null, message: '' })

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setFormStatus({ type: null, message: 'Sending...' })
    
    const formData = new FormData(e.currentTarget)
    
    // Combine first and last name for the Web3Forms name field
    const firstName = formData.get('first-name')
    const lastName = formData.get('last-name')
    formData.append('name', `${firstName} ${lastName}`)
    
    // Append the user's specific access key from environment variables
    formData.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "")

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      
      const data = await response.json();
      
      if (data.success) {
        setFormStatus({ type: 'success', message: "Form Submitted Successfully! I'll get back to you soon." })
        ;(e.target as HTMLFormElement).reset()
      } else {
        setFormStatus({ type: 'error', message: data.message || "Error submitting form." })
      }
    } catch (error) {
      setFormStatus({ type: 'error', message: "Failed to send message. Please check your connection." })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="container px-4 md:px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center mb-16 text-center"
        >
          <div className="inline-flex items-center rounded-full border border-border bg-card/50 px-3 py-1 text-sm text-muted-foreground mb-4">
            <Mail className="mr-2 h-4 w-4 text-primary" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            Let&apos;s Work <span className="text-gradient">Together</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-[600px] text-lg">
            Whether you have a project in mind or just want to say hi, my inbox is always open.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col space-y-8"
          >
            <div className="glass-card p-8 rounded-2xl flex items-start space-x-6">
              <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Location</h3>
                <p className="text-muted-foreground">Kolkata, India</p>
                <p className="text-sm text-muted-foreground/80 mt-1">Available for remote worldwide</p>
              </div>
            </div>
            
            <div className="glass-card p-8 rounded-2xl flex items-start space-x-6">
              <div className="h-12 w-12 rounded-full bg-pink-500/20 flex items-center justify-center shrink-0">
                <Mail className="h-6 w-6 text-pink-500" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Email</h3>
                <p className="text-muted-foreground">mrinalanandiem@gmail.com</p>
                <p className="text-sm text-foreground hover:underline mt-1 cursor-pointer transition-all" onClick={() => window.location.href = "mailto:mrinalanandiem@gmail.com"}>Send a message</p>
              </div>
            </div>

            <div className="glass-card p-8 rounded-2xl flex items-start space-x-6">
              <div className="h-12 w-12 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                <Phone className="h-6 w-6 text-blue-500" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Phone</h3>
                <p className="text-muted-foreground">+91 9155674769</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 rounded-2xl space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="first-name" className="text-sm font-medium leading-none">First name</label>
                  <Input id="first-name" name="first-name" placeholder="John" required className="bg-background/50 border-border" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="last-name" className="text-sm font-medium leading-none">Last name</label>
                  <Input id="last-name" name="last-name" placeholder="Doe" required className="bg-background/50 border-border" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium leading-none">Email</label>
                <Input id="email" name="email" type="email" placeholder="john@example.com" required className="bg-background/50 border-border" />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium leading-none">Message</label>
                <Textarea id="message" name="message" placeholder="Tell me about your project..." required className="min-h-[150px] bg-background/50 border-border resize-none" />
              </div>

              {formStatus.message && (
                <div className={`p-3 rounded-lg text-sm ${formStatus.type === 'success' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                  {formStatus.message}
                </div>
              )}
              
              <Button type="submit" disabled={isSubmitting} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                {isSubmitting ? (
                  <span className="flex items-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="mr-2 h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full"
                    />
                    Sending...
                  </span>
                ) : (
                  <span className="flex items-center">
                    Send Message <Send className="ml-2 h-4 w-4" />
                  </span>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
