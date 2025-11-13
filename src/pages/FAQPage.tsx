import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { AnimatedButton } from '@/components/animations/AnimatedButton'
import { WaveDivider } from '@/components/animations/WaveDivider'

export function FAQPage() {
  const faqs = [
    {
      category: 'General',
      questions: [
        {
          question: 'What types of vehicles do you service?',
          answer: 'We service all makes and models of domestic, Asian, and European vehicles. Our ASE certified technicians have the expertise and equipment to handle everything from classic cars to the latest models.',
        },
        {
          question: 'Do I need an appointment?',
          answer: 'While we accept walk-ins, we highly recommend scheduling an appointment to ensure we can accommodate you at your preferred time. You can book online through our website or call us at (515) 292-0177.',
        },
        {
          question: 'How long will my service take?',
          answer: 'Service times vary depending on the work needed. Simple services like oil changes typically take 30-45 minutes, while more complex repairs may take several hours or require leaving your vehicle overnight. We\'ll provide an estimated completion time when you schedule your appointment.',
        },
        {
          question: 'Do you offer a shuttle service or loaner cars?',
          answer: 'We offer a comfortable waiting room with WiFi for shorter services. For longer repairs, we can arrange alternative transportation options. Please ask our service advisors about available options when scheduling your appointment.',
        },
      ],
    },
    {
      category: 'Pricing & Payment',
      questions: [
        {
          question: 'How much will my repair cost?',
          answer: 'We provide free estimates for all repairs. After diagnosing your vehicle, we\'ll give you a detailed written estimate before performing any work. We believe in transparent pricing with no hidden fees.',
        },
        {
          question: 'What payment methods do you accept?',
          answer: 'We accept cash, all major credit cards (Visa, MasterCard, American Express, Discover), and debit cards. We also offer financing options for larger repairs through approved credit.',
        },
        {
          question: 'Do you price match?',
          answer: 'We strive to offer competitive pricing for quality service. If you have a written estimate from another reputable shop, bring it in and we\'ll do our best to match or beat it while maintaining our high standards of quality.',
        },
      ],
    },
    {
      category: 'Warranty & Quality',
      questions: [
        {
          question: 'What warranty do you offer on repairs?',
          answer: 'All our repairs are backed by the NAPA AutoCare 2-year/24,000-mile nationwide warranty. This means you\'re covered wherever you go in North America. Some parts may have longer manufacturer warranties.',
        },
        {
          question: 'What if I have a problem after the repair?',
          answer: 'If you experience any issues with a repair we\'ve performed, bring your vehicle back immediately. We stand behind our work and will make it right at no additional charge if the issue is related to our service.',
        },
        {
          question: 'Are your technicians certified?',
          answer: 'Yes! All our technicians are ASE (Automotive Service Excellence) certified. We invest in ongoing training to ensure our team stays current with the latest automotive technology and repair techniques.',
        },
      ],
    },
    {
      category: 'Services',
      questions: [
        {
          question: 'How often should I get an oil change?',
          answer: 'Most modern vehicles need an oil change every 5,000-7,500 miles with synthetic oil, or every 3,000-5,000 miles with conventional oil. However, always refer to your vehicle\'s owner\'s manual for manufacturer recommendations.',
        },
        {
          question: 'When should I replace my timing belt?',
          answer: 'Timing belt replacement intervals vary by vehicle, typically between 60,000-100,000 miles. Check your owner\'s manual for your specific vehicle\'s recommendation. This is critical maintenance that prevents costly engine damage.',
        },
        {
          question: 'Do you perform state inspections?',
          answer: 'Yes, we perform complete vehicle inspections and can identify any issues that need attention. We\'ll provide a detailed report of your vehicle\'s condition and recommend necessary repairs.',
        },
        {
          question: 'Can you diagnose my check engine light?',
          answer: 'Absolutely! We use advanced diagnostic equipment to read error codes and identify the root cause of your check engine light. Our diagnostic service includes a comprehensive scan and detailed explanation of any issues found.',
        },
      ],
    },
  ]

  return (
    <div className="w-full">
      {/* Hero Section with Background */}
      <section className="relative py-20 bg-gradient-to-br from-primary to-secondary text-white overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'url(/Mask+group-1920w.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}
        />
        
        {/* Pattern Overlay */}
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
            <Badge className="mb-4 bg-white text-primary">FAQ</Badge>
            <h1 className="heading-hero text-white mb-6">Frequently Asked Questions</h1>
            <p className="body-lg text-white/90 max-w-2xl mx-auto">
              Find answers to common questions about our services
            </p>
          </motion.div>
        </div>
      </section>

      {/* Wave Divider */}
      <WaveDivider color="#FFFFFF" />

      {/* FAQ Sections */}
      <section className="py-20 relative">
        {/* Background Pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'url(/main-pattern-5333h.jpg)', backgroundSize: '400px' }}
        />
        
        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          {faqs.map((category, categoryIndex) => (
            <ScrollReveal key={categoryIndex} delay={categoryIndex * 0.1}>
              <div className="mb-12">
                <h2 className="heading-lg mb-6">{category.category}</h2>
                <Accordion type="single" collapsible className="w-full">
                  {category.questions.map((faq, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <AccordionItem value={`${categoryIndex}-${index}`} className="border-2 mb-2 rounded-lg px-4 hover:border-primary transition-all">
                        <AccordionTrigger className="text-left heading-sm hover:text-primary transition-colors">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="body-base text-muted-foreground">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    </motion.div>
                  ))}
                </Accordion>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Visual Break Section */}
      <section className="py-20 bg-light">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ScrollReveal direction="left">
              <motion.img 
                src="/AdobeStock_276628168-291h.jpeg"
                alt="Expert Auto Service"
                className="rounded-lg shadow-xl w-full h-full object-cover"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              />
            </ScrollReveal>
            <ScrollReveal direction="right">
              <motion.img 
                src="/AdobeStock_387693488+(1)-556h.jpeg"
                alt="Professional Technicians"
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

      {/* Still Have Questions */}
      <section className="py-20 bg-light">
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal>
            <h2 className="heading-xl mb-4">Still Have Questions?</h2>
            <p className="body-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Can't find the answer you're looking for? Our friendly team is here to help.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <AnimatedButton variant="default" size="lg" asChild>
                <a href="tel:+15152920177">
                  Call Us: (515) 292-0177
                </a>
              </AnimatedButton>
              <AnimatedButton variant="outline" size="lg" asChild>
                <a href="/contact">
                  Contact Us
                </a>
              </AnimatedButton>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}