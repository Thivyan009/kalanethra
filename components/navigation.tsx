"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import Image from "next/image"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Events", href: "#events" },
    { name: "Culture", href: "#culture" },
    { name: "Contact", href: "#contact" },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? "glass-effect border-b border-border/30 shadow-lg" 
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 py-4 max-w-7xl">
        <div className="flex items-center justify-between">
          {/* Enhanced Logo */}
          <div className="flex items-center gap-3 animate-slide-in-left">
            <div className="w-12 h-12 relative animate-float">
              <Image
                src="/kalanethra-logo.png"
                alt="Kalanethra Logo"
                fill
                className="object-contain drop-shadow-lg"
                priority
              />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground premium-heading">
                <span className="text-gradient">Kalanethra</span>
              </h1>
            </div>
          </div>

          {/* Enhanced Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 animate-slide-in-right">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                className="text-muted-foreground hover:text-foreground transition-all duration-300 font-medium text-sm relative group px-3 py-2 rounded-lg hover:bg-secondary/20"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                {link.name}
                <div className="absolute -bottom-1 left-0 w-0 h-0.5 primary-gradient transition-all duration-300 group-hover:w-full rounded-full"></div>
              </a>
            ))}
            <Button className="primary-gradient text-white btn-enhanced font-semibold px-8 py-2 modern-shadow-lg glow-shadow">
              Join Community
            </Button>
          </div>

          {/* Enhanced Mobile Menu Button */}
          <button 
            className="md:hidden p-3 text-muted-foreground hover:text-foreground transition-all duration-300 rounded-lg hover:bg-secondary/20 btn-enhanced" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <div className={`transition-transform duration-300 ${isMobileMenuOpen ? 'rotate-90' : ''}`}>
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </div>
          </button>
        </div>

        {/* Enhanced Mobile Menu */}
        <div className={`md:hidden transition-all duration-500 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
        }`}>
          <div className="glass-effect rounded-2xl p-6 border border-border/30 modern-shadow-lg space-y-3">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                className="block text-muted-foreground hover:text-foreground transition-all duration-300 font-medium py-3 px-4 rounded-lg hover:bg-secondary/20 animate-slide-in-left"
                style={{animationDelay: `${index * 0.1}s`}}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <Button className="w-full mt-6 primary-gradient text-white btn-enhanced font-semibold py-4 modern-shadow-lg glow-shadow">
              Join Community
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
