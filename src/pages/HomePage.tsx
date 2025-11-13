import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Wrench, Settings, BatteryMedium, Wind, Clock5, Car, Star, Shield, Award, CheckCircle, ArrowRight, Phone } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'
import { BookingModal } from '@/components/BookingModal'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { AnimatedCard } from '@/components/animations/AnimatedCard'
import { FloatingElement } from '@/components/animations/FloatingElement'
import { CountUp } from '@/components/animations/CountUp'
import { WaveDivider } from '@/components/animations/WaveDivider'
import { StaggerContainer, StaggerItem } from '@/components/animations/StaggerContainer'
import { AnimatedButton } from '@/components/animations/AnimatedButton'

export function HomePage() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false)

  const services = [
    {
      icon: Wrench,
      title: 'Oil Changes',
      description: 'Quick and professional oil change service to keep your engine running smoothly.',
      price: 'Starting at $39.99',
    },
    {
      icon: Settings,
      title: 'Engine Tune-ups',
      description: 'Complete engine diagnostics and tune-up services for optimal performance.',
      price: 'Starting at $89.99',
    },
    {
      icon: BatteryMedium,
      title: 'Battery Service',
      description: 'Battery testing, replacement, and electrical system diagnostics.',
      price: 'Starting at $129.99',
    },
    {
      icon: Wind,
      title: 'A/C Service',
      description: 'Air conditioning repair and recharge to keep you cool all summer.',
      price: 'Starting at $79.99',
    },
    {
      icon: Clock5,
      title: 'Timing Belts',
      description: 'Expert timing belt replacement to prevent costly engine damage.',
      price: 'Starting at $299.99',
    },
    {
      icon: Car,
      title: 'Diagnostics',
      description: 'Advanced computer diagnostics to identify and fix any issues.',
      price: 'Starting at $59.99',
    },
  ]

  const testimonials = [
    {
      name: 'Sarah Johnson',
      rating: 5,
      text: 'Excellent service! The team at Fix It Auto Repair is professional, honest, and always goes above and beyond. Highly recommended!',
      image: 'https://i.pravatar.cc/150?img=1',
    },
    {
      name: 'Mike Peterson',
      rating: 5,
      text: 'Been coming here for years. Fair prices, quality work, and they always explain everything clearly. Best auto shop in Ames!',
      image: 'https://i.pravatar.cc/150?img=2',
    },
    {
      name: 'Emily Chen',
      rating: 5,
      text: 'As a woman, I appreciate how respectful and transparent they are. No upselling, just honest recommendations. Will definitely return!',
      image: 'https://i.pravatar.cc/150?img=3',
    },
    {
      name: 'David Martinez',
      rating: 5,
      text: 'Quick turnaround time and excellent customer service. They fixed my car right the first time. Very satisfied!',
      image: 'https://i.pravatar.cc/150?img=4',
    },
  ]

  const features = [
    {
      icon: Award,
      title: 'ASE Certified Technicians',
      description: 'Our team is certified and trained to handle all makes and models.',
    },
    {
      icon: Shield,
      title: 'NAPA Warranty',
      description: '2-year/24,000-mile peace of mind warranty on all repairs.',
    },
    {
      icon: CheckCircle,
      title: 'Family Owned',
      description: '27+ years of trusted service in the Ames community.',
    },
  ]

  return (
    <div className="w-full">
      {/* Hero Section with Parallax */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <motion.div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/hero-front-shop-2304w.jpg)' }}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
        >
          <div className="absolute inset-0 gradient-overlay"></div>
        </motion.div>
        
        {/* Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'url(/main-pattern-5333h.jpg)', backgroundSize: '400px' }}
        />
        
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Badge className="mb-6 bg-accent/90 text-white border-none text-base px-4 py-2">
              Trusted Since 1997
            </Badge>
          </motion.div>
          
          <motion.h1 
            className="heading-hero text-white mb-6 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Trusted Family-Owned Auto Repair in Ames, IA
          </motion.h1>
          
          <motion.p 
            className="body-lg text-white/90 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            27+ Years of Excellence • ASE Certified Technicians • NAPA Warranty
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <AnimatedButton 
              variant="accent" 
              size="xl"
              onClick={() => setBookingModalOpen(true)}
              className="min-w-[200px]"
            >
              Schedule Appointment
              <ArrowRight className="ml-2 h-5 w-5" />
            </AnimatedButton>
            <AnimatedButton 
              variant="outline" 
              size="xl"
              asChild
              className="min-w-[200px] bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
            >
              <Link to="/services">View Our Services</Link>
            </AnimatedButton>
          </motion.div>

          {/* Trust Badges with Floating Animation */}
          <motion.div 
            className="mt-12 flex flex-wrap justify-center gap-8 items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <FloatingElement duration={3} yOffset={8}>
              <div className="glass-effect rounded-lg px-6 py-3 hover:bg-white/20 transition-all cursor-pointer">
                <img 
                  src="/454-4549310_ase-certified-ase-certified-logo-clipart-84w.png" 
                  alt="ASE Certified" 
                  className="h-12 w-auto"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </FloatingElement>
            <FloatingElement duration={3.5} yOffset={10}>
              <div className="glass-effect rounded-lg px-6 py-3 hover:bg-white/20 transition-all cursor-pointer">
                <img 
                  src="/warranty-img-removebg-preview+1-8b134481-659w.png" 
                  alt="NAPA Warranty" 
                  className="h-12 w-auto"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </FloatingElement>
          </motion.div>
        </div>
      </section>

      {/* Wave Divider */}
      <WaveDivider color="#F3F4F6" />

      {/* Services Section with Stagger Animation */}
      <section className="py-20 bg-light relative overflow-hidden">
        {/* Background Pattern */}
        <div 
          className="absolute inset-0 opacity-3"
          style={{ backgroundImage: 'url(/bg-3faab00b-1920w.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-12">
              <Badge className="mb-4">Our Services</Badge>
              <h2 className="heading-xl mb-4">Expert Auto Repair Services</h2>
              <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
                From routine maintenance to complex repairs, we've got you covered
              </p>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <StaggerItem key={index}>
                <AnimatedCard hoverScale={1.05} className="h-full">
                  <Card className="group h-full border-2 hover:border-primary hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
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
                      <p className="font-semibold text-accent mb-4">{service.price}</p>
                      <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all">
                        Learn More
                      </Button>
                    </CardContent>
                  </Card>
                </AnimatedCard>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <ScrollReveal delay={0.3}>
            <div className="text-center mt-12">
              <AnimatedButton variant="secondary" size="lg" asChild>
                <Link to="/services">
                  View All Services
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </AnimatedButton>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Wave Divider */}
      <WaveDivider color="#FFFFFF" flip />

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4">Why Choose Us</Badge>
              <h2 className="heading-xl mb-6">Your Trusted Auto Repair Partner</h2>
              <p className="body-lg text-muted-foreground mb-8">
                At Fix It Auto Repair, we combine decades of experience with cutting-edge technology to provide the best service for your vehicle.
              </p>

              <div className="space-y-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0">
                      <feature.icon className="h-6 w-6 text-success" />
                    </div>
                    <div>
                      <h3 className="heading-sm mb-2">{feature.title}</h3>
                      <p className="body-base text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Stats with CountUp Animation */}
              <div className="grid grid-cols-2 gap-6 mt-12">
                <ScrollReveal delay={0.2}>
                  <motion.div 
                    className="text-center p-6 rounded-lg bg-primary/5 hover:bg-primary/10 transition-all cursor-pointer"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="heading-xl text-primary mb-2">
                      <CountUp value={27} suffix="+" />
                    </div>
                    <p className="body-base text-muted-foreground">Years of Experience</p>
                  </motion.div>
                </ScrollReveal>
                <ScrollReveal delay={0.4}>
                  <motion.div 
                    className="text-center p-6 rounded-lg bg-accent/5 hover:bg-accent/10 transition-all cursor-pointer"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="heading-xl text-accent mb-2">
                      <CountUp value={5000} suffix="+" />
                    </div>
                    <p className="body-base text-muted-foreground">Happy Customers</p>
                  </motion.div>
                </ScrollReveal>
              </div>
            </div>

            <ScrollReveal direction="right">
              <div className="relative">
                <motion.img 
                  src="/AdobeStock_225509977+(1)-1920w.jpeg" 
                  alt="Auto Repair Shop" 
                  className="rounded-lg shadow-2xl w-full"
                  loading="lazy"
                  decoding="async"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                />
                <FloatingElement duration={4} yOffset={12}>
                  <div className="absolute -bottom-6 -left-6 glass-effect rounded-lg p-6 max-w-xs hover:bg-white/20 transition-all">
                    <div className="flex items-center gap-3 mb-2">
                      <Shield className="h-8 w-8 text-accent" />
                      <div>
                        <p className="font-bold">NAPA Warranty</p>
                        <p className="text-sm">2 Year / 24,000 Miles</p>
                      </div>
                    </div>
                  </div>
                </FloatingElement>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-secondary relative overflow-hidden">
        {/* Decorative Image */}
        <div 
          className="absolute right-0 top-0 w-1/3 h-full opacity-10"
          style={{ backgroundImage: 'url(/Mask+group-1920w.jpg)', backgroundSize: 'cover', backgroundPosition: 'left' }}
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-white text-primary">Testimonials</Badge>
              <h2 className="heading-xl text-white mb-4">What Our Customers Say</h2>
              <p className="body-lg text-white/90 max-w-2xl mx-auto">
                Don't just take our word for it - hear from our satisfied customers
              </p>
            </div>
          </ScrollReveal>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Carousel className="max-w-5xl mx-auto">
              <CarouselContent>
                {testimonials.map((testimonial, index) => (
                  <CarouselItem key={index} className="md:basis-1/2">
                    <motion.div
                      whileHover={{ y: -5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Card className="h-full hover:shadow-2xl transition-shadow">
                        <CardContent className="p-6">
                          <motion.div 
                            className="flex gap-1 mb-4"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                          >
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <motion.div
                                key={i}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.1 * i, type: 'spring' }}
                              >
                                <Star className="h-5 w-5 fill-accent text-accent" />
                              </motion.div>
                            ))}
                          </motion.div>
                          <p className="body-base mb-6 italic">"{testimonial.text}"</p>
                          <div className="flex items-center gap-3">
                            <img 
                              src={testimonial.image} 
                              alt={testimonial.name}
                              className="w-12 h-12 rounded-full ring-2 ring-accent/20"
                            />
                            <div>
                              <p className="font-semibold">{testimonial.name}</p>
                              <p className="text-sm text-muted-foreground">Verified Customer</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex" />
              <CarouselNext className="hidden md:flex" />
            </Carousel>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark text-white relative overflow-hidden">
        {/* Logo Watermark */}
        <div 
          className="absolute left-0 bottom-0 w-1/2 h-full opacity-5"
          style={{ backgroundImage: 'url(/fix-it-logo-1920w.jpg)', backgroundSize: 'contain', backgroundRepeat: 'no-repeat', backgroundPosition: 'left bottom' }}
        />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <ScrollReveal>
            <h2 className="heading-xl text-white mb-6">Ready to Get Started?</h2>
            <p className="body-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Schedule your appointment today and experience the Fix It Auto Repair difference
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <AnimatedButton 
                variant="accent" 
                size="xl"
                onClick={() => setBookingModalOpen(true)}
              >
                Schedule Appointment
              </AnimatedButton>
              <AnimatedButton 
                variant="outline" 
                size="xl"
                asChild
                className="border-accent text-accent hover:bg-accent hover:text-white"
              >
                <a href="tel:+15152920177">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (515) 292-0177
                </a>
              </AnimatedButton>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <BookingModal open={bookingModalOpen} onOpenChange={setBookingModalOpen} />
    </div>
  )
}