import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Calendar, Users, BookOpen } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import RevealOnView from "@/components/reveal-on-view"
import { Parallax, FloatingElement } from "@/components/scroll-animations"

type CulturalSectionProps = {
  title?: string
  subtitle?: string
  description?: string
  imageSrc?: string
  tags?: string[]
  href?: string
  priority?: boolean
  gradientFrom?: string
  gradientTo?: string
  imageContainerClassName?: string
  containerClassName?: string
  revealDelay?: number
  type?: "heritage" | "community" | "events" | "literature"
}

export default function CulturalSection({
  title = "Cultural Section",
  subtitle = "Exploring our heritage",
  description = "Discover the rich traditions and stories that shape our community.",
  imageSrc = "/placeholder.svg?height=720&width=1280",
  tags = ["Culture", "Heritage"],
  href = "#",
  priority = false,
  gradientFrom = "#7c2d12",
  gradientTo = "#dc2626",
  imageContainerClassName,
  containerClassName,
  revealDelay = 0,
  type = "heritage",
}: CulturalSectionProps) {
  const getIcon = () => {
    switch (type) {
      case "heritage":
        return <BookOpen className="h-5 w-5" />
      case "community":
        return <Users className="h-5 w-5" />
      case "events":
        return <Calendar className="h-5 w-5" />
      case "literature":
        return <BookOpen className="h-5 w-5" />
      default:
        return <BookOpen className="h-5 w-5" />
    }
  }

  return (
    <article className={cn("group relative", containerClassName)}>
      <RevealOnView
        delay={revealDelay}
        className="rounded-3xl border border-border p-1 shadow-lg lg:h-full hover-lift"
        style={{
          backgroundImage: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
        }}
      >
        <Card className="relative overflow-hidden rounded-[1.35rem] bg-card/95 backdrop-blur-sm border-0 lg:h-full group-hover:bg-card transition-all duration-500">
          <div
            className={cn(
              "relative w-full aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:h-64 overflow-hidden",
              imageContainerClassName,
            )}
          >
            <Parallax speed={0.1} className="w-full h-full">
              <Image
                src={imageSrc || "/images/placeholder-illustration.svg"}
                alt={title}
                fill
                sizes="(min-width: 1024px) 66vw, 100vw"
                priority={priority}
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </Parallax>
            {/* Enhanced overlay gradient */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-background/20 group-hover:from-background/40 transition-all duration-500" />
          </div>

          <div className="absolute left-4 top-4 flex flex-wrap gap-2 z-10">
            {tags.map((tag, idx) => (
              <FloatingElement key={tag} amplitude={2} frequency={3000 + idx * 500}>
                <Badge
                  variant="secondary"
                  className="bg-background/80 text-foreground border-border backdrop-blur-sm hover:bg-background/90 hover:scale-105 transition-all duration-300"
                >
                  {tag}
                </Badge>
              </FloatingElement>
            ))}
          </div>

          <CardHeader className="relative z-10">
            <div className="flex items-center gap-2 text-primary mb-2 group-hover:text-secondary transition-colors duration-300">
              <FloatingElement amplitude={1} frequency={4000}>
                {getIcon()}
              </FloatingElement>
              <span className="text-sm font-medium uppercase tracking-wide">{type}</span>
            </div>
            <CardTitle className="text-xl font-bold text-balance group-hover:text-primary transition-colors duration-300">
              {title}
            </CardTitle>
            <CardDescription className="text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300">
              {subtitle}
            </CardDescription>
          </CardHeader>

          <CardContent className="relative z-10">
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed group-hover:text-foreground/70 transition-colors duration-300">
              {description}
            </p>
            <Button
              asChild
              variant="outline"
              className="w-full group/btn bg-transparent hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 hover:shadow-lg"
            >
              <Link href={href} className="flex items-center justify-center gap-2">
                Explore More
                <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1 duration-300" />
              </Link>
            </Button>
          </CardContent>

          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <div className="w-full h-full tamil-pattern" />
          </div>
        </Card>
      </RevealOnView>
    </article>
  )
}
