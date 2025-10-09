import { Card } from "@/components/ui/card"
import { Crown, BookOpen, Users, Sparkles } from "lucide-react"

export function AboutSection() {
  const features = [
    {
      icon: Crown,
      title: "Classical Arts",
      description: "Preserving Bharatanatyam, Carnatic music, and traditional Tamil performing arts",
    },
    {
      icon: BookOpen,
      title: "Literary Heritage",
      description: "Celebrating Sangam literature, Thirukkural, and classical Tamil poetry",
    },
    {
      icon: Users,
      title: "Cultural Community",
      description: "Building a vibrant Tamil community through festivals, workshops, and cultural events",
    },
    {
      icon: Sparkles,
      title: "Modern Innovation",
      description: "Blending ancient Tamil wisdom with contemporary technology and creativity",
    },
  ]

  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 premium-heading">
            Tamil Cultural Heritage
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed modern-text">
            Kalanethra celebrates the timeless beauty of Tamil classical arts, literature, and cultural heritage. 
            We preserve the richness of Sangam literature, Bharatanatyam, Carnatic music, and ancient Tamil wisdom 
            while fostering a vibrant community at SLIIT.
          </p>
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="w-6 h-0.5 bg-primary rounded-full"></div>
            <span className="text-xs text-accent font-medium">தமிழ் இலக்கியம்</span>
            <div className="w-6 h-0.5 bg-primary rounded-full"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-8 card-hover bg-card/80 glass-effect border border-border/50 group animate-fade-in-up"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="w-16 h-16 primary-gradient rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 modern-shadow-xl glow-shadow card-icon">
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-foreground modern-text">
                <span className="text-gradient">{feature.title}</span>
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>

        {/* Enhanced Quote Section */}
        <div className="mt-20 max-w-4xl mx-auto">
          <Card className="p-8 md:p-12 bg-card/80 glass-effect border border-border/50 modern-shadow-xl animate-fade-in-up">
            <blockquote className="text-center">
              <p className="text-2xl md:text-3xl text-foreground mb-8 italic leading-relaxed premium-heading">
                <span className="text-gradient-gold">"கல்வி கரையிலது; கற்பவை நான்கு; நான்கிலும் கடைத்தேறும் கல்வி கரையிலது"</span>
              </p>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 italic leading-relaxed modern-text">
                "Learning has no shore; there are four things to learn; among the four, 
                the learning that leads to the highest goal has no shore."
              </p>
              <footer className="text-xl text-primary font-bold modern-text">
                <span className="text-gradient">— Thirukkural (திருக்குறள்)</span>
              </footer>
              <div className="flex items-center justify-center gap-4 mt-6">
                <div className="w-12 h-1 primary-gradient rounded-full"></div>
                <span className="text-base text-accent font-bold text-gradient">தமிழ் இலக்கியம்</span>
                <div className="w-12 h-1 primary-gradient rounded-full"></div>
              </div>
            </blockquote>
          </Card>
        </div>
      </div>
    </section>
  )
}
