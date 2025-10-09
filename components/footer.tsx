import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 relative">
                <Image
                  src="/kalanethra-logo.png"
                  alt="Kalanethra Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <h3 className="text-lg font-bold premium-heading">Kalanethra</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Celebrating Tamil classical arts, literature, and cultural heritage at SLIIT. 
              Join us in preserving Bharatanatyam, Carnatic music, and ancient Tamil wisdom.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold mb-3 modern-text">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-muted-foreground hover:text-background transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-muted-foreground hover:text-background transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#events" className="text-muted-foreground hover:text-background transition-colors">
                  Events
                </a>
              </li>
              <li>
                <a href="#culture" className="text-muted-foreground hover:text-background transition-colors">
                  Culture
                </a>
              </li>
              <li>
                <a href="#contact" className="text-muted-foreground hover:text-background transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-base font-semibold mb-3 modern-text">Connect</h4>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Email: kalanethra@sliit.lk</p>
              <p className="text-sm text-muted-foreground">Phone: +94 11 234 5678</p>
              <p className="text-sm text-muted-foreground">SLIIT Campus, Malabe</p>
            </div>
          </div>
        </div>
        <div className="border-t border-border pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-xs text-muted-foreground text-center md:text-left">
              © 2025 Kalanethra - Tamil Community of SLIIT. All rights reserved.
            </p>
            <div className="flex items-center gap-2">
              <div className="w-4 h-0.5 bg-primary rounded-full"></div>
              <span className="text-xs text-muted-foreground modern-text">தமிழ் இலக்கியம்</span>
              <div className="w-4 h-0.5 bg-primary rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
