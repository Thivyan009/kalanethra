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
                  src="/logo.png"
                  alt="Kalanethra Logo"
                  fill
                  className="object-contain"
                  priority={false}
                  sizes="40px"
                  decoding="async"
                />
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              பாரம்பரிய நடனங்கள், கர்நாடக இசை மற்றும் பழமையான தமிழ் அறிவையும் பாதுகாக்க  கலாநேத்ராவுடன் இணைவீர்.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold mb-3 modern-text">இணைப்புகள்</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-muted-foreground hover:text-background transition-colors">
                  முகப்பு
                </a>
              </li>
              <li>
                <a href="#about" className="text-muted-foreground hover:text-background transition-colors">
                  எங்களைப் பற்றி
                </a>
              </li>
              <li>
                <a href="#events" className="text-muted-foreground hover:text-background transition-colors">
                  நிகழ்வுகள்
                </a>
              </li>
              <li>
                <a href="#culture" className="text-muted-foreground hover:text-background transition-colors">
                  பண்பாடு
                </a>
              </li>
              <li>
                <a href="#contact" className="text-muted-foreground hover:text-background transition-colors">
                  தொடர்பு
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-base font-semibold mb-3 modern-text">இணையுங்கள்</h4>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">மின்னஞ்சல்: kalanethra@sliit.lk</p>
              <p className="text-sm text-muted-foreground">தொலைபேசி: +94 11 234 5678</p>
              <p className="text-sm text-muted-foreground">இடம்:  SLIIT Campus, Malabe, Sri Lanka</p>
            </div>
          </div>
        </div>
        <div className="border-t border-border pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-xs text-muted-foreground text-center md:text-left">
              © 2025 கலாநேத்ரா – SLIIT தமிழ் சமூகத்தினர். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.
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
