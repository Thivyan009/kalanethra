"use client"

import { Card } from "@/components/ui/card"
import { useScrollAnimation, useScrollAnimationMultiple } from "@/hooks/use-scroll-animation"

export function CultureSection() {
  const culturalElements = [
    {
      title: "Classical Dance",
      description: "Bharatanatyam and traditional Tamil dance forms",
      image: "/bharatanatyam-classical-dance.jpg",
    },
    {
      title: "Traditional Music",
      description: "Carnatic music and devotional songs",
      image: "/carnatic-music-veena.jpg",
    },
    {
      title: "Tamil Literature",
      description: "Ancient texts and contemporary poetry",
      image: "/tamil-ancient-manuscripts.jpg",
    },
    {
      title: "Festive Celebrations",
      description: "Pongal, Deepavali, and cultural festivals",
      image: "/pongal-festival-celebration.jpg",
    },
  ]

  const { elementRef: sectionRef, isVisible: sectionVisible } = useScrollAnimation()
  const { setElementRef, visibleItems } = useScrollAnimationMultiple(culturalElements.length + 10) // +10 for the knowledge items

  return (
    <section 
      ref={sectionRef}
      id="culture" 
      className={`py-32 bg-gradient-to-br from-background via-muted/20 to-background relative overflow-hidden transition-all duration-1000 ${
        sectionVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/10 via-transparent to-primary/10"></div>
      
      {/* Floating Cultural Elements */}
      <div className="absolute top-20 left-20 w-6 h-6 accent-gradient rounded-full animate-float opacity-50"></div>
      <div className="absolute top-40 right-32 w-4 h-4 primary-gradient rounded-full animate-float-delayed opacity-60"></div>
      <div className="absolute bottom-40 left-32 w-8 h-8 gold-gradient rounded-full animate-float opacity-40"></div>
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 scroll-animate">
          <h2 className="text-6xl md:text-8xl font-bold mb-8 premium-heading text-balance">
            <span className="text-gradient">Our Cultural</span>
            <br />
            <span className="text-gradient-gold">Tapestry</span>
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed text-pretty">
            Immerse yourself in the diverse expressions of Tamil culture - from classical arts to modern interpretations of our timeless traditions.
          </p>
          <div className="flex items-center justify-center gap-4 mt-8">
            <div className="w-16 h-1 primary-gradient rounded-full"></div>
            <span className="text-lg text-accent font-bold text-gradient">தமிழ் பண்பாடு</span>
            <div className="w-16 h-1 primary-gradient rounded-full"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {culturalElements.map((element, index) => (
            <Card
              key={index}
              ref={setElementRef(index)}
              className={`overflow-hidden group hover:shadow-2xl transition-all duration-500 bg-card/80 glass-effect border border-border/50 card-hover scroll-animate ${
                visibleItems[index] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={element.image || "/placeholder.svg"}
                  alt={element.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-3 premium-heading text-balance">
                    <span className="text-gradient-gold">{element.title}</span>
                  </h3>
                  <p className="text-sm text-white/90 text-pretty leading-relaxed">{element.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Enhanced Knowledge Section */}
        <div className="mt-24">
          <Card 
            ref={setElementRef(4)}
            className={`p-10 md:p-16 bg-card/80 glass-effect border border-border/50 modern-shadow-xl scroll-animate ${
              visibleItems[4] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h3 className="text-4xl md:text-5xl font-bold mb-8 text-center premium-heading text-balance">
              <span className="text-gradient">The Ten Heads of Knowledge</span>
            </h3>
            <p className="text-center text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed text-pretty text-lg">
              Symbolizing mastery over the six Shastras and four Vedas, Ravana's ten heads represent the pinnacle of knowledge and wisdom in ancient Tamil culture.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {[
                "Rig Veda",
                "Yajur Veda",
                "Sama Veda",
                "Atharva Veda",
                "Nyaya",
                "Vaisheshika",
                "Sankhya",
                "Yoga",
                "Mimamsa",
                "Vedanta",
              ].map((knowledge, index) => (
                <div
                  key={index}
                  ref={setElementRef(index + 5)}
                  className={`bg-card/50 glass-effect p-6 rounded-xl text-center hover:bg-accent/20 transition-all duration-300 border border-border/30 card-hover scroll-animate ${
                    visibleItems[index + 5] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  <span className="font-bold text-foreground text-gradient">{knowledge}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
