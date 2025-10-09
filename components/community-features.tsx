import { Calendar, MapPin, Clock, User, Heart, MessageCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollReveal, StaggeredReveal, FloatingElement, Parallax } from "@/components/scroll-animations"

export function UpcomingEvents() {
  const events = [
    {
      title: "Tamil New Year Celebration",
      date: "April 14, 2025",
      time: "6:00 PM - 9:00 PM",
      location: "SLIIT Main Auditorium",
      description:
        "Join us for a vibrant celebration of Tamil New Year with traditional performances, cultural displays, and delicious food.",
      type: "Cultural",
      attendees: 150,
    },
    {
      title: "Thirukkural Wisdom Session",
      date: "March 28, 2025",
      time: "2:00 PM - 4:00 PM",
      location: "Lecture Hall A",
      description:
        "An enlightening session exploring the timeless wisdom of Thirukkural and its relevance in modern life and leadership.",
      type: "Educational",
      attendees: 75,
    },
    {
      title: "Tamil Poetry Evening",
      date: "April 5, 2025",
      time: "7:00 PM - 9:00 PM",
      location: "Student Center",
      description: "An intimate evening of Tamil poetry recitations, discussions, and creative expression.",
      type: "Literary",
      attendees: 45,
    },
  ]

  return (
    <section className="py-16 px-4 relative overflow-hidden">
      <Parallax speed={0.1} className="absolute inset-0 opacity-5">
        <div className="w-full h-full bg-gradient-to-br from-secondary/10 to-primary/10" />
      </Parallax>

      <div className="max-w-7xl mx-auto relative z-10">
        <ScrollReveal direction="up" className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Upcoming Events</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join our community in celebrating Tamil culture through various events, workshops, and gatherings throughout
            the year.
          </p>
        </ScrollReveal>

        <StaggeredReveal staggerDelay={0.15} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, idx) => (
            <Card
              key={event.title}
              className="h-full hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group"
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary" className="group-hover:scale-105 transition-transform">
                    {event.type}
                  </Badge>
                  <FloatingElement amplitude={2} frequency={3000 + idx * 500}>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <User className="h-4 w-4" />
                      {event.attendees}
                    </div>
                  </FloatingElement>
                </div>
                <CardTitle className="text-lg group-hover:text-primary transition-colors">{event.title}</CardTitle>
                <CardDescription>{event.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-primary" />
                    {event.date}
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-primary" />
                    {event.time}
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-primary" />
                    {event.location}
                  </div>
                </div>
                <Button
                  className="w-full bg-transparent group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300"
                  variant="outline"
                >
                  Register Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </StaggeredReveal>
      </div>
    </section>
  )
}

export function MemberSpotlight() {
  const members = [
    {
      name: "Priya Sharma",
      role: "Cultural Committee President",
      faculty: "Computing",
      year: "3rd Year",
      achievement: "Organized 5 major cultural events this year",
      quote: "Tamil culture is not just our heritage, it's our strength that unites us at SLIIT.",
      avatar: "/placeholder.svg?height=100&width=100",
    },
    {
      name: "Arjun Patel",
      role: "Literature Club Leader",
      faculty: "Engineering",
      year: "2nd Year",
      achievement: "Published Tamil poetry collection",
      quote: "Through literature, we keep our language alive and thriving in the modern world.",
      avatar: "/placeholder.svg?height=100&width=100",
    },
    {
      name: "Meera Krishnan",
      role: "Dance Troupe Captain",
      faculty: "Business",
      year: "4th Year",
      achievement: "Led winning performance at Inter-University Cultural Festival",
      quote: "Dance is the language of the soul, and Tamil classical dance tells our story beautifully.",
      avatar: "/placeholder.svg?height=100&width=100",
    },
  ]

  return (
    <section className="py-16 px-4 bg-muted/30 relative overflow-hidden">
      <Parallax speed={-0.1} className="absolute inset-0 opacity-5">
        <div className="w-full h-full bg-gradient-to-tl from-accent/10 to-primary/10" />
      </Parallax>

      <div className="max-w-7xl mx-auto relative z-10">
        <ScrollReveal direction="up" className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Member Spotlight</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Meet the inspiring members of our Tamil community who are making a difference at SLIIT.
          </p>
        </ScrollReveal>

        <StaggeredReveal staggerDelay={0.2} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {members.map((member, idx) => (
            <Card
              key={member.name}
              className="h-full hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group"
            >
              <CardHeader className="text-center">
                <FloatingElement amplitude={3} frequency={2500 + idx * 300}>
                  <Avatar className="w-20 h-20 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <AvatarImage src={member.avatar || "/images/placeholder-user.jpg"} alt={member.name} />
                    <AvatarFallback>
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                </FloatingElement>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">{member.name}</CardTitle>
                <CardDescription>{member.role}</CardDescription>
                <div className="flex justify-center gap-2 mt-2">
                  <Badge variant="outline" className="group-hover:border-primary transition-colors">
                    {member.faculty}
                  </Badge>
                  <Badge variant="outline" className="group-hover:border-primary transition-colors">
                    {member.year}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <h4 className="font-semibold text-sm mb-2">Recent Achievement:</h4>
                  <p className="text-sm text-muted-foreground">{member.achievement}</p>
                </div>
                <blockquote className="text-sm italic border-l-4 border-primary pl-4 group-hover:border-l-secondary transition-colors">
                  "{member.quote}"
                </blockquote>
              </CardContent>
            </Card>
          ))}
        </StaggeredReveal>
      </div>
    </section>
  )
}

export function CommunityEngagement() {
  const engagementStats = [
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Community Support",
      description: "Members actively support each other through academic challenges and cultural initiatives.",
      stats: "95% satisfaction rate",
    },
    {
      icon: <MessageCircle className="h-8 w-8" />,
      title: "Active Discussions",
      description: "Vibrant online and offline discussions about Tamil culture, literature, and current events.",
      stats: "200+ weekly messages",
    },
    {
      icon: <Calendar className="h-8 w-8" />,
      title: "Regular Meetups",
      description: "Weekly cultural sessions, study groups, and informal gatherings to strengthen bonds.",
      stats: "3 events per week",
    },
  ]

  return (
    <section className="py-16 px-4 relative overflow-hidden">
      <Parallax speed={0.15} className="absolute inset-0 opacity-5">
        <div className="w-full h-full bg-gradient-to-r from-primary/10 to-secondary/10" />
      </Parallax>

      <div className="max-w-7xl mx-auto relative z-10">
        <ScrollReveal direction="up" className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Community Engagement</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our community thrives on active participation, mutual support, and shared cultural experiences.
          </p>
        </ScrollReveal>

        <StaggeredReveal staggerDelay={0.2} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {engagementStats.map((stat, idx) => (
            <div key={stat.title} className="text-center group">
              <FloatingElement amplitude={4} frequency={2000 + idx * 400}>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 group-hover:scale-110">
                  {stat.icon}
                </div>
              </FloatingElement>
              <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">{stat.title}</h3>
              <p className="text-muted-foreground mb-4">{stat.description}</p>
              <div className="text-2xl font-bold text-primary group-hover:scale-105 transition-transform inline-block">
                {stat.stats}
              </div>
            </div>
          ))}
        </StaggeredReveal>

        <ScrollReveal direction="up" delay={0.4} className="text-center mt-12">
          <Card className="max-w-2xl mx-auto p-8 bg-gradient-to-r from-primary/5 to-secondary/5 hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
            <CardHeader>
              <CardTitle className="text-2xl">Join Our Community</CardTitle>
              <CardDescription>
                Be part of a vibrant Tamil community that celebrates culture while excelling in academics.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <StaggeredReveal staggerDelay={0.1} className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 hover:scale-105 transition-all duration-300"
                >
                  Become a Member
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="hover:scale-105 transition-all duration-300 bg-transparent"
                >
                  Learn More
                </Button>
              </StaggeredReveal>
            </CardContent>
          </Card>
        </ScrollReveal>
      </div>
    </section>
  )
}
