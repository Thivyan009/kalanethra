import dynamic from "next/dynamic"
import { Suspense } from "react"

const Navigation = dynamic(() => import("@/components/navigation").then(m => m.Navigation), { 
  loading: () => <div className="h-16" />
})
const Footer = dynamic(() => import("@/components/footer").then(m => m.Footer), { 
  ssr: false 
})
const HeroSection = dynamic(() => import("@/components/hero-section").then(m => m.HeroSection), { 
  loading: () => <div className="h-[90vh] md:h-screen" />
})
const AboutSection = dynamic(() => import("@/components/about-section").then(m => m.AboutSection), { 
  loading: () => <div className="h-96" />,
  ssr: false 
})
const EventsSection = dynamic(() => import("@/components/events-section").then(m => m.EventsSection), { 
  loading: () => <div className="h-96" />,
  ssr: false 
})
const ContactSection = dynamic(() => import("@/components/contact-section").then(m => m.ContactSection), { 
  loading: () => <div className="h-96" />,
  ssr: false 
})

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <Navigation />
      <HeroSection />
      <Suspense fallback={<div className="h-96" />}> 
        <AboutSection />
      </Suspense>
      <Suspense fallback={<div className="h-96" />}> 
        <EventsSection />
      </Suspense>
      <Suspense fallback={<div className="h-96" />}> 
        <ContactSection />
      </Suspense>
      <Footer />
    </main>
  )
}
