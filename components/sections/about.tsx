"use client"

import { useRef } from "react"
import { useGSAP } from "@/hooks/use-gsap"

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const items = contentRef.current?.querySelectorAll(".about-item")

      return {
        trigger: sectionRef.current,
        from: items || [],
        animation: {
          y: 60,
          opacity: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
        },
        scrollTrigger: {
          start: "top 80%",
        },
      }
    },
    { scope: sectionRef },
  )

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-background px-6 py-32"
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-16 text-5xl font-bold tracking-tight text-foreground md:text-6xl">
          About Me
        </h2>

        <div ref={contentRef} className="space-y-8">
          <p className="about-item text-lg leading-relaxed text-muted-foreground md:text-xl">
            I’m <span className="font-semibold text-foreground">Utkarsh Kumar</span>, a passionate Web Developer with a
            strong foundation in frontend development and hands-on experience building real-world web applications.
            I enjoy turning ideas into clean, responsive, and user-friendly interfaces.
          </p>

          <p className="about-item text-lg leading-relaxed text-muted-foreground md:text-xl">
            I’ve completed a <span className="font-semibold text-foreground">Web Development Internship</span>, where I
            worked on building UI components, integrating APIs, fixing bugs, and improving overall performance. This
            experience helped me understand how production-level applications are built and maintained.
          </p>

          <p className="about-item text-lg leading-relaxed text-muted-foreground md:text-xl">
            My core skill set includes <span className="font-semibold text-foreground">HTML, CSS, JavaScript, React,
            Next.js, Node.js, and MongoDB</span>. I focus on writing clean, maintainable code and continuously improving
            my understanding of modern web technologies.
          </p>

          <p className="about-item text-lg leading-relaxed text-muted-foreground md:text-xl">
            Currently, I’m actively looking for <span className="font-semibold text-foreground">Frontend or Full Stack
            Developer opportunities</span> where I can contribute, learn from experienced developers, and grow as a
            professional engineer.
          </p>
        </div>
      </div>
    </section>
  )
}
