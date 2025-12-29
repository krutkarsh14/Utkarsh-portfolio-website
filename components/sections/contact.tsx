"use client"

import type React from "react"

import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { useGSAP } from "@/hooks/use-gsap"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Send } from "lucide-react"

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useGSAP(
    () => {
      const form = sectionRef.current?.querySelector(".contact-form")

      return {
        trigger: sectionRef.current,
        from: form || undefined,
        animation: {
          y: 50,
          opacity: 0,
          duration: 1,
        },
        scrollTrigger: {
          start: "top 80%",
        },
      }
    },
    { dependencies: [], scope: sectionRef },
  )

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsSubmitting(false)
  }

  return (
    <section id="contact" ref={sectionRef} className="relative bg-background px-6 py-32">
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-5xl font-bold tracking-tight text-foreground md:text-6xl">Get in Touch</h2>
          <p className="text-balance text-lg text-muted-foreground">
            Have a project in mind? Let&apos;s build something great together.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="contact-form space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium text-foreground">
                Name
              </label>
              <Input id="name" name="name" placeholder="Your name" required className="bg-card" />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-foreground">
                Email
              </label>
              <Input id="email" name="email" type="email" placeholder="your@email.com" required className="bg-card" />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="subject" className="text-sm font-medium text-foreground">
              Subject
            </label>
            <Input id="subject" name="subject" placeholder="Project inquiry" required className="bg-card" />
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium text-foreground">
              Message
            </label>
            <Textarea
              id="message"
              name="message"
              placeholder="Tell me about your project..."
              rows={6}
              required
              className="resize-none bg-card"
            />
          </div>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
              {isSubmitting ? (
                "Sending..."
              ) : (
                <>
                  Send Message
                  <Send className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </motion.div>
        </form>

        <div className="mt-16 text-center">
          <p className="text-sm text-muted-foreground">
            Or reach me directly at{" "}
            <a
              href="mailto:hello@example.com"
              className="font-semibold text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground"
            >
              karsh045pk@gmail.com
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
