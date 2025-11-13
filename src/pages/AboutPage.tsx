import { Award, Shield, Users, Heart, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { AnimatedCard } from '@/components/animations/AnimatedCard'
import { WaveDivider } from '@/components/animations/WaveDivider'
import { StaggerContainer, StaggerItem } from '@/components/animations/StaggerContainer'

export function AboutPage() {
  const team = [
    {
      name: 'John Smith',
      role: 'Owner & Master Technician',
      image: 'https://i.pravatar.cc/150?img=12',
      certifications: ['ASE Master Certified', '30+ Years Experience'],
    },
    {
      name: 'Mike Johnson',
      role: 'Lead Technician',
      image: 'https://i.pravatar.cc/150?img=13',
      certifications: ['ASE Certified', 'Electrical Specialist'],
    },
    {
      name: 'Sarah Williams',
      role: 'Service Advisor',
      image: 'https://i.pravatar.cc/150?img=14',
      certifications: ['Customer Service Expert', '10+ Years Experience'],
    },
    {
      name: 'David Martinez',
      role: 'Technician',
      image: 'https://i.pravatar.cc/150?img=15',
      certifications: ['ASE Certified', 'Diagnostic Specialist'],
    },
  ]

  const values = [
    {
      icon: Heart,
      title: 'Customer First',
      description: 'We treat every customer like family and every vehicle like our own.',
    },
    {
      icon: Shield,
      title: 'Honesty & Integrity',
      description: 'Transparent pricing and honest recommendations you can trust.',
    },
    {
      icon: Award,
      title: 'Quality Workmanship',
      description: 'Expert repairs backed by our warranty and decades of experience.',
    },
    {
      icon: Users,
      title: 'Community Focused',
      description: 'Proud to serve the Ames community for over 27 years.',
    },
  ]

  return (
    <div className="w-full">
      {/* Hero Section with Background */}
      <section className="relative py-20 bg-gradient-to-br from-primary to-secondary text-white overflow-hidden">
        {/* Background Pattern */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'url(/bg-3faab00b-1920w.png)', backgroundSize: 'cover' }}
        />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-white text-primary">About Us</Badge>
            <h1 className="heading-hero text-white mb-6">Family-Owned Since 1997</h1>
            <p className="body-lg text-white/90 max-w-2xl mx-auto">
              Three generations of automotive excellence serving the Ames community
            </p>
          </motion.div>
        </div>
      </section>

      {/* Wave Divider */}
      <WaveDivider color="#FFFFFF" />

      {/* Story Section */}
      <section className="py-20 relative">
        {/* Pattern Background */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'url(/main-pattern-5333h.jpg)', backgroundSize: '400px' }}
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <div>
                <h2 className="heading-xl mb-6">Our Story</h2>
                <div className="space-y-4 body-base text-muted-foreground">
                <p>
                  Fix It Auto Repair was founded in 1997 by John Smith, a master technician with a passion for 
                  automotive excellence and customer service. What started as a small one-bay shop has grown into 
                  Ames' most trusted auto repair facility.
                </p>
                <p>
                  For over 27 years, we've been committed to providing honest, reliable, and affordable auto repair 
                  services to our community. Our family-owned business has built its reputation on integrity, quality 
                  workmanship, and treating every customer like family.
                </p>
                <p>
                  Today, our team of ASE certified technicians continues to uphold the same values that John founded 
                  the business on. We invest in the latest diagnostic equipment and training to ensure we can service 
                  all makes and models, from classic cars to the newest vehicles on the road.
                </p>
                <p>
                  We're proud to be part of the NAPA AutoCare network, which allows us to offer a nationwide 2-year/24,000-mile 
                  warranty on all our repairs. This gives our customers peace of mind knowing they're covered wherever they go.
                </p>
              </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="space-y-6">
                <motion.img 
                  src="/hero-front-shop-1920w.jpg" 
                  alt="Fix It Auto Repair Shop" 
                  className="rounded-lg shadow-xl w-full"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="grid grid-cols-2 gap-4">
                  <motion.img 
                    src="/AdobeStock_276628168-291h.jpeg" 
                    alt="Shop Interior" 
                    className="rounded-lg shadow-lg w-full h-48 object-cover"
                    whileHover={{ scale: 1.05, rotate: -2 }}
                    transition={{ duration: 0.3 }}
                  />
                  <motion.img 
                    src="/AdobeStock_387693488+(1)-556h.jpeg" 
                    alt="Technician at Work" 
                    className="rounded-lg shadow-lg w-full h-48 object-cover"
                    whileHover={{ scale: 1.05, rotate: 2 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Wave Divider */}
      <WaveDivider color="#F3F4F6" flip />

      {/* Values Section */}
      <section className="py-20 bg-light">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-12">
              <Badge className="mb-4">Our Values</Badge>
              <h2 className="heading-xl mb-4">What We Stand For</h2>
              <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
                The principles that guide everything we do
              </p>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <StaggerItem key={index}>
                <AnimatedCard hoverScale={1.05}>
                  <Card className="text-center hover:shadow-2xl transition-all h-full border-2 hover:border-primary group">
                    <CardContent className="p-6">
                      <motion.div 
                        className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition-all"
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      >
                        <value.icon className="h-8 w-8 text-primary group-hover:text-white transition-colors" />
                      </motion.div>
                      <h3 className="heading-sm mb-2">{value.title}</h3>
                      <p className="body-sm text-muted-foreground">{value.description}</p>
                    </CardContent>
                  </Card>
                </AnimatedCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Wave Divider */}
      <WaveDivider color="#FFFFFF" />

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-12">
              <Badge className="mb-4">Our Team</Badge>
              <h2 className="heading-xl mb-4">Meet Our Expert Technicians</h2>
              <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
                ASE certified professionals dedicated to keeping your vehicle running smoothly
              </p>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <StaggerItem key={index}>
                <AnimatedCard hoverScale={1.05}>
                  <Card className="text-center hover:shadow-2xl transition-all h-full border-2 hover:border-primary group">
                    <CardContent className="p-6">
                      <motion.img 
                        src={member.image} 
                        alt={member.name}
                        className="w-32 h-32 rounded-full mx-auto mb-4 object-cover ring-4 ring-primary/10 group-hover:ring-primary/30 transition-all"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ duration: 0.3 }}
                      />
                      <h3 className="heading-sm mb-1">{member.name}</h3>
                      <p className="text-primary font-medium mb-4">{member.role}</p>
                      <div className="space-y-2">
                        {member.certifications.map((cert, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CheckCircle className="h-4 w-4 text-success flex-shrink-0" />
                            <span>{cert}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </AnimatedCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 bg-dark text-white relative overflow-hidden">
        {/* Logo Watermark */}
        <div 
          className="absolute right-0 top-0 w-1/2 h-full opacity-5"
          style={{ backgroundImage: 'url(/fix-it-logo-1920w.jpg)', backgroundSize: 'contain', backgroundRepeat: 'no-repeat', backgroundPosition: 'right center' }}
        />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <ScrollReveal>
            <h2 className="heading-xl text-white mb-8">Certified & Trusted</h2>
          </ScrollReveal>
          <div className="flex flex-wrap justify-center items-center gap-12">
            <ScrollReveal delay={0.2}>
              <motion.div
                whileHover={{ scale: 1.1, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <img 
                  src="/454-4549310_ase-certified-ase-certified-logo-clipart-84w.png" 
                  alt="ASE Certified" 
                  className="h-24 w-auto mx-auto mb-4"
                />
                <p className="body-base text-white/90">ASE Certified Technicians</p>
              </motion.div>
            </ScrollReveal>
            <ScrollReveal delay={0.4}>
              <motion.div
                whileHover={{ scale: 1.1, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <img 
                  src="/warranty-img-removebg-preview+1-8b134481-659w.png" 
                  alt="NAPA Warranty" 
                  className="h-24 w-auto mx-auto mb-4"
                />
                <p className="body-base text-white/90">NAPA AutoCare Center</p>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  )
}