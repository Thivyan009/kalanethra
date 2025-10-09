"use client"

import { useEffect, useRef, useState } from 'react'

export function useParallax() {
  const [scrollY, setScrollY] = useState(0)
  const frameRequested = useRef(false)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      // Avoid continuous updates for users who prefer reduced motion
      setScrollY(0)
      return
    }

    const onScroll = () => {
      if (frameRequested.current) return
      frameRequested.current = true
      requestAnimationFrame(() => {
        setScrollY(window.scrollY)
        frameRequested.current = false
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll as EventListener)
  }, [])

  return scrollY
}

export function useMouseParallax() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const frameRequested = useRef(false)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setMousePosition({ x: 0, y: 0 })
      return
    }

    const onMouseMove = (e: MouseEvent) => {
      if (frameRequested.current) return
      frameRequested.current = true
      requestAnimationFrame(() => {
        setMousePosition({
          x: (e.clientX - window.innerWidth / 2) / 50,
          y: (e.clientY - window.innerHeight / 2) / 50,
        })
        frameRequested.current = false
      })
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMouseMove as EventListener)
  }, [])

  return mousePosition
}
