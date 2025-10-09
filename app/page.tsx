import dynamic from "next/dynamic"
import { Suspense } from "react"

const Navigation = dynamic(() => import("@/components/navigation").then(m => m.Navigation))
const Footer = dynamic(() => import("@/components/footer").then(m => m.Footer))
const HeroSection = dynamic(() => import("@/components/hero-section").then(m => m.HeroSection), { loading: () => null })
const AboutSection = dynamic(() => import("@/components/about-section").then(m => m.AboutSection), { loading: () => null })
const EventsSection = dynamic(() => import("@/components/events-section").then(m => m.EventsSection), { loading: () => null })
const ContactSection = dynamic(() => import("@/components/contact-section").then(m => m.ContactSection), { loading: () => null })

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <Navigation />
      <Suspense fallback={<div className="h-[60vh]" />}> 
        <HeroSection />
      </Suspense>
      <Suspense fallback={<div className="h-24" />}> 
        <AboutSection />
      </Suspense>
      <Suspense fallback={<div className="h-24" />}> 
        <EventsSection />
      </Suspense>
      <Suspense fallback={<div className="h-24" />}> 
        <ContactSection />
      </Suspense>
      <Footer />
    </main>
  )
}
