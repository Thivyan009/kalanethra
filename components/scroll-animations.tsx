"use client"

import type React from "react"

import { useEffect, useRef } from "react"
import { animate, inView, scroll } from "motion"

interface ParallaxProps {
  children: React.ReactNode
  speed?: number
  className?: string
}

export function Parallax({ children, speed = 0.5, className }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const cleanup = scroll(({ y }) => {
      const rect = element.getBoundingClientRect()
      const elementTop = rect.top + window.scrollY
      const elementHeight = rect.height
      const windowHeight = window.innerHeight

      // Only apply parallax when element is in viewport
      if (rect.top < windowHeight && rect.bottom > 0) {
        const progress = (window.scrollY - elementTop + windowHeight) / (windowHeight + elementHeight)
        const translateY = progress * speed * 100
        element.style.transform = `translateY(${translateY}px)`
      }
    })

    return cleanup
  }, [speed])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

interface ScrollRevealProps {
  children: React.ReactNode
  className?: string
  direction?: "up" | "down" | "left" | "right"
  distance?: number
  duration?: number
  delay?: number
}

export function ScrollReveal({
  children,
  className,
  direction = "up",
  distance = 50,
  duration = 0.8,
  delay = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const getInitialTransform = () => {
      switch (direction) {
        case "up":
          return `translateY(${distance}px)`
        case "down":
          return `translateY(-${distance}px)`
        case "left":
          return `translateX(${distance}px)`
        case "right":
          return `translateX(-${distance}px)`
        default:
          return `translateY(${distance}px)`
      }
    }

    // Set initial state
    element.style.opacity = "0"
    element.style.transform = getInitialTransform()

    const cleanup = inView(
      element,
      () => {
        animate(
          element,
          {
            opacity: 1,
            transform: "translateY(0px) translateX(0px)",
          },
          {
            duration,
            delay,
            easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
          },
        )
      },
      { margin: "-10%" },
    )

    return cleanup
  }, [direction, distance, duration, delay])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

interface StaggeredRevealProps {
  children: React.ReactNode
  className?: string
  staggerDelay?: number
}

export function StaggeredReveal({ children, className, staggerDelay = 0.1 }: StaggeredRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const childElements = Array.from(element.children) as HTMLElement[]

    // Set initial state for all children
    childElements.forEach((child, index) => {
      child.style.opacity = "0"
      child.style.transform = "translateY(30px)"
    })

    const cleanup = inView(
      element,
      () => {
        childElements.forEach((child, index) => {
          animate(
            child,
            { opacity: 1, transform: "translateY(0px)" },
            {
              duration: 0.6,
              delay: index * staggerDelay,
              easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            },
          )
        })
      },
      { margin: "-20%" },
    )

    return cleanup
  }, [staggerDelay])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

interface FloatingElementProps {
  children: React.ReactNode
  className?: string
  amplitude?: number
  frequency?: number
}

export function FloatingElement({ children, className, amplitude = 10, frequency = 2000 }: FloatingElementProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    let animationId: number

    const float = () => {
      const time = Date.now()
      const y = Math.sin(time / frequency) * amplitude
      element.style.transform = `translateY(${y}px)`
      animationId = requestAnimationFrame(float)
    }

    float()

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId)
      }
    }
  }, [amplitude, frequency])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
