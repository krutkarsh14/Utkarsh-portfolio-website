"use client"

import { useRef } from "react"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@/hooks/use-gsap"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    title: "Hospital Appointment Booking System",
    description:
      "A full stack web application that allows patients to book doctor appointments online. Includes user authentication, appointment scheduling, and admin management. Built to understand real-world frontend and backend integration.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Tailwind"],
    image: "/projects/hospital-app.png", // add screenshot here
    github: "https://github.com/yourusername/hospital-appointment-booking",
    live: "https://hospital-appointment-booking-woad.vercel.app/",
  },
 
  {
    title: "Personal Portfolio Website",
    description:
      "My personal developer portfolio showcasing skills, projects, and contact information. Built with modern UI, smooth animations, and responsive design.",
    tags: ["Next.js", "Tailwind CSS", "GSAP"],
    image: "/projects/portfolio.png",
    github: "https://github.com/yourusername/portfolio",
    live: "https://your-portfolio.vercel.app",
  },
]

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".project-card")

      gsap.fromTo(
        cards,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        },
      )
    },
    { scope: sectionRef },
  )

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative bg-background px-6 py-32"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-6 text-5xl font-bold tracking-tight text-foreground md:text-6xl">
          Selected Work
        </h2>

        <p className="mb-16 max-w-2xl text-lg text-muted-foreground">
          A selection of projects that reflect my skills in frontend and
          full-stack web development.
        </p>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="project-card overflow-hidden border border-border bg-card transition-all hover:border-sky-400/40 hover:shadow-xl hover:shadow-sky-500/10"
            >
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-2">
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-col justify-between p-8 lg:p-12">
                    <div>
                      <h3 className="mb-4 text-3xl font-bold text-foreground">
                        {project.title}
                      </h3>

                      <p className="mb-6 leading-relaxed text-muted-foreground">
                        {project.description}
                      </p>

                      <div className="mb-8 flex flex-wrap gap-2">
                        {project.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="rounded-full bg-sky-500/10 px-3 py-1 text-sm font-medium text-sky-400"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <Button size="sm" asChild>
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View Live
                          <ExternalLink className="ml-2 h-4 w-4" />
                        </a>
                      </Button>

                      <Button variant="outline" size="sm" asChild>
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="mr-2 h-4 w-4" />
                          Code
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
