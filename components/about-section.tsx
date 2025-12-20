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
      title: "பொங்கல் விழா 2024",
      description: "தமிழ் சமூகத்தின் பாரம்பரிய அறுவடைப் பெருவிழா மற்றும் சமூக ஒற்றுமையைக் கொண்டாடும் திருவிழாவாகும். அனைவரும் ஒன்றிணைந்து கொண்டாடும் பண்பாட்டு நிகழ்ச்சிகள், மற்றும் பாரம்பரிய விளையாட்டுகள் ஆகியவை நிகழ்த்தப்படும்.",
      date: "தை 15, 2024",
      time: "காலை 6:00 - மாலை 8:00",
      location: "SLIIT  பிரதான வளாகம்",
      status: "completed",
      attendees: "200+",
      highlights: ["பாரம்பரிய சமையல்", "பண்பாட்டு நிகழ்ச்சிகள்", "சமூக விளையாட்டுகள்"],
      image: "/pongal-festival-celebration.jpg",
      link: "https://www.sliit.lk/blog/𝐊𝐚𝐥𝐚𝐚𝐧𝐞𝐭𝐡𝐫𝐚𝐚-2025-கலாந/"
    },
    {
      id: 2,
      title: "மகா சிவராத்திரி",
      description: "மகா சிவராத்திரி பாரம்பரிய உணர்வுகளுடனும் பண்பாட்டு நிகழ்ச்சிகளுடனும் கொண்டாடும் சிறப்பான நிகழ்வு.",
      date: "சித்திரை 14, 2024",
      time: "காலை 6:00 – இரவு 10:00",
      location: "SLIIT பண்பாட்டு மையம்",
      status: "completed",
      attendees: "150+",
      highlights: ["பிரார்த்தனைகள்", "பாரம்பரிய சடங்குகள்", "பண்பாட்டு நிகழ்ச்சிகள்"],
      image: "/tamil-new-year-celebration-with-traditional-decora.jpg",
      link: "https://www.facebook.com/share/p/1AGjJSF9z1/"
    },
    {
      id: 3,
      title: "கலாநேத்ரா",
      description: "கலாநேத்ரா தமிழ் கலாச்சாரம் மற்றும் பாரம்பரிய கலைகளை கொண்டாடும் மகிழ்ச்சியான நிகழ்வு.",
      date: "மே 5–25, 2024",
      time: "வார இறுதிகள் 2:00 PM – 5:00 PM",
      location: "SLIIT நடன கலையரங்கு",
      status: "completed",
      attendees: "25",
      highlights: ["பாரம்பரிய நடனம்", "இசை நிகழ்ச்சிகள்", "கலாச்சார காட்சிகள்"],
      image: "/bharatanatyam-classical-dance.jpg",
      link: "https://www.sliit.lk/blog/kalaanethraa-2024/"
    },
    {
      id: 4,
      title: "Sports Fiesta",
      description: "மாணவர்களின் விளையாட்டுத் திறன்களை வெளிப்படுத்தும் மகிழ்ச்சியான விளையாட்டு விழா.",
      date: "ஆணி 20, 2024",
      time: "7:00 PM – 9:30 PM",
      location: "SLIIT பிரதான கலையரங்கு",
      status: "completed",
      attendees: "180+",
      highlights: ["விளையாட்டு போட்டிகள்", "அணி விளையாட்டுகள்", "விளையாட்டு நிகழ்ச்சிகள்"],
      image: "/carnatic-music-veena.jpg",
      link: "https://www.facebook.com/share/p/1ASnj8f2r8/"
    },
    {
      id: 5,
      title: "தமிழ் இலக்கியப் பயிற்சி வகுப்பு",
      description: "பண்பாட்டு கவிதை மற்றும் பாரம்பரிய இலக்கியங்களைப் பற்றி கலந்துரையாடும் பயிற்சி நிகழ்ச்சி",
      date: "சித்திரை 2024",
      time: "6:00 PM - 8:00 PM",
      location: "SLIIT Library",
      status: "upcoming",
      attendees: "30",
      highlights: ["சங்க கவிதை", "திருக்குறள் ஆய்வு", "இலக்கிய பகுப்பாய்வு"],
      image: "/tamil-script-and-ancient-palm-leaf-manuscripts.jpg"
    },
    {
      id: 6,
      title: "பண்பாட்டு மரபைப் பிரதிபலிக்கும் கண்காட்சி",
      description: "தமிழ் பழங்காலச் சின்னங்கள் மற்றும் கையெழுத்துப் பதிவுகளின் பார்வையிடல்",
      date: "ஆனி 2024",
      time: "10:00 AM - 6:00 PM",
      location: "SLIIT Exhibition Hall",
      status: "upcoming",
      attendees: "100+",
      highlights: ["பழங்கால சின்னங்கள்", "கையெழுத்துப் பதிவுகள்", "பண்பாட்டு காட்சிகள்"],
      image: "/tamil-ancient-manuscripts.jpg"
    }
  ]


  const galleryItems = [
    {
      id: 1,
      title: "கலாநேத்ரா",
      description: "தமிழ் கலாச்சாரம் மற்றும் பாரம்பரிய கலைகளை கொண்டாடும் நிகழ்வு",
      image: "/bharatanatyam-classical-dance.jpg",
      category: "பண்பாட்டு நடனம்",
      date: "பங்குனி  2024",
      likes: 156,
      views: 1234,
      type: "image",
      link: "https://www.sliit.lk/blog/kalaanethraa-2024/"
    },
    {
      id: 2,
      title: "Sports Fiesta",
      description: "மாணவர்களின் விளையாட்டுத் திறன்களை வெளிப்படுத்தும் விளையாட்டு விழா",
      image: "/carnatic-music-veena.jpg",
      category: "விளையாட்டு",
      date: "மாசி 2024",
      likes: 203,
      views: 1876,
      type: "video",
      link: "https://www.facebook.com/share/p/1ASnj8f2r8/"
    },
    {
      id: 3,
      title: "பொங்கல் பெருவிழா",
      description: "பாரம்பரிய சடங்குகளுடன் சமூக உறவுக ளோடு  இணைந்து கொண்டாடும் அறுவடை பெருவிழா.",
      image: "/pongal-festival-celebration.jpg",
      category: "விழாக்கள்",
      date: "தை 2024",
      likes: 289,
      views: 2156,
      type: "image",
      link: "https://www.sliit.lk/blog/𝐊𝐚𝐥𝐚𝐚𝐧𝐞𝐭𝐡𝐫𝐚𝐚-2025-கலாந/"
    },
    {
      id: 4,
      title: "தமிழ் இலக்கியப் பயிற்சி வகுப்பு",
      description: "பண்பாட்டு கவிதை மற்றும் பாரம்பரிய இலக்கியங்களைப் பற்றி கலந்துரையாடும் பயிற்சி நிகழ்ச்சி",
      image: "/tamil-script-and-ancient-palm-leaf-manuscripts.jpg",
      category: "இலக்கியம்",
      date: "சித்திரை 2024",
      likes: 134,
      views: 987,
      type: "image"
    },
    {
      id: 5,
      title: "பாரம்பரிய இசைக் கல்வி",
      description: "இசை நிபுணர்களுடன் சங்கீத கருவிகளை கற்கும் பயிற்சி",
      image: "/classical-indian-music-concert.jpg",
      category: "கல்வி",
      date: "மாசி 2024",
      likes: 178,
      views: 1456,
      type: "video"
    },
    {
      id: 6,
      title: "பண்பாட்டு மரபைப் பிரதிபலிக்கும் கண்காட்சி",
      description: "தமிழ் பழங்காலச் சின்னங்கள் மற்றும் கையெழுத்துப் பதிவுகளின் பார்வையிடல்",
      image: "/tamil-ancient-manuscripts.jpg",
      category: "பாரம்பரியம்",
      date: "ஆனி 2024",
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
            SLIIT தமிழ் பேசும் குழுமம்
          </Badge>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 premium-heading">
            <span className="text-gradient-gold">தமிழ் கலாச்சார பாரம்பரியம்</span>
          </h2>
          
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed modern-text mb-8">
            தமிழின் எல்லையற்ற செழுமையைப் போற்றும் கலாநேத்ரா- 
            சங்க இலக்கிய, பரதநாட்டியம், கர்நாடக இசை, தமிழரின் பழம்பெரும் ஞானம் ஆகியவற்றை பாதுகாத்து பேணும் SLIIT தமிழ் சமூகமாக நாம் செயல்படுகின்றோம்..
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
              <span className="text-gradient">எங்கள் பயணம்</span>
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto modern-text">
              எமது பண்பாட்டுப் பயணத்தில் ஒளிரும் நினைவுகள் முன்னேற்றங்கள் மற்றும்  வரவிருக்கும் நிகழ்வுகளின் பார்வை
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
                                sizes="(max-width: 768px) 100vw, 50vw"
                                loading="lazy"
                                quality={85}
                              />
                              <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-500 ${cardVisible ? 'opacity-100' : 'opacity-50'}`} />
                              {/* Status Badge */}
                              <div className={`absolute top-4 right-4 transition-all duration-500 ease-out ${cardVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`} style={{ transitionDelay: `${index * 150 + 300}ms` }}>
                                <Badge className={`glass-effect border-white/20 text-white ${event.status === 'completed' ? 'bg-green-500/90' : 'bg-blue-500/90'}`}>
                                  {event.status === 'completed' ? 'நிறைவு' : 'வரவிருக்கும்'}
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
                                    <span className="text-muted-foreground">திகதி:</span>
                                    <span className="font-medium text-foreground">{event.date}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-primary" />
                                    <span className="text-muted-foreground">நேரம்:</span>
                                    <span className="font-medium text-foreground">{event.time}</span>
                                  </div>
                                  <div className="flex items-center gap-2 sm:col-span-2">
                                    <MapPin className="w-4 h-4 text-primary" />
                                    <span className="text-muted-foreground">இடம்:</span>
                                    <span className="font-medium text-foreground">{event.location}</span>
                                  </div>
                                  <div className="flex items-center gap-2 sm:col-span-2">
                                    <Users className="w-4 h-4 text-primary" />
                                    <span className="text-muted-foreground">பங்கேற்ப்பாளர்கள்:</span>
                                    <span className="font-medium text-foreground">{event.attendees}</span>
                                  </div>
                                </div>

                                <Separator />

                                {/* Highlights */}
                                <div className="space-y-2">
                                  <p className="text-sm font-medium text-foreground">நிகழ்ச்சி சிறப்பம்சங்கள்:</p>
                                  <div className="flex flex-wrap gap-2">
                                    {event.highlights.map((highlight, idx) => (
                                      <Badge key={idx} variant="outline" className="text-xs glass-effect border-primary/30 text-primary">
                                        {highlight}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>

                                {/* Action Button */}
                                {event.link ? (
                                  <Button 
                                    className={`w-full primary-gradient text-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl ${cardVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`} 
                                    variant="outline" 
                                    style={{ transitionDelay: `${index * 150 + 600}ms` }}
                                    asChild
                                  >
                                    <a href={event.link} target="_blank" rel="noopener noreferrer">
                                      {event.status === 'completed' ? 'Photos- நிகழ்ச்சியின் சிறப்புக் தருணங்களை பார்வையிட' : 'நிகழ்ச்சியில் கலந்து கொள்ள'}
                                      <ArrowRight className="w-4 h-4 ml-2" />
                                    </a>
                                  </Button>
                                ) : (
                                  <Button className={`w-full primary-gradient text-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl ${cardVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`} variant="outline" style={{ transitionDelay: `${index * 150 + 600}ms` }}>
                                    {event.status === 'completed' ? 'Photos- நிகழ்ச்சியின் சிறப்புக் தருணங்களை பார்வையிட' : 'நிகழ்ச்சியில் கலந்து கொள்ள'}
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                  </Button>
                                )}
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
            {showAll ? 'குறைவாக காண' : 'மேலும் காண'}
          </Button>
        </div>

        {/* Cultural Gallery Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 premium-heading">
              <span className="text-gradient">கலாச்ச்சார நினைவகம்</span>
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto modern-text">
              எங்கள் சமூக நிகழ்வுகள் வழியாக தமிழ்ப் பண்பாட்டின் அழகையும் சாரம்சத்தையும் பதிவு செய்கிறோம்.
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
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      loading="lazy"
                      quality={85}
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
                      {item.link ? (
                        <Button size="sm" variant="secondary" className="glass-effect h-8 w-8 p-0 primary-gradient text-white hover:scale-110 transition-transform" asChild>
                          <a href={item.link} target="_blank" rel="noopener noreferrer" aria-label="View photos">
                            <Eye className="w-4 h-4" />
                          </a>
                        </Button>
                      ) : (
                        <Button size="sm" variant="secondary" className="glass-effect h-8 w-8 p-0 primary-gradient text-white hover:scale-110 transition-transform">
                          <Eye className="w-4 h-4" />
                        </Button>
                      )}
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
                <span className="text-gradient">எங்கள் பண்பாட்டு பயணத்தில் இணைவீர்</span>
              </h3>
              <p className="text-muted-foreground mb-6 modern-text">
                தமிழ் மரபையும் பண்பையும் பாதுகாப்பதும், கொண்டாடுவதும் நோக்கமாகக் கொண்ட உயிரூட்டும் சமூகத்தின் உறுப்பினராக நீங்கள் மாறலாம். நம் முன்னோர்களின் அரிய ஞானம் எதிர்கால சந்ததியினருக்கு பிரகாசமாய் ஒளிரச் செய்வது நமது கடமை.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="primary-gradient text-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                  <Users className="w-4 h-4 mr-2" />
                  சமூகத்தில் இணைய
                </Button>
                <Button className="accent-gradient text-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                  <Calendar className="w-4 h-4 mr-2" />
                  நிகழ்வுகளில் கலந்து கொள்ள
                </Button>
                <Button className="gold-gradient text-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                  <Award className="w-4 h-4 mr-2" />
                  கலைகளை கற்க
                </Button>
              </div>
            </div>
          </CardContent>
          </Card>
      </div>
    </section>
  )
}