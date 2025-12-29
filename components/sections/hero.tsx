"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const socialsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power4.out" } })
        .from(titleRef.current, { y: 120, opacity: 0, duration: 1.2 })
        .from(subtitleRef.current, { y: 40, opacity: 0, duration: 0.8 }, "-=0.6")
        .from(ctaRef.current, { scale: 0.95, opacity: 0, duration: 0.6 }, "-=0.4")
        .from(
          socialsRef.current?.children || [],
          { y: 20, opacity: 0, stagger: 0.1 },
          "-=0.3",
        )

      gsap.to(containerRef.current, {
        opacity: 0.9,
        y: 120,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })

      const handleMouseMove = (e: MouseEvent) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20
        const y = (e.clientY / window.innerHeight - 0.5) * 20

        gsap.to(titleRef.current, {
          x,
          y,
          duration: 0.4,
          ease: "power3.out",
        })
      }

      window.addEventListener("mousemove", handleMouseMove)
      return () => window.removeEventListener("mousemove", handleMouseMove)
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6 py-20"
    >
      {/* Light blue glass overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-sky-50/40 via-transparent to-transparent dark:from-sky-950/20" />

      {/* Soft ambient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-sky-400/10 blur-[120px]" />
        <div className="absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-blue-500/10 blur-[160px]" />
      </div>

      <div className="relative mx-auto max-w-5xl text-center">
        <h1
          ref={titleRef}
          className="mb-6 text-6xl font-extrabold tracking-tight text-foreground md:text-7xl lg:text-8xl drop-shadow-[0_20px_40px_rgba(56,189,248,0.12)]"
        >
          Utkarsh Kumar <br />
          <span className="text-muted-foreground">Full Stack Developer</span>
        </h1>

        <p
          ref={subtitleRef}
          className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-slate-500 dark:text-slate-400 md:text-xl"
        >
          I build scalable, accessible, and performance-focused web applications
          using React, TypeScript, Node.js, and modern architecture.
        </p>

        <div ref={ctaRef} className="mb-16 flex items-center justify-center gap-4">
          <Button
            size="lg"
            onClick={() => scrollToSection("projects")}
            className="group relative overflow-hidden shadow-xl shadow-sky-500/20 transition-shadow hover:shadow-sky-500/30"
          >
            View Work
          </Button>

          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection("contact")}
            className="border-border/60 hover:border-sky-400/40 hover:bg-sky-500/5"
          >
            Get in touch
          </Button>
        </div>

        <div ref={socialsRef} className="flex items-center justify-center gap-6">
          {[Github, Linkedin, Mail].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="group rounded-full bg-white/60 dark:bg-white/5 p-3 text-muted-foreground backdrop-blur-md shadow-md shadow-sky-500/10 transition hover:-translate-y-1 hover:text-sky-500 hover:shadow-sky-500/30"
            >
              <Icon className="h-6 w-6" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
