import { useState } from 'react'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { AnimatedCard } from '@/components/animations/AnimatedCard'
import { AnimatedButton } from '@/components/animations/AnimatedButton'
import { WaveDivider } from '@/components/animations/WaveDivider'

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    vehicle: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Contact form submitted:', formData)
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      vehicle: '',
      message: '',
    })
  }

  return (
    <div className="w-full">
      {/* Hero Section with Logo */}
      <section className="relative py-20 bg-gradient-to-br from-primary to-secondary text-white overflow-hidden">
        {/* Logo Background */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'url(/fix-it-logo-1920w.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}
        />
        
        {/* Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'url(/main-pattern-5333h.jpg)', backgroundSize: '300px' }}
        />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-white text-primary">Contact Us</Badge>
            <h1 className="heading-hero text-white mb-6">Get in Touch</h1>
            <p className="body-lg text-white/90 max-w-2xl mx-auto">
              We're here to answer your questions and schedule your service
            </p>
          </motion.div>
        </div>
      </section>

      {/* Wave Divider */}
      <WaveDivider color="#FFFFFF" />

      {/* Contact Info & Form */}
      <section className="py-20 relative">
        {/* Background Image */}
        <div 
          className="absolute right-0 top-0 w-1/2 h-full opacity-5"
          style={{ backgroundImage: 'url(/hero-front-shop-1920w.jpg)', backgroundSize: 'cover', backgroundPosition: 'left' }}
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <ScrollReveal direction="left">
              <div>
                <h2 className="heading-xl mb-8">Contact Information</h2>
                
                <div className="space-y-6 mb-8">
                  <AnimatedCard delay={0.1} hoverScale={1.02}>
                    <Card className="hover:shadow-xl transition-all border-2 hover:border-primary">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <motion.div 
                            className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0"
                            whileHover={{ rotate: 360, scale: 1.1 }}
                            transition={{ duration: 0.6 }}
                          >
                            <Phone className="h-6 w-6 text-primary" />
                          </motion.div>
                      <div>
                        <h3 className="heading-sm mb-2">Phone</h3>
                        <a 
                          href="tel:+15152920177" 
                          className="body-base text-primary hover:underline"
                        >
                          (515) 292-0177
                        </a>
                        <p className="body-sm text-muted-foreground mt-1">
                          Call us for immediate assistance
                        </p>
                      </div>
                    </div>
                  </CardContent>
                    </Card>
                  </AnimatedCard>

                  <AnimatedCard delay={0.2} hoverScale={1.02}>
                    <Card className="hover:shadow-xl transition-all border-2 hover:border-primary">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <motion.div 
                            className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0"
                            whileHover={{ rotate: 360, scale: 1.1 }}
                            transition={{ duration: 0.6 }}
                          >
                            <Mail className="h-6 w-6 text-primary" />
                          </motion.div>
                          <div>
                            <h3 className="heading-sm mb-2">Email</h3>
                            <a 
                              href="mailto:info@fixitautoames.com" 
                              className="body-base text-primary hover:underline"
                            >
                              info@fixitautoames.com
                            </a>
                            <p className="body-sm text-muted-foreground mt-1">
                              Send us your questions anytime
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </AnimatedCard>

                  <AnimatedCard delay={0.3} hoverScale={1.02}>
                    <Card className="hover:shadow-xl transition-all border-2 hover:border-primary">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <motion.div 
                            className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0"
                            whileHover={{ rotate: 360, scale: 1.1 }}
                            transition={{ duration: 0.6 }}
                          >
                            <MapPin className="h-6 w-6 text-primary" />
                          </motion.div>
                      <div>
                        <h3 className="heading-sm mb-2">Address</h3>
                        <p className="body-base">
                          123 Main Street<br />
                          Ames, IA 50010
                        </p>
                        <a 
                          href="https://maps.google.com/?q=123+Main+Street+Ames+IA+50010" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-sm text-primary hover:underline mt-2 inline-block"
                        >
                          Get Directions →
                        </a>
                      </div>
                    </div>
                  </CardContent>
                    </Card>
                  </AnimatedCard>

                  <AnimatedCard delay={0.4} hoverScale={1.02}>
                    <Card className="hover:shadow-xl transition-all border-2 hover:border-primary">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <motion.div 
                            className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0"
                            whileHover={{ rotate: 360, scale: 1.1 }}
                            transition={{ duration: 0.6 }}
                          >
                            <Clock className="h-6 w-6 text-primary" />
                          </motion.div>
                          <div>
                            <h3 className="heading-sm mb-2">Business Hours</h3>
                            <div className="body-base space-y-1">
                              <p>Monday - Friday: 8:00 AM - 5:30 PM</p>
                              <p>Saturday: 8:00 AM - 12:00 PM</p>
                              <p>Sunday: Closed</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </AnimatedCard>
                </div>
              </div>
            </ScrollReveal>

            {/* Contact Form */}
            <ScrollReveal direction="right">
              <div>
                <h2 className="heading-xl mb-8">Send Us a Message</h2>
                
                <Card className="border-2 hover:border-primary transition-all hover:shadow-xl">
                  <CardContent className="p-6">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          required
                        autoComplete="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="john@example.com"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          required
                        inputMode="tel"
                        autoComplete="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="(515) 555-0123"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="vehicle">Vehicle Information</Label>
                      <Input
                        id="vehicle"
                        autoComplete="organization-title"
                        value={formData.vehicle}
                        onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                        placeholder="2020 Honda Civic"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        required
                        autoComplete="off"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="How can we help you?"
                        rows={6}
                      />
                    </div>

                    <AnimatedButton type="submit" variant="accent" className="w-full" size="lg">
                      Send Message
                    </AnimatedButton>
                  </form>
                  </CardContent>
                </Card>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Shop Image Section */}
      <section className="py-20 bg-light">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ScrollReveal direction="left">
              <motion.img 
                src="/AdobeStock_225509977+(1)-1920w.jpeg"
                alt="Our Auto Repair Facility"
                className="rounded-lg shadow-xl w-full h-full object-cover"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              />
            </ScrollReveal>
            <ScrollReveal direction="right">
              <motion.img 
                src="/AdobeStock_276628168-291h.jpeg"
                alt="Professional Service"
                className="rounded-lg shadow-xl w-full h-full object-cover"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Wave Divider */}
      <WaveDivider color="#F3F4F6" flip />

      {/* Map Section */}
      <section className="py-20 bg-light">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <h2 className="heading-xl text-center mb-8">Visit Our Shop</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="max-w-5xl mx-auto">
              <motion.iframe 
                src="https://maps.google.com/maps?width=100%25&height=400&hl=en&q=Ames,%20IA&t=&z=14&ie=UTF8&iwloc=B&output=embed" 
                width="100%" 
                height="450" 
                allowFullScreen={true}
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-lg shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}