"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useEffect, useMemo, useState } from "react"
import { useMouseParallax } from "@/hooks/use-parallax"

export function HeroSection() {
  const [typedText, setTypedText] = useState("")
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  
  const words = ["Kalanethra", "கலாநேத்ரா", "Kalanethra"]
  const typingSpeed = 150
  const deletingSpeed = 100
  const pauseTime = 2000
  
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const mousePosition = useMouseParallax()

  useEffect(() => {
    if (typeof window === "undefined") return
    setIsMounted(true)
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setPrefersReducedMotion(mq.matches)
    update()
    mq.addEventListener?.("change", update)
    return () => mq.removeEventListener?.("change", update)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) {
      setTypedText(words[0])
      return
    }
    const timer = setTimeout(() => {
      const currentWord = words[currentWordIndex]
      
      if (!isDeleting && !isPaused) {
        if (typedText.length < currentWord.length) {
          setTypedText(currentWord.substring(0, typedText.length + 1))
        } else {
          setIsPaused(true)
          setTimeout(() => setIsDeleting(true), pauseTime)
        }
      } else if (isDeleting && !isPaused) {
        if (typedText.length > 0) {
          setTypedText(typedText.substring(0, typedText.length - 1))
        } else {
          setIsDeleting(false)
          setCurrentWordIndex((prev) => (prev + 1) % words.length)
        }
      }
      
      if (isPaused) {
        setIsPaused(false)
      }
    }, isPaused ? pauseTime : isDeleting ? deletingSpeed : typingSpeed)

    return () => clearTimeout(timer)
  }, [typedText, currentWordIndex, isDeleting, isPaused, prefersReducedMotion])

  return (
    <section id="home" className="relative min-h-[90vh] md:min-h-screen flex items-start md:items-center hero-section overflow-hidden pt-20 sm:pt-24">
      {/* Enhanced parallax background elements */}
      <div className="absolute inset-0 subtle-pattern"></div>
      
      {/* Minimal floating particles (disabled if reduced motion, deferred until mounted) */}
      {isMounted && !prefersReducedMotion && (
        <div className="pointer-events-none absolute inset-0 hidden sm:block">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-primary/20 rounded-full animate-float-slow"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + (i % 3) * 20}%`,
                animationDelay: `${i * 2}s`,
                animationDuration: `12s`
              }}
            />
          ))}
        </div>
      )}
      
      {/* Tamil-inspired animated gradient orbs (reduced motion: static, deferred until mounted) */}
      {isMounted && (
        <div className="pointer-events-none absolute inset-0 hidden sm:block">
          {/* Primary brown orb */}
          <div 
            className="absolute -top-40 -left-40 w-80 h-80 primary-gradient/15 rounded-full blur-3xl"
            style={{ transform: `translate(${prefersReducedMotion ? 0 : mousePosition.x * 0.1}px, ${prefersReducedMotion ? 0 : mousePosition.y * 0.1}px)` }}
          ></div>
          
          {/* Accent sepia orb */}
          <div 
            className="absolute -bottom-40 -right-40 w-96 h-96 accent-gradient/12 rounded-full blur-3xl"
            style={{ transform: `translate(${prefersReducedMotion ? 0 : -mousePosition.x * 0.05}px, ${prefersReducedMotion ? 0 : -mousePosition.y * 0.05}px)` }}
          ></div>
          
          {/* Gold orb */}
          <div 
            className="absolute top-1/4 right-1/4 w-64 h-64 gold-gradient/10 rounded-full blur-3xl"
            style={{ transform: `translate(${prefersReducedMotion ? 0 : mousePosition.x * 0.08}px, ${prefersReducedMotion ? 0 : -mousePosition.y * 0.08}px)` }}
          ></div>
          
          {/* Warm brown orb */}
          <div 
            className="absolute bottom-1/4 left-1/3 w-48 h-48 bg-gradient-to-br from-[oklch(0.55_0.03_40)]/12 to-[oklch(0.50_0.04_35)]/8 rounded-full blur-3xl"
            style={{ transform: `translate(${prefersReducedMotion ? 0 : -mousePosition.x * 0.06}px, ${prefersReducedMotion ? 0 : mousePosition.y * 0.06}px)` }}
          ></div>
        </div>
      )}

      {/* Brown Mandala PNG Images - Top Left Corner - Lazy loaded after mount */}
      {isMounted && (
        <div className="absolute -top-56 -left-56 w-[448px] h-[448px] opacity-25 pointer-events-none hidden sm:block">
          <Image
            src="/mandala-brown.png"
            alt="Decorative mandala"
            width={448}
            height={448}
            className="animate-spin-slow"
            style={{ animationDuration: '20s' }}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
          />
        </div>
      )}

      {/* Brown Mandala PNG Images - Bottom Right Corner - Lazy loaded after mount */}
      {isMounted && (
        <div className="absolute -bottom-64 -right-64 w-[512px] h-[512px] opacity-25 pointer-events-none hidden sm:block">
          <Image
            src="/mandala-brown.png"
            alt="Decorative mandala"
            width={512}
            height={512}
            className="animate-spin-slow"
            style={{ animationDuration: '22s' }}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
          />
        </div>
      )}

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl">
        <div className="grid gap-8 sm:gap-10 lg:gap-16 md:grid-cols-2 items-center">
          {/* Left: Heading, description, CTAs */}
          <div className="space-y-5 sm:space-y-6 animate-fade-in-up">
            <div className="inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 glass-effect rounded-full border border-border/50 w-max">
              <div className="w-2 h-2 bg-primary/60 rounded-full mr-3"></div>
              <span className="text-sm font-medium text-muted-foreground">SLIIT தமிழ் பேசும் மாணவர்களின் சமூகம்</span>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <h1 className="premium-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] sm:leading-[0.95] tracking-tight">
                <span className="text-gradient-gold min-h-[1.2em] inline-block">
                  {typedText}
                  <span className="animate-pulse">|</span>
                </span>
              </h1>
              <p className="modern-text text-lg sm:text-xl md:text-2xl text-muted-foreground animate-slide-in-left">
                தமிழ் கலாச்சார பாரம்பரியம்
              </p>
            </div>

            <p className="modern-text text-sm sm:text-base md:text-lg text-muted-foreground/90 max-w-xl">
              பாரம்பரிய, கலை,, இலக்கியங்கள் மற்றும் மரபுகளை கொண்டாடவும் பரதநாட்டியம், கர்நாடக இசை மற்றும் ஒப்பற்ற தமிழ் ஞானத்தை பாதுகாக்க எங்களோடு இணையுங்கள்.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-1 sm:pt-2">
              <Button 
                size="lg" 
                className="primary-gradient text-white font-semibold px-6 sm:px-8 py-5 sm:py-6 modern-shadow-xl hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl" 
                asChild
              >
                <a href="#contact">
                  எங்கள் குழுமத்தில் இணைய
                </a>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="accent-gradient text-white font-semibold px-6 sm:px-8 py-5 sm:py-6 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl" 
                asChild
              >
                <a href="#events">
                  எங்கள் கலாச்சாரத்தை நாடியறிய
                </a>
              </Button>
            </div>

            {/* Stats */}
            <div className="pt-4 sm:pt-6 flex flex-wrap items-center gap-x-6 sm:gap-x-8 gap-y-2 sm:gap-y-3 text-xs sm:text-sm text-muted-foreground">
              <div className="inline-flex items-baseline gap-2">
                <span className="text-2xl font-bold text-gradient">500+</span>
                <span className="modern-text">உறுப்பினர்கள்</span>
              </div>
              <span className="text-accent">•</span>
              <div className="inline-flex items-baseline gap-2">
                <span className="text-2xl font-bold text-gradient">40+</span>
                <span className="modern-text">நிகழ்வுகள்</span>
              </div>
              <span className="text-accent">•</span>
              <div className="inline-flex items-baseline gap-2">
                <span className="text-2xl font-bold text-gradient">10+</span>
                <span className="modern-text">ஆண்டுகள்</span>
              </div>
            </div>
          </div>

          {/* Right: Hero visual with Tamil-inspired effects */}
          <div className="relative mt-6 md:mt-0">
            {/* Tamil-style glow effects */}
            <div className="absolute -inset-8 hidden md:block rounded-[2.5rem] primary-gradient/8 blur-3xl"></div>
            <div className="absolute -inset-4 hidden md:block rounded-[2rem] gold-gradient/6 blur-2xl"></div>
            
            {/* Main image container */}
            <div className="relative rounded-xl sm:rounded-[1.75rem] overflow-hidden modern-shadow-xl">
              {/* Tamil-style mesh overlay */}
              <div className="absolute inset-0 tamil-mesh opacity-25"></div>
              
              {/* Grid overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
              
              {/* Image */}
              <div className="relative h-[260px] sm:h-[360px] md:h-[480px] lg:h-[560px]">
                <Image
                  src="/images/ravana-hero.jpg"
                  alt="Kalanethra cultural performance"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
                  quality={85}
                  fetchPriority="high"
                />
              </div>
              
              {/* Enhanced cultural symbols with Tamil colors */}
              <div className="absolute top-4 right-4 w-8 h-8 primary-gradient/25 rounded-full flex items-center justify-center backdrop-blur-sm border border-border/30">
                <span className="text-xs font-bold text-primary">த</span>
              </div>
              <div className="absolute bottom-4 left-4 w-8 h-8 accent-gradient/25 rounded-full flex items-center justify-center backdrop-blur-sm border border-border/30">
                <span className="text-xs font-bold text-accent">க</span>
              </div>
              
              {/* Additional decorative elements */}
              <div className="absolute top-8 left-8 w-3 h-3 bg-gradient-to-br from-[oklch(0.45_0.04_35)]/30 to-[oklch(0.50_0.04_40)]/20 rounded-full blur-sm"></div>
              <div className="absolute bottom-8 right-8 w-2 h-2 bg-gradient-to-br from-[oklch(0.50_0.04_30)]/30 to-[oklch(0.55_0.03_35)]/20 rounded-full blur-sm"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Simple scroll indicator */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 hidden xs:block">
        <div className="flex flex-col items-center gap-2 text-muted-foreground/50">
          <div className="w-6 h-10 border border-muted-foreground/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-muted-foreground/50 rounded-full mt-2"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
