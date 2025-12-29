"use client"

import { useEffect, useRef, type MutableRefObject } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

interface UseGSAPOptions {
  dependencies?: any[]
  scope?: MutableRefObject<HTMLElement | null>
  revertOnUpdate?: boolean
}

interface AnimationConfig {
  trigger?: HTMLElement | null
  from?: gsap.TweenTarget
  to?: gsap.TweenTarget
  animation?: gsap.TweenVars
  scrollTrigger?: ScrollTrigger.Vars
}

/**
 * Custom hook for GSAP animations with ScrollTrigger support
 * Handles cleanup and re-initialization automatically
 *
 * @param callback - Function that returns animation config or performs GSAP animations
 * @param options - Hook options including dependencies and scope
 */
export function useGSAP(callback: () => AnimationConfig | void, options: UseGSAPOptions = {}) {
  const { dependencies = [], scope, revertOnUpdate = true } = options
  const contextRef = useRef<gsap.Context | null>(null)

  useEffect(() => {
    // Create GSAP context for automatic cleanup
    contextRef.current = gsap.context(() => {
      const config = callback()

      if (config && typeof config === "object") {
        const { trigger, from, animation = {}, scrollTrigger = {} } = config

        if (from) {
          // Create ScrollTrigger animation
          gsap.from(from, {
            ...animation,
            scrollTrigger: {
              trigger: trigger || from,
              start: "top 80%",
              toggleActions: "play none none reverse",
              ...scrollTrigger,
            },
          })
        }
      }
    }, scope?.current || undefined)

    return () => {
      // Cleanup all animations and ScrollTriggers
      contextRef.current?.revert()
    }
  }, dependencies)

  return contextRef
}

/**
 * Hook for creating timeline-based animations
 * Useful for complex, sequenced animations
 */
export function useGSAPTimeline(options: UseGSAPOptions = {}) {
  const { dependencies = [], scope } = options
  const timelineRef = useRef<gsap.core.Timeline | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      timelineRef.current = gsap.timeline({ paused: true })
    }, scope?.current || undefined)

    return () => ctx.revert()
  }, dependencies)

  return timelineRef
}
