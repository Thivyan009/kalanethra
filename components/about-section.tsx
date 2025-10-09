"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Award, Calendar, MapPin, Heart, ArrowRight, Clock, Users, Image as ImageIcon, Eye, Share2, Heart as HeartIcon, Play, Star, CheckCircle, Circle } from "lucide-react"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"

export function AboutSection() {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set())
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const [showAll, setShowAll] = useState(false)

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0')
            setVisibleCards(prev => new Set([...prev, index]))
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
      }
    )

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  const timelineEvents = [
    {
      id: 1,
      title: "Pongal Festival 2024",
      description: "Traditional harvest festival celebration with community cooking, cultural performances, and traditional games",
      date: "January 15, 2024",
      time: "6:00 AM - 8:00 PM",
      location: "SLIIT Main Campus",
      status: "completed",
      attendees: "200+",
      highlights: ["Traditional cooking", "Cultural performances", "Community games"],
      image: "/pongal-festival-celebration.jpg"
    },
    {
      id: 2,
      title: "Tamil New Year Celebration",
      description: "Welcoming the Tamil New Year with traditional rituals, prayers, and cultural programs",
      date: "April 14, 2024",
      time: "6:00 AM - 10:00 PM",
      location: "SLIIT Cultural Center",
      status: "completed",
      attendees: "150+",
      highlights: ["New Year prayers", "Traditional rituals", "Cultural programs"],
      image: "/tamil-new-year-celebration-with-traditional-decora.jpg"
    },
    {
      id: 3,
      title: "Bharatanatyam Workshop Series",
      description: "Intensive workshop series teaching classical Bharatanatyam dance fundamentals and advanced techniques",
      date: "May 5-25, 2024",
      time: "Weekends 2:00 PM - 5:00 PM",
      location: "SLIIT Dance Studio",
      status: "completed",
      attendees: "25",
      highlights: ["Basic steps", "Mudras", "Expression training"],
      image: "/bharatanatyam-classical-dance.jpg"
    },
    {
      id: 4,
      title: "Carnatic Music Concert",
      description: "Beautiful rendition of classical Tamil music featuring students and professional musicians",
      date: "June 20, 2024",
      time: "7:00 PM - 9:30 PM",
      location: "SLIIT Auditorium",
      status: "completed",
      attendees: "180+",
      highlights: ["Student performances", "Professional musicians", "Traditional instruments"],
      image: "/carnatic-music-veena.jpg"
    },
    {
      id: 5,
      title: "Sangam Literature Workshop",
      description: "Deep dive into classical Tamil literature with focus on Sangam poetry and Thirukkural",
      date: "July 15, 2024",
      time: "6:00 PM - 8:00 PM",
      location: "SLIIT Library",
      status: "upcoming",
      attendees: "30",
      highlights: ["Sangam poetry", "Thirukkural study", "Literary analysis"],
      image: "/tamil-script-and-ancient-palm-leaf-manuscripts.jpg"
    },
    {
      id: 6,
      title: "Cultural Heritage Exhibition",
      description: "Showcasing ancient Tamil artifacts, manuscripts, and cultural artifacts",
      date: "August 10, 2024",
      time: "10:00 AM - 6:00 PM",
      location: "SLIIT Exhibition Hall",
      status: "upcoming",
      attendees: "100+",
      highlights: ["Ancient artifacts", "Manuscripts", "Cultural displays"],
      image: "/tamil-ancient-manuscripts.jpg"
    }
  ]


  const galleryItems = [
    {
      id: 1,
      title: "Bharatanatyam Performance",
      description: "Traditional classical dance performance at our cultural festival",
      image: "/bharatanatyam-classical-dance.jpg",
      category: "Performing Arts",
      date: "March 2024",
      likes: 156,
      views: 1234,
      type: "image"
    },
    {
      id: 2,
      title: "Carnatic Music Concert",
      description: "Beautiful rendition of classical Tamil music by our students",
      image: "/carnatic-music-veena.jpg",
      category: "Music",
      date: "February 2024",
      likes: 203,
      views: 1876,
      type: "video"
    },
    {
      id: 3,
      title: "Pongal Festival Celebration",
      description: "Community celebration of the harvest festival with traditional rituals",
      image: "/pongal-festival-celebration.jpg",
      category: "Festivals",
      date: "January 2024",
      likes: 289,
      views: 2156,
      type: "image"
    },
    {
      id: 4,
      title: "Tamil Literature Workshop",
      description: "Interactive session on Sangam poetry and classical literature",
      image: "/tamil-script-and-ancient-palm-leaf-manuscripts.jpg",
      category: "Literature",
      date: "April 2024",
      likes: 134,
      views: 987,
      type: "image"
    },
    {
      id: 5,
      title: "Traditional Music Class",
      description: "Learning classical instruments with our expert instructors",
      image: "/classical-indian-music-concert.jpg",
      category: "Education",
      date: "March 2024",
      likes: 178,
      views: 1456,
      type: "video"
    },
    {
      id: 6,
      title: "Cultural Heritage Exhibition",
      description: "Showcasing ancient Tamil artifacts and manuscripts",
      image: "/tamil-ancient-manuscripts.jpg",
      category: "Heritage",
      date: "May 2024",
      likes: 245,
      views: 1987,
      type: "image"
    }
  ]

  // sacredGatherings section removed

  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      {/* Background gradient effects */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 -right-40 w-80 h-80 primary-gradient/5 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 accent-gradient/5 rounded-full blur-3xl animate-float-slow"></div>
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 glass-effect border-primary/30 text-primary">
            <MapPin className="w-3 h-3 mr-2" />
            SLIIT Tamil Community
          </Badge>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 premium-heading">
            <span className="text-gradient-gold">Tamil Cultural Heritage</span>
          </h2>
          
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed modern-text mb-8">
            Kalanethra celebrates the timeless beauty of Tamil classical arts, literature, and cultural heritage. 
            We preserve the richness of Sangam literature, Bharatanatyam, Carnatic music, and ancient Tamil wisdom 
            while fostering a vibrant community at SLIIT.
          </p>

          <Separator className="max-w-md mx-auto mb-8" />
          
          <div className="flex items-center justify-center gap-3">
            <div className="w-8 h-0.5 primary-gradient rounded-full"></div>
            <Badge variant="secondary" className="glass-effect">
              <span className="text-xs font-medium">தமிழ் இலக்கியம்</span>
            </Badge>
            <div className="w-8 h-0.5 primary-gradient rounded-full"></div>
          </div>
        </div>

        {/* Event Timeline Section - Vertical Alternating */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 premium-heading">
              <span className="text-gradient">Our Journey</span>
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto modern-text">
              Celebrating milestones and upcoming events in our Tamil cultural journey
            </p>
          </div>

          <div className="relative">
            {/* Vertical center line (md+) */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-gold opacity-30 -translate-x-1/2"></div>

            <div className="space-y-6 md:space-y-10">
              {(showAll ? timelineEvents : timelineEvents.slice(0, 4)).map((event, index) => {
                const isLeft = index % 2 === 0
                const cardVisible = visibleCards.has(index)
                return (
                  <div key={event.id} className="relative py-1 md:py-2">
                    {/* Row grid */}
                    <div className="md:grid md:grid-cols-2 md:gap-8 items-center">
                      {/* Card column (alternating) */}
                      <div className={`${isLeft ? 'md:col-start-1 md:pr-10' : 'md:col-start-2 md:pl-10'}`}>
                        <div
                          ref={(el) => (cardRefs.current[index] = el)}
                          data-index={index}
                          className={`timeline-card ${cardVisible ? 'visible' : ''}`}
                          style={{ transitionDelay: `${index * 150}ms` }}
                        >
                          <Card className={`group overflow-hidden bg-card/80 glass-effect border border-border/50 hover:shadow-xl transition-all duration-500 ease-out ${cardVisible ? 'shadow-xl scale-100' : 'shadow-none scale-95'}`}>
                            {/* Event Image */}
                            <div className="relative h-40 md:h-44 overflow-hidden">
                              <Image
                                src={event.image}
                                alt={event.title}
                                fill
                                className={`object-cover group-hover:scale-105 transition-all duration-700 ease-out ${cardVisible ? 'scale-100 opacity-100' : 'scale-110 opacity-70'}`}
                                style={{ transitionDelay: `${index * 150 + 200}ms` }}
                              />
                              <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-500 ${cardVisible ? 'opacity-100' : 'opacity-50'}`} />
                              {/* Status Badge */}
                              <div className={`absolute top-4 right-4 transition-all duration-500 ease-out ${cardVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`} style={{ transitionDelay: `${index * 150 + 300}ms` }}>
                                <Badge className={`glass-effect border-white/20 text-white ${event.status === 'completed' ? 'bg-green-500/90' : 'bg-blue-500/90'}`}>
                                  {event.status === 'completed' ? 'Completed' : 'Upcoming'}
                                </Badge>
                              </div>
                              {/* Event Title */}
                              <div className={`absolute bottom-4 left-4 right-4 transition-all duration-500 ease-out ${cardVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: `${index * 150 + 400}ms` }}>
                                <CardTitle className="text-xl font-bold text-white mb-1 group-hover:text-gradient transition-colors">
                                  {event.title}
                                </CardTitle>
                                <CardDescription className="text-white/90 text-sm">
                                  {event.description}
                                </CardDescription>
                              </div>
                            </div>

                            <CardContent className={`p-4 transition-all duration-500 ease-out ${cardVisible ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: `${index * 150 + 500}ms` }}>
                              <div className="space-y-4">
                                {/* Event Details */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                                  <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-primary" />
                                    <span className="text-muted-foreground">Date:</span>
                                    <span className="font-medium text-foreground">{event.date}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-primary" />
                                    <span className="text-muted-foreground">Time:</span>
                                    <span className="font-medium text-foreground">{event.time}</span>
                                  </div>
                                  <div className="flex items-center gap-2 sm:col-span-2">
                                    <MapPin className="w-4 h-4 text-primary" />
                                    <span className="text-muted-foreground">Location:</span>
                                    <span className="font-medium text-foreground">{event.location}</span>
                                  </div>
                                  <div className="flex items-center gap-2 sm:col-span-2">
                                    <Users className="w-4 h-4 text-primary" />
                                    <span className="text-muted-foreground">Attendees:</span>
                                    <span className="font-medium text-foreground">{event.attendees}</span>
                                  </div>
                                </div>

                                <Separator />

                                {/* Highlights */}
                                <div className="space-y-2">
                                  <p className="text-sm font-medium text-foreground">Event Highlights:</p>
                                  <div className="flex flex-wrap gap-2">
                                    {event.highlights.map((highlight, idx) => (
                                      <Badge key={idx} variant="outline" className="text-xs glass-effect border-primary/30 text-primary">
                                        {highlight}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>

                                {/* Action Button */}
                                <Button className={`w-full primary-gradient text-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl ${cardVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`} variant="outline" style={{ transitionDelay: `${index * 150 + 600}ms` }}>
                                  {event.status === 'completed' ? 'View Photos' : 'Join Event'}
                                  <ArrowRight className="w-4 h-4 ml-2" />
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </div>

                      {/* Spacer column for alternating layout on mobile (stacked) */}
                      <div className="hidden md:block"></div>
                    </div>

                    {/* Center dot (md+) */}
                    <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-4 border-background z-10 items-center justify-center">
                      <div className={`w-3.5 h-3.5 rounded-full timeline-dot ${cardVisible ? 'visible' : ''} ${event.status === 'completed' ? 'primary-gradient' : 'bg-muted-foreground/30'}`}></div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>


        {/* Show more/less for timeline */}
        <div className="mb-20 flex justify-center">
          <Button
            variant="outline"
            className="px-6 primary-gradient text-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            onClick={() => setShowAll((v) => !v)}
          >
            {showAll ? 'Show less' : 'Show more'}
          </Button>
        </div>

        {/* Cultural Gallery Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 premium-heading">
              <span className="text-gradient">Cultural Gallery</span>
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto modern-text">
              Capturing the beauty and essence of Tamil culture through our community events
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item, index) => (
            <Card
                key={item.id}
                className="group overflow-hidden bg-card/80 glass-effect border border-border/50 hover:shadow-xl transition-all duration-300 animate-fade-in-up"
              style={{animationDelay: `${index * 0.1}s`}}
            >
                <div className="relative">
                  <AspectRatio ratio={16/10}>
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Type Indicator */}
                    <div className="absolute top-3 right-3">
                      <Badge className="glass-effect border-white/20 text-white">
                        {item.type === 'video' ? (
                          <Play className="w-3 h-3 mr-1" />
                        ) : (
                          <ImageIcon className="w-3 h-3 mr-1" />
                        )}
                        {item.type}
                      </Badge>
                    </div>

                    {/* Category Badge */}
                    <div className="absolute top-3 left-3">
                      <Badge variant="secondary" className="glass-effect">
                        {item.category}
                      </Badge>
                    </div>

                    {/* Hover Actions */}
                    <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Button size="sm" variant="secondary" className="glass-effect h-8 w-8 p-0 primary-gradient text-white hover:scale-110 transition-transform">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="secondary" className="glass-effect h-8 w-8 p-0 accent-gradient text-white hover:scale-110 transition-transform">
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </AspectRatio>
                </div>

                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div>
                      <CardTitle className="text-lg font-bold text-foreground group-hover:text-gradient transition-colors">
                        {item.title}
                      </CardTitle>
                      <CardDescription className="text-sm text-muted-foreground mt-1">
                        {item.description}
                      </CardDescription>
                    </div>

                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{item.date}</span>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          <HeartIcon className="w-3 h-3" />
                          {item.likes}
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          {item.views}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
              </div>

        {/* Sacred Gatherings section removed */}

        {/* Call to Action */}
        <Card className="p-8 md:p-12 bg-card/80 glass-effect border border-border/50 modern-shadow-xl animate-fade-in-up text-center">
          <CardContent>
            <div className="max-w-2xl mx-auto">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 premium-heading">
                <span className="text-gradient">Join Our Cultural Journey</span>
              </h3>
              <p className="text-muted-foreground mb-6 modern-text">
                Become part of a vibrant community dedicated to preserving and celebrating Tamil heritage. 
                Together, we can ensure that the wisdom of our ancestors continues to inspire future generations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="primary-gradient text-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                  <Users className="w-4 h-4 mr-2" />
                  Join Community
                </Button>
                <Button className="accent-gradient text-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                  <Calendar className="w-4 h-4 mr-2" />
                  Attend Events
                </Button>
                <Button className="gold-gradient text-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                  <Award className="w-4 h-4 mr-2" />
                  Learn Arts
                </Button>
              </div>
            </div>
          </CardContent>
          </Card>
      </div>
    </section>
  )
}