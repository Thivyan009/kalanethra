import Link from "next/link"
import { Users, Calendar, BookOpen, Crown, Star } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardTitle } from "@/components/ui/card"
import DotGridShader from "@/components/DotGridShader"

import CulturalSection from "@/components/cultural-section"
import AnimatedHeading from "@/components/animated-heading"
import RevealOnView from "@/components/reveal-on-view"
import { UpcomingEvents, MemberSpotlight, CommunityEngagement } from "@/components/community-features"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Parallax, ScrollReveal, StaggeredReveal, FloatingElement } from "@/components/scroll-animations"

export default function Page() {
  const culturalSections = [
    {
      title: "தமிழ் பெருமை",
      subtitle: "Pride of Our Ancient Heritage",
      description:
        "Celebrate the magnificence of Tamil civilization - from the ancient Sangam literature to the architectural marvels of our ancestors. Our heritage spans over 2000 years of continuous cultural excellence.",
      imageSrc: "/images/tamil-heritage.svg",
      tags: ["Heritage", "Literature", "Philosophy"],
      href: "#tamil-heritage",
      priority: true,
      gradientFrom: "#7c2d12",
      gradientTo: "#dc2626",
      type: "heritage" as const,
    },
    {
      title: "Thamizh Mozhi",
      subtitle: "The Language of Gods",
      description:
        "Tamil - the classical language that has survived millennia, carrying within it the wisdom of ages. From Thirukkural to modern poetry, our language is our soul and strength.",
      imageSrc: "/images/tamil-language.svg",
      tags: ["Language", "Literature", "Culture"],
      href: "#tamil-language",
      priority: false,
      gradientFrom: "#7c3aed",
      gradientTo: "#a855f7",
      type: "literature" as const,
    },
    {
      title: "Kalanethra Sangam",
      subtitle: "Unity in Tamil Excellence",
      description:
        "Join our vibrant Tamil community at SLIIT where we celebrate our rich culture, support academic excellence, and build lifelong bonds. Together we are stronger, together we shine.",
      imageSrc: "/images/tamil-community.svg",
      tags: ["Community", "Education", "Unity"],
      href: "#kalanethra-community",
      priority: false,
      gradientFrom: "#1e40af",
      gradientTo: "#3b82f6",
      type: "community" as const,
    },
    {
      title: "Thiruvizha",
      subtitle: "Celebrating Our Festivals",
      description:
        "Experience the joy of Tamil festivals - from Thai Pusam to Pongal, from Deepavali to Tamil New Year. Each celebration strengthens our cultural bonds and fills our hearts with pride.",
      imageSrc: "/images/tamil-festivals.svg",
      tags: ["Festivals", "Traditions", "Celebration"],
      href: "#cultural-events",
      priority: false,
      gradientFrom: "#059669",
      gradientTo: "#10b981",
      type: "events" as const,
    },
    {
      title: "Kalai Nilai",
      subtitle: "Arts and Cultural Excellence",
      description:
        "From Bharatanatyam to Carnatic music, from traditional crafts to modern expressions - we preserve and promote the artistic heritage that makes Tamil culture truly magnificent.",
      imageSrc: "/images/tamil-arts.svg",
      tags: ["Arts", "Dance", "Music"],
      href: "#cultural-arts",
      priority: false,
      gradientFrom: "#92400e",
      gradientTo: "#f59e0b",
      type: "heritage" as const,
    },
    {
      title: "Puthumai Penn",
      subtitle: "Modern Tamil Excellence",
      description:
        "Bridging tradition with innovation, we embrace technology while honoring our roots. Tamil culture thrives in the digital age, connecting hearts across the globe.",
      imageSrc: "/images/tamil-modern.svg",
      tags: ["Innovation", "Technology", "Future"],
      href: "#modern-tamil",
      priority: false,
      gradientFrom: "#0f766e",
      gradientTo: "#14b8a6",
      type: "community" as const,
    },
  ]

  return (
    <>
      <Navigation />

      <main className="bg-background text-foreground pt-16">
        {/* HERO: full-viewport row. Left is sticky; right scrolls internally. */}
        <section className="px-4 pt-4 pb-16 lg:pb-4">
          <div className="grid h-full grid-cols-1 gap-4 lg:grid-cols-[420px_1fr]">
            {/* LEFT: sticky and full height, no cut off */}
            <aside className="lg:sticky lg:top-20 lg:h-[calc(100svh-6rem)]">
              <RevealOnView
                as="div"
                intensity="hero"
                className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card/60 p-6 sm:p-8 ravana-gradient"
                staggerChildren
              >
                {/* Parallax background texture */}
                <Parallax
                  speed={0.3}
                  className="pointer-events-none absolute inset-0 opacity-10 mix-blend-soft-light tamil-pattern"
                >
                  <DotGridShader />
                </Parallax>

                <div>
                  {/* Floating animation to wordmark */}
                  <FloatingElement amplitude={5} frequency={3000} className="mb-8 flex items-center gap-3">
                    <Crown className="h-8 w-8 text-secondary" />
                    <div className="text-2xl font-extrabold tracking-tight text-white font-serif">Kalanethra</div>
                    <div className="h-2 w-2 rounded-full bg-secondary" aria-hidden="true" />
                    <div className="text-lg font-semibold text-white/90">SLIIT</div>
                  </FloatingElement>

                  <AnimatedHeading
                    className="text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl text-white font-serif"
                    lines={["தமிழ் பெருமை", "எங்கள் பண்பாட்டுப் பெருமை"]}
                  />

                  <ScrollReveal direction="up" delay={0.3}>
                    <p className="mt-4 max-w-[42ch] text-lg text-white/90">
                      Welcome to Kalanethra - where Tamil heritage meets modern excellence. Join our proud community at
                      SLIIT as we celebrate our rich culture and build our future together.
                    </p>
                  </ScrollReveal>

                  {/* Staggered animation to CTAs */}
                  <StaggeredReveal staggerDelay={0.15} className="mt-6 flex flex-wrap items-center gap-3">
                    <Button
                      asChild
                      size="lg"
                      className="rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/90"
                    >
                      <Link href="#join-community">
                        Join Kalanethra
                        <Users className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      size="lg"
                      className="rounded-full border-white/30 text-white hover:bg-white/10 bg-transparent"
                    >
                      <Link href="#upcoming-events">
                        View Events
                        <Calendar className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </StaggeredReveal>

                  <ScrollReveal direction="up" delay={0.5} className="mt-10">
                    <p className="mb-3 text-xs font-semibold tracking-widest text-white/70">TAMIL NILAI - OUR VALUES</p>
                    <StaggeredReveal staggerDelay={0.1}>
                      <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-lg font-bold text-white/80 sm:grid-cols-2">
                        <li className="flex items-center gap-2">
                          <Crown className="h-4 w-4" />
                          Perumai
                        </li>
                        <li className="flex items-center gap-2">
                          <BookOpen className="h-4 w-4" />
                          Ilakkiyam
                        </li>
                        <li className="flex items-center gap-2">
                          <Users className="h-4 w-4" />
                          Sangam
                        </li>
                        <li className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          Thiruvizha
                        </li>
                      </ul>
                    </StaggeredReveal>
                  </ScrollReveal>
                </div>

                <ScrollReveal direction="up" delay={0.7} className="mt-8 pt-6 border-t border-white/20">
                  <blockquote className="text-sm italic text-white/80">
                    "யாமறிந்த மொழிகளிலே தமிழ்மொழி போல் இனிதாவது எங்கும் காணோம்"
                  </blockquote>
                  <cite className="text-xs text-white/60 mt-1 block">— Bharathiyar</cite>
                </ScrollReveal>
              </RevealOnView>
            </aside>

            {/* RIGHT: Cultural sections with enhanced animations */}
            <div className="space-y-4">
              {culturalSections.map((section, idx) => (
                <ScrollReveal key={section.title} direction="right" distance={100} delay={idx * 0.1}>
                  <CulturalSection
                    title={section.title}
                    subtitle={section.subtitle}
                    description={section.description}
                    imageSrc={section.imageSrc}
                    tags={section.tags}
                    href={section.href}
                    priority={section.priority}
                    gradientFrom={section.gradientFrom}
                    gradientTo={section.gradientTo}
                    imageContainerClassName="lg:h-full"
                    containerClassName="lg:h-[calc(100svh-2rem)]"
                    revealDelay={idx * 0.06}
                    type={section.type}
                  />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-16 bg-muted/30 relative overflow-hidden">
          <Parallax speed={0.2} className="absolute inset-0 opacity-5">
            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20" />
          </Parallax>

          <div className="max-w-7xl mx-auto relative z-10">
            <ScrollReveal direction="up" className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 font-serif">Kalanethra Sirappu</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Discover what makes Kalanethra special - our achievements, cultural celebrations, and the bonds that
                unite our Tamil community at SLIIT.
              </p>
            </ScrollReveal>

            {/* Staggered reveal to highlight cards */}
            <StaggeredReveal staggerDelay={0.2} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <FloatingElement amplitude={3} frequency={4000}>
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                </FloatingElement>
                <CardTitle className="mb-2 font-serif">500+ Thozhar</CardTitle>
                <CardDescription>Proud Tamil students united across all faculties at SLIIT</CardDescription>
              </Card>

              <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <FloatingElement amplitude={3} frequency={3500}>
                  <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="h-6 w-6 text-secondary" />
                  </div>
                </FloatingElement>
                <CardTitle className="mb-2 font-serif">12+ Thiruvizha</CardTitle>
                <CardDescription>Annual cultural celebrations honoring our Tamil heritage</CardDescription>
              </Card>

              <Card className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <FloatingElement amplitude={3} frequency={4500}>
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="h-6 w-6 text-accent" />
                  </div>
                </FloatingElement>
                <CardTitle className="mb-2 font-serif">Tamil Nilai</CardTitle>
                <CardDescription>Recognized for excellence in preserving Tamil culture at SLIIT</CardDescription>
              </Card>
            </StaggeredReveal>
          </div>
        </section>

        <ScrollReveal direction="up" distance={80}>
          <UpcomingEvents />
        </ScrollReveal>

        <ScrollReveal direction="up" distance={80} delay={0.2}>
          <MemberSpotlight />
        </ScrollReveal>

        <ScrollReveal direction="up" distance={80} delay={0.4}>
          <CommunityEngagement />
        </ScrollReveal>
      </main>

      <Footer />
    </>
  )
}
