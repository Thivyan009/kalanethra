import Link from "next/link"
import { Crown, Mail, MapPin, Phone, Facebook, Instagram, Youtube, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"

export default function Footer() {
  const quickLinks = [
    { href: "#heritage", label: "Tamil Heritage" },
    { href: "#tamil-language", label: "Tamil Language" },
    { href: "#community", label: "Our Community" },
    { href: "#events", label: "Upcoming Events" },
  ]

  const resources = [
    { href: "#literature", label: "Tamil Literature" },
    { href: "#language-learning", label: "Language Learning" },
    { href: "#cultural-calendar", label: "Cultural Calendar" },
    { href: "#member-resources", label: "Member Resources" },
  ]

  const socialLinks = [
    { href: "#", icon: <Facebook className="h-5 w-5" />, label: "Facebook" },
    { href: "#", icon: <Instagram className="h-5 w-5" />, label: "Instagram" },
    { href: "#", icon: <Youtube className="h-5 w-5" />, label: "YouTube" },
    { href: "#", icon: <Twitter className="h-5 w-5" />, label: "Twitter" },
  ]

  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <Crown className="h-8 w-8 text-primary" />
              <div>
                <div className="text-xl font-bold text-primary">Kalanethra</div>
                <div className="text-sm text-muted-foreground">SLIIT Tamil Community</div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Celebrating Tamil heritage and culture at Sri Lanka Institute of Information Technology. Join our vibrant
              community of students preserving traditions while embracing the future.
            </p>

            {/* Contact Info */}
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                SLIIT Malabe Campus, Sri Lanka
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                kalanethra@sliit.lk
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                +94 11 754 4801
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              {resources.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div>
            <h3 className="font-semibold mb-4">Stay Connected</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Subscribe to our newsletter for updates on events and cultural activities.
            </p>

            <div className="flex gap-2 mb-6">
              <Input placeholder="Enter your email" className="text-sm" />
              <Button size="sm" className="bg-primary hover:bg-primary/90">
                Subscribe
              </Button>
            </div>

            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-muted rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                  aria-label={social.label}
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-muted-foreground">
            © 2025 Kalanethra Tamil Cultural Hub - SLIIT. All rights reserved.
          </div>

          <div className="flex gap-6 text-sm">
            <Link href="#privacy" className="text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="#terms" className="text-muted-foreground hover:text-primary transition-colors">
              Terms of Service
            </Link>
            <Link href="#contact" className="text-muted-foreground hover:text-primary transition-colors">
              Contact Us
            </Link>
          </div>
        </div>

        {/* Cultural Quote */}
        <div className="mt-8 pt-8 border-t border-border text-center">
          <blockquote className="text-sm italic text-muted-foreground">
            "யாமறிந்த மொழிகளிலே தமிழ்மொழி போல் இனிதாவது எங்கும் காணோம்"
          </blockquote>
          <cite className="text-xs text-muted-foreground mt-2 block">
            — Bharathiyar (Among all the languages we know, nowhere do we find one as sweet as Tamil)
          </cite>
        </div>
      </div>
    </footer>
  )
}
