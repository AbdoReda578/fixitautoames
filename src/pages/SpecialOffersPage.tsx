import { useState } from 'react'
import { Tag, Calendar, AlertCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { BookingModal } from '@/components/BookingModal'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { AnimatedCard } from '@/components/animations/AnimatedCard'
import { WaveDivider } from '@/components/animations/WaveDivider'
import { StaggerContainer, StaggerItem } from '@/components/animations/StaggerContainer'

export function SpecialOffersPage() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false)

  const offers = [
    {
      title: '$10 OFF Oil Change',
      description: 'Save $10 on your next oil change service. Includes premium oil and filter replacement.',
      discount: '$10 OFF',
      validUntil: 'December 31, 2024',
      code: 'OIL10',
      terms: 'Valid for synthetic or conventional oil change. Cannot be combined with other offers.',
    },
    {
      title: 'Free Diagnostics',
      description: 'Get a FREE computer diagnostic scan with any repair service over $100.',
      discount: 'FREE',
      validUntil: 'December 31, 2024',
      code: 'DIAG100',
      terms: 'Diagnostic value $59.99. Must mention offer when booking.',
    },
    {
      title: 'A/C Service Special',
      description: 'Complete A/C system check and recharge for only $69.99 (regularly $89.99).',
      discount: '$20 OFF',
      validUntil: 'September 30, 2024',
      code: 'AC69',
      terms: 'Seasonal offer. Additional repairs may be needed and are not included.',
    },
    {
      title: 'New Customer Discount',
      description: 'First-time customers receive 15% off any service up to $50 discount.',
      discount: '15% OFF',
      validUntil: 'December 31, 2024',
      code: 'NEW15',
      terms: 'Valid for first visit only. Maximum discount $50.',
    },
    {
      title: 'Brake Service Package',
      description: 'Complete brake inspection, pad replacement, and rotor resurfacing starting at $199.',
      discount: 'SPECIAL',
      validUntil: 'December 31, 2024',
      code: 'BRAKE199',
      terms: 'Price per axle. Additional parts may be needed.',
    },
    {
      title: 'Senior Citizen Discount',
      description: 'Seniors 65+ receive 10% off all services every day.',
      discount: '10% OFF',
      validUntil: 'Ongoing',
      code: 'SENIOR10',
      terms: 'Valid ID required. Cannot be combined with other offers.',
    },
  ]

  return (
    <div className="w-full">
      {/* Hero Section with Background */}
      <section className="relative py-20 bg-gradient-to-br from-accent to-secondary text-white overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'url(/bg-3faab00b-1920w.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}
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
            <Badge className="mb-4 bg-white text-accent">Special Offers</Badge>
            <h1 className="heading-hero text-white mb-6">Save on Quality Auto Service</h1>
            <p className="body-lg text-white/90 max-w-2xl mx-auto">
              Check out our current promotions and save on your next visit
            </p>
          </motion.div>
        </div>
      </section>

      {/* Wave Divider */}
      <WaveDivider color="#FFFFFF" />

      {/* Offers Grid */}
      <section className="py-20 relative">
        {/* Decorative Image */}
        <div 
          className="absolute right-0 top-0 w-1/3 h-full opacity-5"
          style={{ backgroundImage: 'url(/Mask+group-1920w.jpg)', backgroundSize: 'cover', backgroundPosition: 'left' }}
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offers.map((offer, index) => (
              <StaggerItem key={index}>
                <AnimatedCard hoverScale={1.03}>
                  <Card className="relative overflow-hidden hover:shadow-2xl transition-all h-full border-2 hover:border-accent group">
                    <motion.div 
                      className="absolute top-0 right-0 bg-accent text-white px-4 py-2 rounded-bl-lg font-bold"
                      initial={{ x: 100, y: -100 }}
                      animate={{ x: 0, y: 0 }}
                      transition={{ delay: index * 0.1, type: 'spring' }}
                    >
                      {offer.discount}
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <CardHeader className="pt-12 relative">
                      <CardTitle className="heading-md mb-2">{offer.title}</CardTitle>
                      <CardDescription className="body-base">{offer.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="relative">
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span>Valid until: {offer.validUntil}</span>
                        </div>
                        
                        <div className="flex items-center gap-2 text-sm">
                          <Tag className="h-4 w-4 text-primary" />
                          <span className="font-mono font-semibold text-primary">{offer.code}</span>
                        </div>

                        <div className="bg-light p-3 rounded-lg">
                          <div className="flex items-start gap-2">
                            <AlertCircle className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                            <p className="text-xs text-muted-foreground">{offer.terms}</p>
                          </div>
                        </div>

                        <Button 
                          variant="accent" 
                          className="w-full group-hover:scale-105 transition-transform"
                          onClick={() => setBookingModalOpen(true)}
                        >
                          Claim This Offer
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </AnimatedCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Visual Section */}
      <section className="py-20 bg-light">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ScrollReveal direction="left">
              <motion.img 
                src="/AdobeStock_359990899-7e5517db-1920w.jpeg"
                alt="Quality Auto Service"
                className="rounded-lg shadow-xl w-full h-full object-cover"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              />
            </ScrollReveal>
            <ScrollReveal direction="right">
              <motion.img 
                src="/hero-front-shop-1920w.jpg"
                alt="Our Service Center"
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

      {/* How to Redeem */}
      <section className="py-20 bg-light">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <ScrollReveal>
              <h2 className="heading-xl text-center mb-8">How to Redeem Your Offer</h2>
            </ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { step: 1, title: 'Book Online', desc: 'Schedule your appointment using our online booking system' },
                { step: 2, title: 'Mention Code', desc: 'Provide the offer code when booking or at check-in' },
                { step: 3, title: 'Save Money', desc: 'Enjoy quality service at a discounted price' }
              ].map((item, index) => (
                <AnimatedCard key={index} delay={index * 0.1} hoverScale={1.05}>
                  <Card className="text-center hover:shadow-xl transition-all border-2 hover:border-primary">
                    <CardContent className="p-6">
                      <motion.div 
                        className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center mx-auto mb-4 text-xl font-bold"
                        whileHover={{ rotate: 360, scale: 1.2 }}
                        transition={{ duration: 0.6 }}
                      >
                        {item.step}
                      </motion.div>
                      <h3 className="heading-sm mb-2">{item.title}</h3>
                      <p className="body-sm text-muted-foreground">
                        {item.desc}
                      </p>
                    </CardContent>
                  </Card>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      <BookingModal open={bookingModalOpen} onOpenChange={setBookingModalOpen} />
    </div>
  )
}