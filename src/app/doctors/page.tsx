import { DoctorCard } from "@/components/ui-custom/DoctorCard";

export const metadata = {
  title: "Our Medical Team | CorePhysio",
  description: "Meet Ahmedabad's top physiotherapists, spine specialists, and sports rehabilitation experts.",
};

export default function DoctorsPage() {
  return (
    <div className="pb-24">
      <section className="bg-secondary/20 pt-24 pb-16 border-b mb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Meet Our Expert Specialists</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Our team brings together decades of clinical experience to provide you with unparalleled care and treatment.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <DoctorCard
            name="Dr. Hemangi Patel"
            specialization="Chief Physiotherapist & Spine Specialist"
            experience="4+ Years"
            description="Specializes in non-surgical spinal decompression, complex back pain cases, and neurological rehab."
            certifications={["M.P.T (Orthopedics)", "Certified Manual Therapist", "Spine Care Expert"]}
            reviews={142}
          />
          <DoctorCard
            name="Dr. Komal Shukla"
            specialization="Sports Rehab Specialist"
            experience="5+ Years"
            description="Expert in post-surgical knee and shoulder rehabilitation, treating professional athletes and sport enthusiasts."
            certifications={["M.P.T (Sports)", "Kinesiotaping Certified", "Dry Needling Expert"]}
            reviews={98}
          />
        </div>
      </section>
    </div>
  );
}
