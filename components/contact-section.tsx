"use client"

import type React from "react"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupTextarea } from "@/components/ui/input-group"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { toast } from "@/hooks/use-toast"
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, User } from "lucide-react"

const contactSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }).max(80),
  email: z.string().email({ message: "Please enter a valid email address." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }).max(1000),
})

type ContactValues = z.infer<typeof contactSchema>

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "" },
    mode: "onTouched",
  })

  const onSubmit = async (values: ContactValues) => {
    try {
      setIsSubmitting(true)
      // Simulate async submit; integrate with API/email service here
      await new Promise((r) => setTimeout(r, 800))
      toast({ title: "Message sent", description: "Thanks for reaching out! We'll get back soon." })
      form.reset()
    } catch (err) {
      toast({
        title: "Something went wrong",
        description: "Please try again in a moment.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 font-[family-name:var(--font-playfair)] text-balance">
            {"எங்களுடன் "}
            <span className="text-primary">இணையுங்கள்</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty">
            {"எமது தமிழ் சமூகத்தில் இணைந்து, SLIIT இன் தமிழ் பண்பாட்டின் செழுமையையும் மரபையும் பாதுகாத்து கொண்டாடுங்கள்"}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="p-8">
            <h3 className="text-2xl font-bold mb-6 font-[family-name:var(--font-playfair)]">{"உங்கள் எண்ணங்களை எங்களுடன் பகிருங்கள்"}</h3>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>பெயர்</FormLabel>
                      <FormControl>
                        <InputGroup>
                          <InputGroupAddon>
                            <User className="size-4" />
                          </InputGroupAddon>
                          <InputGroupInput placeholder="உங்களது பெயர்" {...field} />
                        </InputGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>மின்னஞ்சல்</FormLabel>
                      <FormControl>
                        <InputGroup>
                          <InputGroupAddon>
                            <Mail className="size-4" />
                          </InputGroupAddon>
                          <InputGroupInput type="email" placeholder="your.email@example.com" {...field} />
                        </InputGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>தகவல்</FormLabel>
                      <FormControl>
                        <InputGroup className="h-auto">
                          <InputGroupAddon align="block-start">
                            <MapPin className="size-4 opacity-60" />
                            <span className="sr-only">Message</span>
                          </InputGroupAddon>
                          <InputGroupTextarea rows={5} placeholder="கலாநேத்ரா பற்றிய உங்களது ஆர்வம்" {...field} />
                        </InputGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isSubmitting} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  {isSubmitting ? "அனுப்புகிறது..." : "செய்தியை அனுப்பவும்"}
                </Button>
              </form>
            </Form>
          </Card>

          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="text-2xl font-bold mb-6 font-[family-name:var(--font-playfair)]">{"தொடர்பு விவரங்கள்"}</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold mb-1">மின்னஞ்சல்</p>
                    <p className="text-muted-foreground">kalanethra@sliit.lk</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold mb-1">தொலைபேசி</p>
                    <p className="text-muted-foreground">+94 11 234 5678</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold mb-1">இடம்</p>
                    <p className="text-muted-foreground">SLIIT Campus, Malabe, Sri Lanka</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4 font-[family-name:var(--font-playfair)]">{"எங்களுடன் இணைந்திருங்கள்"}</h3>
              <TooltipProvider>
                <div className="flex gap-4">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button asChild variant="ghost" size="icon" className="w-12 h-12 bg-accent/20 rounded-lg hover:bg-accent hover:text-accent-foreground">
                        <a href="#" aria-label="Facebook">
                          <Facebook className="w-5 h-5" />
                        </a>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Facebook</TooltipContent>
                  </Tooltip>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button asChild variant="ghost" size="icon" className="w-12 h-12 bg-accent/20 rounded-lg hover:bg-accent hover:text-accent-foreground">
                        <a href="#" aria-label="Instagram">
                          <Instagram className="w-5 h-5" />
                        </a>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Instagram</TooltipContent>
                  </Tooltip>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button asChild variant="ghost" size="icon" className="w-12 h-12 bg-accent/20 rounded-lg hover:bg-accent hover:text-accent-foreground">
                        <a href="#" aria-label="LinkedIn">
                          <Linkedin className="w-5 h-5" />
                        </a>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>LinkedIn</TooltipContent>
                  </Tooltip>
                </div>
              </TooltipProvider>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
              <h3 className="text-xl font-bold mb-3 font-[family-name:var(--font-playfair)]">{"கலாநேத்ராவின் சமூகத்தில் இணைவீர்"}</h3>
              <p className="text-muted-foreground mb-4 text-pretty">
                {"கலாநேத்ராவின் உறுப்பினராக இணைந்து, தமிழ் கலாச்சாரம், பாரம்பரிய கலை மற்றும் மரபின் செழுமையை வாழ்த்தும் நிகழ்ச்சிகளில் பங்கேற்கவும்."}
              </p>
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">உறுப்பினராக இணையுங்கள்</Button>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
