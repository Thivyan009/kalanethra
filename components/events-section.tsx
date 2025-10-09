"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Clock } from "lucide-react"
import { useScrollAnimation, useScrollAnimationMultiple } from "@/hooks/use-scroll-animation"

export function EventsSection() {
  const events = [
    {
      title: "Ravana Festival 2025",
      date: "March 15, 2025",
      time: "6:00 PM - 10:00 PM",
      location: "SLIIT Main Auditorium",
      description:
        "A grand celebration featuring traditional dance, music, and theatrical performances depicting the epic tale of Ravana.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-09%20at%204.06.39%E2%80%AFPM-2rHvxye62W9ehuwhjZUOyLECgqk0Mi.png",
      featured: true,
    },
    {
      title: "Tamil Cultural Night",
      date: "April 8, 2025",
      time: "7:00 PM - 11:00 PM",
      location: "SLIIT Open Grounds",
      description: "An evening of Tamil arts, cuisine, and cultural exhibitions showcasing our rich heritage.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-09%20at%204.06.24%E2%80%AFPM-xlgedxmEufWSy2Tq8OfcI1EnVFnkIZ.png",
      featured: false,
    },
    {
      title: "Classical Music Concert",
      date: "May 20, 2025",
      time: "5:00 PM - 9:00 PM",
      location: "SLIIT Auditorium",
      description: "Experience the divine melodies of Carnatic music and traditional Tamil instruments.",
      image: "/classical-indian-music-concert.jpg",
      featured: false,
    },
  ]

  const { elementRef: sectionRef, isVisible: sectionVisible } = useScrollAnimation()
  const { setElementRef, visibleItems } = useScrollAnimationMultiple(events.length)

  return (
    <section 
      ref={sectionRef}
      id="events" 
      className="py-32 bg-gradient-to-br from-background via-muted/10 to-background relative overflow-hidden"
    >
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-accent/10"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-20 w-6 h-6 primary-gradient rounded-full animate-float opacity-50"></div>
      <div className="absolute top-40 right-32 w-4 h-4 accent-gradient rounded-full animate-float-delayed opacity-60"></div>
      <div className="absolute bottom-40 left-32 w-8 h-8 gold-gradient rounded-full animate-float opacity-40"></div>
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 scroll-animate">
          <div className="relative inline-block mb-8">
            <h2 className="text-6xl md:text-8xl font-bold premium-heading text-balance">
              <span className="text-gradient-gold">Sacred</span>
              <br />
              <span className="text-gradient">Gatherings</span>
            </h2>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-32 h-1 primary-gradient rounded-full"></div>
          </div>
          <p className="text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed text-pretty">
            Join us in celebrating the eternal legacy of Tamil culture through sacred gatherings, 
            mystical performances, and divine celebrations that unite our community.
          </p>
          <div className="flex items-center justify-center gap-6 mt-8">
            <div className="w-20 h-0.5 primary-gradient rounded-full"></div>
            <span className="text-lg text-accent font-bold text-gradient">தமிழ் பண்பாடு</span>
            <div className="w-20 h-0.5 primary-gradient rounded-full"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
          {/* Enhanced Featured Event */}
          <Card 
            ref={setElementRef(0)}
            className={`lg:col-span-2 overflow-hidden group hover:shadow-2xl transition-all duration-500 bg-card/80 glass-effect border border-border/50 relative scroll-animate ${
              visibleItems[0] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            {/* Mystical Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/5 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="grid md:grid-cols-2 gap-0 relative z-10">
              <div className="relative h-80 md:h-auto overflow-hidden">
                <img
                  src={events[0].image || "/placeholder.svg"}
                  alt={events[0].title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute top-6 left-6 ravana-gradient text-primary-foreground px-6 py-3 rounded-full font-bold text-lg animate-ravana-glow shadow-lg">
                  Sacred Gathering
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="text-white text-2xl font-bold font-[family-name:var(--font-playfair)] text-shadow-lg">
                    {events[0].title}
                  </div>
                </div>
              </div>
              <div className="p-10 flex flex-col justify-center bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm">
                <h3 className="text-4xl font-bold mb-6 font-[family-name:var(--font-playfair)] text-balance text-accent">
                  {events[0].title}
                </h3>
                <p className="text-muted-foreground mb-8 leading-relaxed text-pretty text-lg">{events[0].description}</p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-4 text-foreground">
                    <div className="w-12 h-12 ravana-gradient rounded-lg flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Sacred Date</div>
                      <span className="text-lg font-semibold">{events[0].date}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-foreground">
                    <div className="w-12 h-12 ravana-gradient rounded-lg flex items-center justify-center">
                      <Clock className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Divine Time</div>
                      <span className="text-lg font-semibold">{events[0].time}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-foreground">
                    <div className="w-12 h-12 ravana-gradient rounded-lg flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Sacred Ground</div>
                      <span className="text-lg font-semibold">{events[0].location}</span>
                    </div>
                  </div>
                </div>
                <Button variant="gold" size="lg" className="font-bold px-8 py-4 text-lg">
                  Enter the Gathering
                </Button>
              </div>
            </div>
          </Card>

          {/* Enhanced Other Events */}
          {events.slice(1).map((event, index) => (
            <Card 
              key={index} 
              ref={setElementRef(index + 1)}
              className={`overflow-hidden group hover:shadow-xl transition-all duration-500 bg-card/80 glass-effect border border-border/50 scroll-animate ${
                visibleItems[index + 1] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={event.image || "/placeholder.svg"}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 font-[family-name:var(--font-playfair)] text-balance">
                  {event.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed text-pretty">{event.description}</p>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <Calendar className="w-4 h-4 text-accent" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <Clock className="w-4 h-4 text-accent" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <MapPin className="w-4 h-4 text-accent" />
                    <span>{event.location}</span>
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="w-full"
                >
                  Learn More
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
