"use client"

import { useEffect, useRef, useState } from 'react'

interface UseScrollAnimationOptions {
  threshold?: number
  rootMargin?: string
  triggerOnce?: boolean
}

export function useScrollAnimation(options: UseScrollAnimationOptions = {}) {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -100px 0px',
    triggerOnce = true
  } = options

  const [isVisible, setIsVisible] = useState(false)
  const elementRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          if (triggerOnce) {
            observer.unobserve(element)
          }
        } else if (!triggerOnce) {
          setIsVisible(false)
        }
      },
      {
        threshold,
        rootMargin,
      }
    )

    observer.observe(element)

    return () => {
      observer.unobserve(element)
    }
  }, [threshold, rootMargin, triggerOnce])

  return { elementRef, isVisible }
}

export function useScrollAnimationMultiple(
  count: number,
  options: UseScrollAnimationOptions = {}
) {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -100px 0px',
    triggerOnce = true
  } = options

  const [visibleItems, setVisibleItems] = useState<boolean[]>(
    new Array(count).fill(false)
  )
  const elementRefs = useRef<(HTMLElement | null)[]>(new Array(count).fill(null))

  useEffect(() => {
    const elements = elementRefs.current.filter(Boolean)
    if (elements.length === 0) return

    const observers = elements.map((element, index) => {
      if (!element) return null

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleItems(prev => {
              const newVisible = [...prev]
              newVisible[index] = true
              return newVisible
            })
            if (triggerOnce) {
              observer.unobserve(element)
            }
          } else if (!triggerOnce) {
            setVisibleItems(prev => {
              const newVisible = [...prev]
              newVisible[index] = false
              return newVisible
            })
          }
        },
        {
          threshold,
          rootMargin,
        }
      )

      observer.observe(element)
      return observer
    })

    return () => {
      observers.forEach(observer => {
        if (observer) {
          observer.disconnect()
        }
      })
    }
  }, [threshold, rootMargin, triggerOnce, count])

  const setElementRef = (index: number) => (element: HTMLElement | null) => {
    elementRefs.current[index] = element
  }

  return { setElementRef, visibleItems }
}
