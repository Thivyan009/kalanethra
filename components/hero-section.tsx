"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center hero-section overflow-hidden">
      {/* Subtle patterned backdrop + soft blobs */}
      <div className="absolute inset-0 subtle-pattern"></div>
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 w-80 h-80 primary-gradient/10 rounded-full blur-2xl animate-float"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 accent-gradient/10 rounded-full blur-2xl animate-float-delayed"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 lg:px-12 max-w-7xl">
        <div className="grid gap-10 lg:gap-16 md:grid-cols-2 items-center">
          {/* Left: Heading, description, CTAs */}
          <div className="space-y-6 animate-fade-in-up">
            <div className="inline-flex items-center px-4 py-2 glass-effect rounded-full border border-border/50">
              <span className="text-sm font-medium text-muted-foreground">Tamil Community of SLIIT</span>
            </div>

            <h1 className="premium-heading text-5xl md:text-6xl lg:text-7xl font-bold leading-[0.9] tracking-tight">
              <span className="text-gradient-gold">Kalanethra</span>
            </h1>
            <p className="modern-text text-xl md:text-2xl text-muted-foreground">
              Tamil Cultural Heritage at SLIIT
            </p>

            <p className="modern-text text-base md:text-lg text-muted-foreground/90 max-w-xl">
              Celebrate classical arts, literature, and traditions. Join us to preserve
              <span className="text-gradient font-semibold"> Bharatanatyam</span>,
              <span className="text-gradient font-semibold"> Carnatic music</span>, and timeless Tamil wisdom.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button size="lg" className="primary-gradient text-white btn-enhanced font-semibold px-8 py-6 modern-shadow-xl glow-shadow" asChild>
                <a href="#contact">Join Our Community</a>
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-border text-foreground btn-enhanced glass-effect font-semibold px-8 py-6 hover:bg-secondary/30" asChild>
                <a href="#events">Explore Culture</a>
              </Button>
            </div>

            {/* Compact stats */}
            <div className="pt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted-foreground animate-fade-in-up">
              <div className="inline-flex items-baseline gap-2">
                <span className="text-2xl font-bold text-gradient">500+</span>
                <span className="modern-text">members</span>
              </div>
              <span className="text-accent">•</span>
              <div className="inline-flex items-baseline gap-2">
                <span className="text-2xl font-bold text-gradient">40+</span>
                <span className="modern-text">events/year</span>
              </div>
              <span className="text-accent">•</span>
              <div className="inline-flex items-baseline gap-2">
                <span className="text-2xl font-bold text-gradient">10</span>
                <span className="modern-text">years strong</span>
              </div>
            </div>
          </div>

          {/* Right: Hero visual */}
          <div className="relative animate-fade-in-scale">
            <div className="absolute -inset-6 hidden md:block rounded-[2rem] gold-gradient opacity-20 blur-2xl"></div>
            <div className="relative rounded-[1.75rem] overflow-hidden modern-shadow-xl">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
              <div className="relative h-[360px] sm:h-[420px] md:h-[520px] lg:h-[560px]">
                <Image
                  src="/images/ravana-hero.jpg"
                  alt="Kalanethra cultural performance"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
