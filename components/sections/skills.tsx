"use client"

import { useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@/hooks/use-gsap"
import { Card } from "@/components/ui/card"

gsap.registerPlugin(ScrollTrigger)

const skills = [
  { name: "HTML5", category: "Core Web" },
  { name: "CSS3", category: "Core Web" },
  { name: "JavaScript (ES6+)", category: "Core Web" },

  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },

  { name: "Tailwind CSS", category: "Styling" },
  { name: "Bootstrap", category: "Styling" },

  { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" },

  { name: "MongoDB", category: "Database" },

  { name: "Git & GitHub", category: "Tools" },
  { name: "REST APIs", category: "Tools" },
]

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".skill-card")

      // ✅ Set initial state ONCE (no flicker)
      gsap.set(cards, {
        opacity: 1,
        y: 0,
        scale: 1,
      })

      // ✅ Animate when scrolled
      gsap.fromTo(
        cards,
        {
          opacity: 0,
          y: 30,
          scale: 0.97,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          stagger: 0.06,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true, // 🔥 IMPORTANT
          },
        },
      )
    },
    { scope: sectionRef },
  )

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative bg-background px-6 py-32"
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-6 text-5xl font-bold tracking-tight text-foreground md:text-6xl">
          Skills
        </h2>

        <p className="mb-16 max-w-2xl text-lg text-muted-foreground">
          Technologies and tools I use to build modern, responsive, and scalable
          web applications.
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {skills.map((skill, index) => (
            <Card
              key={index}
              className="
                skill-card
                group
                relative
                overflow-hidden
                rounded-xl
                border
                border-border
                bg-card
                p-6
                shadow-md
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-sky-400
                hover:shadow-lg
                hover:shadow-sky-500/20
              "
            >
              <div className="relative z-10">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-sky-400">
                  {skill.category}
                </p>
                <h3 className="text-lg font-semibold text-foreground">
                  {skill.name}
                </h3>
              </div>

              <div className="pointer-events-none absolute inset-0 bg-sky-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
