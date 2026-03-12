import { HeroSection } from "@/components/ui-custom/HeroSection";
import { ServiceCard } from "@/components/ui-custom/ServiceCard";
import { DoctorCard } from "@/components/ui-custom/DoctorCard";
import { TestimonialSlider } from "@/components/ui-custom/TestimonialSlider";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Activity, Bone, Stethoscope, UserPlus, HeartPulse, Workflow, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-24">
      {/* Hero Section */}
      <HeroSection />

      {/* Services Overview */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Specialized Services</h2>
          <p className="text-muted-foreground text-lg">
            We offer evidence-based, highly personalized physiotherapy and rehabilitation programs for rapid recovery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ServiceCard
            title="Non-Surgical Spinal Decompression"
            description="Advanced treatment for slipped discs, sciatica, and chronic back pain without undergoing surgery."
            href="/services/back-pain"
            icon={Activity}
            featured={true}
          />
          <ServiceCard
            title="Sports Injury Rehabilitation"
            description="Get back to your peak performance with sport-specific physical therapy and strength training routines."
            href="/services/sports-injury"
            icon={UserPlus}
          />
          <ServiceCard
            title="Post-Surgery Rehab"
            description="Comprehensive post-operative care to restore mobility, reduce pain, and regain functional independence."
            href="/services/post-surgery"
            icon={HeartPulse}
          />
          <ServiceCard
            title="Manual Therapy"
            description="Expert joint and soft-tissue mobilization techniques to reduce stiffness and improve your range of motion."
            href="/services/manual-therapy"
            icon={Workflow}
          />
          <ServiceCard
            title="Neurological Physiotherapy"
            description="Specialized care for stroke, Parkinson's, and spinal cord injuries to enhance motor control and balance."
            href="/services/neurological"
            icon={Stethoscope}
          />
          <ServiceCard
            title="Bone & Joint Care"
            description="Effective treatments for arthritis, osteoporosis, and general joint pain to improve daily living."
            href="/services/orthopedic"
            icon={Bone}
          />
        </div>

        <div className="mt-12 text-center">
          <Link href="/services" className="inline-flex h-11 items-center justify-center rounded-full border border-border bg-background hover:bg-neutral-50 hover:text-foreground hover:shadow-md px-8 text-sm md:text-base font-medium shadow-sm transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
            View All Treatments
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-secondary/10 py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border h-[500px] bg-secondary/30 flex items-center justify-center group">
              <div className="absolute inset-0 w-full h-full">
                <img
                  src="/images/clinic_reception_1773337311381.png"
                  alt="Modern Clinic Reception"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/30 mix-blend-multiply transition-opacity group-hover:opacity-75"></div>
              </div>
              <div className="relative z-10 flex flex-col items-center gap-4">
                <div className="w-20 h-20 bg-background rounded-full shadow-lg flex items-center justify-center">
                  <Activity className="w-10 h-10 text-primary" />
                </div>
                <span className="font-semibold text-lg bg-background px-4 py-2 rounded-full shadow-sm">State of the Art Clinic</span>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">Why Choose CorePhysio</span>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                  World-Class Care,<br /> Right Here in Vapi
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  We are committed to providing the highest standard of physical therapy. Our holistic approach treats the root cause of your pain, not just the symptoms.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  "Highly Qualified Experts",
                  "Advanced Medical Equipment",
                  "Personalized Care Plans",
                  "No-Wait Appointments",
                  "Over 5000+ Success Stories",
                  "Clean, Modern Facility"
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                    <span className="font-medium text-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <Link href="/about" className="inline-flex h-11 items-center justify-center rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-8 text-base font-medium shadow-md transition-colors mt-4 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                Learn More About Us
              </Link>
            </div>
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
          <DoctorCard
            name="Dr. Hemangi Patel"
            specialization="Chief Physiotherapist & Spine Specialist"
            experience="15+ Years"
            description="Specializes in non-surgical spinal decompression, complex back pain cases, and neurological rehab."
            certifications={["M.P.T (Orthopedics)", "Certified Manual Therapist", "Spine Care Expert"]}
            reviews={142}
          />
          <DoctorCard
            name="Dr. Komal Shukla"
            specialization="Sports Rehab Specialist"
            experience="10+ Years"
            description="Expert in post-surgical knee and shoulder rehabilitation, treating professional athletes and sport enthusiasts."
            certifications={["M.P.T (Sports)", "Kinesiotaping Certified", "Dry Needling Expert"]}
            reviews={98}
          />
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
              <AccordionItem value="item-1" className="border-b-border/60">
                <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline hover:text-primary">What should I expect during my first visit?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Your first visit includes a comprehensive assessment by our expert physiotherapists. We will review your medical history, perform physical tests to identify the root cause of your pain, and create a customized treatment plan tailored to your needs.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2" className="border-b-border/60">
                <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline hover:text-primary">Is physiotherapy painful?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  While you may experience some mild discomfort or soreness during certain stretches and exercises, physiotherapy should not be intensely painful. Our therapists constantly communicate with you to ensure treatments are within your comfort level.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3" className="border-b-border/60">
                <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline hover:text-primary">Do I need a doctor's referral?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  No, you do not need a direct referral from a doctor to book an assessment with us. You can contact us directly to begin your recovery journey. However, if using health insurance, your provider might require one.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4" className="border-b-border/60">
                <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline hover:text-primary">How long is each session?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  A typical session lasts between 45 to 60 minutes, depending on the complexity of your condition and the specific modalities or exercises required for your treatment that day.
                </AccordionContent>
              </AccordionItem>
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
