import { useState } from 'react'
import { Wrench, Settings, BatteryMedium, Wind, Clock5, Car, Fuel, Zap, Gauge, Droplet } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { BookingModal } from '@/components/BookingModal'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { AnimatedCard } from '@/components/animations/AnimatedCard'
import { AnimatedButton } from '@/components/animations/AnimatedButton'
import { WaveDivider } from '@/components/animations/WaveDivider'

export function ServicesPage() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false)

  const services = [
    {
      category: 'Maintenance',
      items: [
        {
          icon: Wrench,
          title: 'Oil Changes',
          description: 'Regular oil changes using premium synthetic or conventional oil to keep your engine running smoothly and extend its life.',
          price: 'Starting at $39.99',
          duration: '30-45 minutes',
          features: ['Premium oil options', 'Filter replacement', 'Multi-point inspection', 'Fluid top-off'],
        },
        {
          icon: Settings,
          title: 'Engine Tune-ups',
          description: 'Complete engine diagnostics and tune-up services including spark plug replacement, air filter, and fuel system cleaning.',
          price: 'Starting at $89.99',
          duration: '1-2 hours',
          features: ['Spark plug replacement', 'Air filter check', 'Fuel system cleaning', 'Performance optimization'],
        },
        {
          icon: Droplet,
          title: 'Fluid Services',
          description: 'Comprehensive fluid exchange services including transmission, coolant, brake, and power steering fluids.',
          price: 'Starting at $79.99',
          duration: '45-60 minutes',
          features: ['Transmission fluid', 'Coolant flush', 'Brake fluid', 'Power steering'],
        },
      ],
    },
    {
      category: 'Repairs',
      items: [
        {
          icon: BatteryMedium,
          title: 'Battery Service',
          description: 'Battery testing, replacement, and complete electrical system diagnostics to ensure reliable starting.',
          price: 'Starting at $129.99',
          duration: '30-45 minutes',
          features: ['Battery testing', 'Electrical diagnostics', 'Terminal cleaning', 'Charging system check'],
        },
        {
          icon: Clock5,
          title: 'Timing Belt Replacement',
          description: 'Expert timing belt replacement to prevent catastrophic engine damage and maintain proper engine timing.',
          price: 'Starting at $299.99',
          duration: '2-4 hours',
          features: ['Belt replacement', 'Tensioner inspection', 'Water pump check', 'Engine timing adjustment'],
        },
        {
          icon: Fuel,
          title: 'Fuel Pump Service',
          description: 'Fuel pump testing, repair, and replacement to ensure proper fuel delivery and engine performance.',
          price: 'Starting at $249.99',
          duration: '2-3 hours',
          features: ['Fuel pressure testing', 'Pump replacement', 'Filter replacement', 'System diagnostics'],
        },
      ],
    },
    {
      category: 'Diagnostics',
      items: [
        {
          icon: Car,
          title: 'Computer Diagnostics',
          description: 'Advanced computer diagnostics using state-of-the-art equipment to identify and troubleshoot any issues.',
          price: 'Starting at $59.99',
          duration: '30-60 minutes',
          features: ['OBD-II scanning', 'Error code analysis', 'System testing', 'Detailed report'],
        },
        {
          icon: Gauge,
          title: 'Performance Testing',
          description: 'Comprehensive performance testing to identify issues affecting your vehicle\'s power and efficiency.',
          price: 'Starting at $89.99',
          duration: '1-2 hours',
          features: ['Engine performance', 'Emissions testing', 'Fuel efficiency', 'Power output analysis'],
        },
        {
          icon: Zap,
          title: 'Electrical Diagnostics',
          description: 'Complete electrical system diagnostics to identify and repair wiring, sensor, and component issues.',
          price: 'Starting at $79.99',
          duration: '1-2 hours',
          features: ['Wiring inspection', 'Sensor testing', 'Component diagnostics', 'Circuit analysis'],
        },
      ],
    },
    {
      category: 'Climate Control',
      items: [
        {
          icon: Wind,
          title: 'A/C Service & Repair',
          description: 'Air conditioning service, repair, and recharge to keep you comfortable in all weather conditions.',
          price: 'Starting at $79.99',
          duration: '1-2 hours',
          features: ['System inspection', 'Refrigerant recharge', 'Leak detection', 'Component replacement'],
        },
      ],
    },
  ]

  return (
    <div className="w-full">
      {/* Hero Section with Background Image */}
      <section className="relative py-20 bg-gradient-to-br from-primary to-secondary text-white overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'url(/Mask+group-1920w.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}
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
            <Badge className="mb-4 bg-white text-primary">Our Services</Badge>
            <h1 className="heading-hero text-white mb-6">Expert Auto Repair Services</h1>
            <p className="body-lg text-white/90 max-w-2xl mx-auto mb-8">
              Comprehensive automotive services for all makes and models, backed by our ASE certified technicians and NAPA warranty
            </p>
            <AnimatedButton 
              variant="accent" 
              size="xl"
              onClick={() => setBookingModalOpen(true)}
            >
              Schedule Service
            </AnimatedButton>
          </motion.div>
        </div>
      </section>

      {/* Wave Divider */}
      <WaveDivider color="#FFFFFF" />

      {/* Services Tabs with Images */}
      <section className="py-20 relative">
        {/* Background Pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'url(/bg-3faab00b-1920w.png)', backgroundSize: 'cover' }}
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <Tabs defaultValue="Maintenance" className="w-full">
            <ScrollReveal>
              <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-12">
                {services.map((category) => (
                  <TabsTrigger key={category.category} value={category.category}>
                    {category.category}
                  </TabsTrigger>
                ))}
              </TabsList>
            </ScrollReveal>

            {services.map((category) => (
              <TabsContent key={category.category} value={category.category}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.items.map((service, index) => (
                    <AnimatedCard key={index} delay={index * 0.1} hoverScale={1.03}>
                      <Card className="h-full hover:shadow-2xl transition-all border-2 hover:border-primary group relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <CardHeader className="relative">
                          <motion.div 
                            className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-all"
                            whileHover={{ rotate: 360, scale: 1.1 }}
                            transition={{ duration: 0.6 }}
                          >
                            <service.icon className="h-8 w-8 text-primary group-hover:text-white transition-colors" />
                          </motion.div>
                          <CardTitle className="heading-md">{service.title}</CardTitle>
                          <CardDescription className="body-base">{service.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="relative">
                          <div className="space-y-4">
                            <div className="flex justify-between items-center">
                              <span className="font-semibold text-accent">{service.price}</span>
                              <span className="text-sm text-muted-foreground">{service.duration}</span>
                            </div>
                            
                            <div>
                              <p className="font-semibold mb-2 text-sm">Includes:</p>
                              <ul className="space-y-1">
                                {service.features.map((feature, i) => (
                                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                                    <span className="text-success mt-1">✓</span>
                                    {feature}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <Button 
                              variant="outline" 
                              className="w-full group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all"
                              onClick={() => setBookingModalOpen(true)}
                            >
                              Book This Service
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </AnimatedCard>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Service Image Section */}
      <section className="py-20 bg-light">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ScrollReveal direction="left">
              <motion.img 
                src="/AdobeStock_359990899-7e5517db-1920w.jpeg"
                alt="Professional Auto Diagnostics"
                className="rounded-lg shadow-xl w-full h-full object-cover"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              />
            </ScrollReveal>
            <ScrollReveal direction="right">
              <motion.img 
                src="/AdobeStock_387693488+(1)-556h.jpeg"
                alt="Expert Technician at Work"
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

      {/* Warranty Section */}
      <section className="py-20 bg-light">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="max-w-4xl mx-auto text-center">
              <motion.img 
                src="/warranty-img-removebg-preview+1-8b134481-659w.png" 
                alt="NAPA Warranty" 
                className="h-24 w-auto mx-auto mb-6"
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              />
              <h2 className="heading-xl mb-4">NAPA AutoCare Peace of Mind Warranty</h2>
              <p className="body-lg text-muted-foreground mb-6">
                All our repairs are backed by the NAPA AutoCare 2-year/24,000-mile nationwide warranty. 
                This means you're covered wherever you go in North America.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                {[
                  { title: '2 Years', desc: 'Warranty Coverage' },
                  { title: '24,000 Miles', desc: 'Distance Coverage' },
                  { title: 'Nationwide', desc: 'Coverage Area' }
                ].map((item, index) => (
                  <AnimatedCard key={index} delay={index * 0.1}>
                    <motion.div 
                      className="p-6 bg-white rounded-lg shadow-sm hover:shadow-lg transition-all cursor-pointer"
                      whileHover={{ y: -5 }}
                    >
                      <h3 className="heading-sm mb-2">{item.title}</h3>
                      <p className="body-sm text-muted-foreground">{item.desc}</p>
                    </motion.div>
                  </AnimatedCard>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <BookingModal open={bookingModalOpen} onOpenChange={setBookingModalOpen} />
    </div>
  )
}