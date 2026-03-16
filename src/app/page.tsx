import { HeroSection } from "@/components/ui-custom/HeroSection";
import { ServiceCard } from "@/components/ui-custom/ServiceCard";
import { DoctorCard } from "@/components/ui-custom/DoctorCard";
import { TestimonialSlider } from "@/components/ui-custom/TestimonialSlider";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Activity, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { SERVICES, WHY_CHOOSE_US, DOCTORS, FAQS } from "@/lib/constants";
import * as motion from "framer-motion/client";

export default function Home() {
  return (
    <div className="flex flex-col gap-24 overflow-hidden">
      {/* Hero Section */}
      <HeroSection />

      {/* Services Overview */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight text-foreground">Our Specialized Services</h2>
          <p className="text-muted-foreground text-lg md:text-xl font-medium leading-relaxed">
            We offer evidence-based, highly personalized physiotherapy and rehabilitation programs for rapid recovery.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.description}
                href={service.href}
                icon={<Icon className="h-6 w-6" />}
                featured={service.featured}
                index={index}
              />
            );
          })}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-14 text-center"
        >
          <Link href="/services" className="inline-flex h-14 items-center justify-center rounded-full border-2 border-primary/20 bg-background hover:border-primary hover:bg-primary/5 hover:-translate-y-1 px-10 text-base font-bold shadow-sm transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
            View All Treatments
          </Link>
        </motion.div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-secondary/10 py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(30,58,138,0.15)] border border-border/50 h-[500px] bg-secondary/30 flex items-center justify-center group"
            >
              <div className="absolute inset-0 w-full h-full">
                <Image
                  src="/images/clinic_reception_1773682923805.png"
                  alt="Modern Clinic Reception at Core Health"
                  fill
                  className="object-cover transition-transform duration-[20s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/30 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-60"></div>
              </div>
              <div className="relative z-10 flex flex-col items-center gap-4 group-hover:scale-105 transition-transform duration-500">
                <div className="w-24 h-24 bg-background/95 backdrop-blur-md rounded-full shadow-2xl flex items-center justify-center">
                  <Activity className="w-12 h-12 text-primary" />
                </div>
                <span className="font-bold text-lg bg-background/95 backdrop-blur-md px-6 py-2.5 rounded-full shadow-xl">State of the Art Clinic</span>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <span className="text-primary font-bold tracking-wider uppercase text-sm mb-3 block">Why Choose Core Health</span>
                <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-foreground leading-tight tracking-tight">
                  World-Class Care,<br /> Right Here in Vapi
                </h2>
                <p className="text-muted-foreground text-lg md:text-xl font-medium leading-relaxed">
                  We are committed to providing the highest standard of physical therapy. Our holistic approach treats the root cause of your pain, not just the symptoms.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {WHY_CHOOSE_US.map((feature, i) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.4 + (i * 0.1) }}
                    key={i} className="flex items-center gap-4 bg-background p-3 rounded-xl border border-border/50 shadow-sm"
                  >
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                    <span className="font-bold text-foreground">{feature}</span>
                  </motion.div>
                ))}
              </div>

              <Link href="/about" className="inline-flex h-14 items-center justify-center rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-10 text-base font-bold shadow-xl shadow-primary/20 hover:-translate-y-1 transition-all duration-300 mt-6 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                Learn More About Us
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Meet Our Doctors */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Experts</h2>
            <p className="text-muted-foreground text-lg">
              Our team of certified physiotherapists have decades of combined experience in specialized spinal and sports rehabilitation.
            </p>
          </div>
          <Link href="/doctors" className="inline-flex h-10 items-center justify-center rounded-lg hover:bg-primary/5 hover:text-primary gap-2 px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
            View All Team Members <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DOCTORS.map((doctor, index) => (
            <DoctorCard
              key={index}
              name={doctor.name}
              specialization={doctor.specialization}
              experience={doctor.experience}
              description={doctor.description}
              certifications={doctor.certifications}
              reviews={doctor.reviews}
              index={index}
            />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gradient-to-br from-secondary/20 to-primary/5 py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Patient Recovery Stories</h2>
            <p className="text-muted-foreground text-lg">
              Don't just take our word for it. Read how we've helped thousands of patients reclaim their lives.
            </p>
          </div>

          <TestimonialSlider />
        </div>
      </section>

      {/* Location */}
      <section className="bg-secondary/10 py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Find Us on Google Maps</h2>
            <p className="text-muted-foreground text-lg">
              Visit our state-of-the-art clinic conveniently located in Shoppers Gate, Vapi.
            </p>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-xl border h-[450px] bg-muted relative">
             <iframe src="https://maps.google.com/maps?q=Core%20Health%20Physiotherapy%20%26%20Rehab%20Center%20-%20VAPI,%20Shop%20No.128,%20Shoppers%20Gate&t=&z=15&ie=UTF8&iwloc=&output=embed" width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">FAQ</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Frequently<br /> Asked Questions</h2>
            <p className="text-muted-foreground text-lg mb-8">
              Have more questions about our treatments, booking process, or insurance? We are here to help.
            </p>
            <div className="bg-secondary/20 p-6 rounded-2xl border border-border/50">
              <h3 className="font-semibold text-lg mb-2">Still have questions?</h3>
              <p className="text-sm text-muted-foreground mb-4">Call us directly to speak with our front desk.</p>
              <a href="tel:+919876543210" className="inline-flex items-center gap-2 font-bold text-primary text-xl">
                +91 98765 43210
              </a>
            </div>
          </div>

          <div>
            <Accordion defaultValue={["item-1", "item-2"]}>
              {FAQS.map((faq) => (
                <AccordionItem key={faq.value} value={faq.value} className="border-b-border/60">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline hover:text-primary">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-20 mb-[-1.5rem]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Ready to Start Your Recovery?</h2>
          <p className="text-xl opacity-90 mb-10 text-white/90 font-light">
            Book your consultation today and take the first step towards a pain-free, active lifestyle.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="inline-flex h-14 w-full sm:w-auto items-center justify-center rounded-full bg-secondary text-secondary-foreground hover:scale-105 px-10 text-lg font-bold shadow-xl transition-transform focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
              Book an Appointment
            </Link>
            <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="inline-flex h-14 w-full sm:w-auto items-center justify-center rounded-full border border-white/30 text-white hover:bg-white/10 hover:text-white px-10 text-lg font-bold shadow-xl transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
