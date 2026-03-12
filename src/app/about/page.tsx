import { DoctorCard } from "@/components/ui-custom/DoctorCard";
import { Award, Target, Users, ShieldCheck, Activity } from "lucide-react";

export const metadata = {
  title: "About Us - CorePhysio",
  description: "Learn about Core Health's history, mission, and our team of expert physiotherapists in Vapi.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section */}
      <section className="bg-secondary/20 pt-24 pb-16 border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Core Health</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            We are Vapi's premier destination for advanced spine care, sports injury rehabilitation, and holistic physiotherapy.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          <div className="space-y-6">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
              <Target className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-3xl font-bold">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              To provide evidence-based, highly personalized physical therapy that focuses on long-term recovery and preventing future injuries. We believe in treating the root cause of the pain, not just masking the symptoms.
            </p>
          </div>
          <div className="space-y-6">
            <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center">
              <ShieldCheck className="w-8 h-8 text-emerald-600" />
            </div>
            <h2 className="text-3xl font-bold">Our Vision</h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              To be the most trusted and technologically advanced physical rehabilitation center in Gujarat, setting new standards in non-surgical orthopedic and neurological care.
            </p>
          </div>
        </div>
      </section>

      {/* Stats/History */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <span className="text-4xl md:text-5xl font-bold">15+</span>
              <p className="text-primary-foreground/80 font-medium">Years of Experience</p>
            </div>
            <div className="space-y-2">
              <span className="text-4xl md:text-5xl font-bold">5k+</span>
              <p className="text-primary-foreground/80 font-medium">Patients Recovered</p>
            </div>
            <div className="space-y-2">
              <span className="text-4xl md:text-5xl font-bold">12</span>
              <p className="text-primary-foreground/80 font-medium">Expert Therapists</p>
            </div>
            <div className="space-y-2">
              <span className="text-4xl md:text-5xl font-bold">1</span>
              <p className="text-primary-foreground/80 font-medium">Clinic Location</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">Our Experts</span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet the Medical Team</h2>
          <p className="text-muted-foreground text-lg">
            Our highly decorated team consists of specialists across various fields of physical rehabilitation.
          </p>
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

      {/* Infrastructure */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-secondary/10 rounded-3xl p-8 md:p-16 border text-center">
          <h2 className="text-3xl font-bold mb-6">World-Class Infrastructure</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Our clinics are equipped with FDA-approved advanced modalities including Laser Therapy, Spinal Decompression Systems, and specialized sports rehab gyms to ensure you get the absolute best care possible.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-background rounded-xl p-6 shadow-sm border">
              <Award className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="font-bold">FDA Approved Tech</h3>
            </div>
            <div className="bg-background rounded-xl p-6 shadow-sm border">
              <Users className="w-8 h-8 text-emerald-500 mx-auto mb-4" />
              <h3 className="font-bold">Private Consultation</h3>
            </div>
            <div className="bg-background rounded-xl p-6 shadow-sm border">
              <Activity className="w-8 h-8 text-accent-foreground mx-auto mb-4" />
              <h3 className="font-bold">Modern Rehab Gym</h3>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
