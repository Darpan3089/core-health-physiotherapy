import { ServiceCard } from "@/components/ui-custom/ServiceCard";
import { Activity, Bone, Stethoscope, UserPlus, HeartPulse, Workflow } from "lucide-react";

export const metadata = {
  title: "Our Physiotherapy Services | CorePhysio",
  description: "Comprehensive physiotherapy services including back pain treatment, sports injury rehab, and post-surgery care.",
};

export default function ServicesPage() {
  return (
    <div className="pb-24">
      <section className="bg-secondary/20 pt-24 pb-16 border-b mb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Specialized Treatments</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            We offer a wide range of advanced physiotherapy services tailored to your specific needs and recovery goals.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ServiceCard 
            title="Back Pain & Sciatica"
            description="Our non-surgical spinal decompression therapy relieves pressure on discs and nerves, offering long-term relief from chronic back pain."
            href="/services/back-pain"
            icon={<Activity className="h-6 w-6" />}
          />
          <ServiceCard 
            title="Neck Pain Treatment"
            description="Targeted manual therapy and mobilization techniques to alleviate stiffness, cervical spondylosis, and tension headaches."
            href="/services/neck-pain"
            icon={<Workflow className="h-6 w-6" />}
          />
          <ServiceCard 
            title="Sports Injury Rehabilitation"
            description="Accelerate your return to play with our specialized sports physical therapy, kinesiotaping, and functional strength conditioning."
            href="/services/sports-injury"
            icon={<UserPlus className="h-6 w-6" />}
          />
          <ServiceCard 
            title="Post-Surgery Rehab"
            description="Crucial post-operative care following joint replacements, ACL repairs, or spinal surgeries to restore normal function safely."
            href="/services/post-surgery"
            icon={<HeartPulse className="h-6 w-6" />}
          />
          <ServiceCard 
            title="Neurological Physiotherapy"
            description="Enhance motor control, balance, and independence after stroke, spinal cord injury, or living with Parkinson's disease."
            href="/services/neurological"
            icon={<Stethoscope className="h-6 w-6" />}
          />
          <ServiceCard 
            title="Geriatric & Joint Care"
            description="Gentle, effective treatments for age-related conditions like osteoarthritis, osteopenia, and improving overall balance to prevent falls."
            href="/services/geriatric"
            icon={<Bone className="h-6 w-6" />}
          />
        </div>
      </section>
    </div>
  );
}
