"use client"

import { useRef } from "react"
import { useGSAP } from "@/hooks/use-gsap"

const experiences = [
  {
    period: "Jan 2025 — Apr 2025",
    role: "Web Development Intern",
    company: "Company / Startup Name",
    description:
      "Worked as a Web Development Intern where I built responsive user interfaces and integrated frontend components with backend APIs. Contributed to real-world features, fixed UI bugs, improved performance, and collaborated with senior developers using Git and agile workflows.",
    highlights: [
      "Built reusable React components",
      "Integrated REST APIs with frontend",
      "Improved UI responsiveness & accessibility",
      "Used Git/GitHub for version control",
    ],
    tags: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Git"],
  },
  {
    period: "Currently",
    role: "Looking for Opportunities",
    company: "Frontend / Full Stack Developer",
    description:
      "Actively seeking entry-level or internship opportunities as a Frontend or Full Stack Web Developer where I can contribute, learn from experienced engineers, and build scalable real-world applications.",
    highlights: [
      "Strong fundamentals in JavaScript & React",
      "Hands-on MERN stack project experience",
      "Quick learner with problem-solving mindset",
    ],
    tags: ["React", "Next.js", "Node.js", "MongoDB"],
  },
]

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const items = timelineRef.current?.querySelectorAll(".experience-item")

      return {
        trigger: sectionRef.current,
        from: items || [],
        animation: {
          x: -40,
          opacity: 0,
          duration: 0.7,
          stagger: 0.2,
          ease: "power3.out",
        },
        scrollTrigger: {
          start: "top 75%",
        },
      }
    },
    { scope: sectionRef },
  )

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative bg-muted/30 px-6 py-32"
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-16 text-5xl font-bold tracking-tight text-foreground md:text-6xl">
          Experience
        </h2>

        <div ref={timelineRef} className="relative space-y-14">
          <div className="absolute left-0 top-0 hidden h-full w-px bg-border md:block" />

          {experiences.map((exp, index) => (
            <div key={index} className="experience-item relative md:pl-12">
              <div className="absolute left-0 top-3 hidden h-3 w-3 -translate-x-[6px] rounded-full border-2 border-foreground bg-background md:block" />

              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">{exp.period}</p>
                  <h3 className="text-2xl font-bold text-foreground">
                    {exp.role}
                  </h3>
                  <p className="text-lg font-semibold text-muted-foreground">
                    {exp.company}
                  </p>
                </div>

                <p className="leading-relaxed text-muted-foreground">
                  {exp.description}
                </p>

                <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
                  {exp.highlights.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-2">
                  {exp.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="rounded-full border border-border bg-background px-3 py-1 text-sm text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
