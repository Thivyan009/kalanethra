"use client"

import { useState } from "react"
import Link from "next/link"
import { Crown, Menu, Users, Calendar, BookOpen, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
// Theme toggle removed to lock the app to light theme

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { href: "#heritage", label: "Heritage", icon: <Crown className="h-4 w-4" /> },
    { href: "#community", label: "Community", icon: <Users className="h-4 w-4" /> },
    { href: "#events", label: "Events", icon: <Calendar className="h-4 w-4" /> },
    { href: "#literature", label: "Literature", icon: <BookOpen className="h-4 w-4" /> },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 font-bold text-xl">
            <span className="text-primary">கலாநேத்ரா</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                {item.icon}
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Button asChild className="bg-primary hover:bg-primary/90">
              <Link href="#join-community">
                <Heart className="h-4 w-4 mr-2" />
                Join Kalanethra
              </Link>
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <div className="flex items-center gap-3 mb-8">
                <span className="text-primary font-bold text-xl">கலாநேத்ரா</span>
              </div>

              <div className="space-y-4">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 text-lg font-medium text-muted-foreground hover:text-primary transition-colors py-2"
                  >
                    {item.icon}
                    {item.label}
                  </Link>
                ))}

                {/* Theme controls removed */}

                <div className="pt-4 border-t border-border">
                  <Button asChild className="w-full bg-primary hover:bg-primary/90">
                    <Link href="#join-community" onClick={() => setIsOpen(false)}>
                      <Heart className="h-4 w-4 mr-2" />
                      Join Kalanethra
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}
