import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Calendar } from "lucide-react";

// Mock database for service data
const serviceData = {
  "back-pain": {
    title: "Back Pain & Sciatica Treatment",
    description: "Advanced non-surgical spinal decompression and manual therapy for sustained relief from lumbar pain.",
    symptoms: ["Shooting pain down the leg (sciatica)", "Muscle spasms in lower back", "Numbness or tingling", "Pain worsening after prolonged sitting"],
    causes: ["Herniated or bulging discs", "Poor posture", "Muscle strains", "Degenerative disc disease"],
    approach: "We utilize FDA-approved Spinal Decompression Therapy to gently separate the vertebrae, relieving pressure on the spinal nerves. This is combined with core stabilization exercises.",
    timeline: "Significant pain reduction is typically observed within 4-6 sessions, with full functional recovery taking 6-12 weeks depending on severity.",
  },
  "neck-pain": {
    title: "Neck Pain & Cervical Care",
    description: "Expert mobilization and targeted exercises to relieve neck stiffness and associated headaches.",
    symptoms: ["Stiff neck and reduced mobility", "Cervicogenic headaches", "Pain radiating to shoulders or arms", "Muscle tightness"],
    causes: ["Text-neck syndrome (prolonged device use)", "Whiplash from accidents", "Cervical spondylosis", "Poor sleeping positions"],
    approach: "Our physiotherapists use advanced manual therapy techniques, including joint mobilization and soft tissue release, followed by ergonomic lifestyle advice postural correction exercises.",
    timeline: "Most patients experience immediate relief from stiffness after the first 2 sessions. Complete restoration of mobility usually takes 3-6 weeks.",
  },
  "sports-injury": {
    title: "Sports Injury Rehabilitation",
    description: "Get back in the game faster with our elite sports physical therapy and active recovery programs.",
    symptoms: ["Acute pain during movement", "Swelling and inflammation", "Reduced range of motion", "Instability in joints"],
    causes: ["Ligament sprains (ACL, MCL)", "Muscle strains (hamstring, calf)", "Overuse injuries (tennis elbow)", "Impact trauma"],
    approach: "We employ a multi-phase recovery model: Acute pain management (ice, electrical stimulation) -> Tissue healing (laser therapy, manual work) -> Functional restoration (sports-specific drills).",
    timeline: "Recovery varies greatly. Minor sprains take 2-4 weeks, while major post-surgical sports rehab (like ACL) can take 6-9 months.",
  },
  "post-surgery": {
    title: "Post-Surgery Rehabilitation",
    description: "Safe, guided recovery following joint replacements, ligament repairs, and orthopedic surgeries.",
    symptoms: ["Post-operative pain and swelling", "Severe stiffness and scarring", "Muscle atrophy and weakness", "Difficulty walking independently"],
    causes: ["Total Knee Replacement (TKR)", "Total Hip Replacement", "Spinal fusion surgeries", "Rotator cuff repair"],
    approach: "We follow strict protocols aligned with your surgeon's guidelines. Early phases focus on passive mobilization and reducing swelling, progressing to active-assisted range of motion and finally strengthening.",
    timeline: "A dedicated effort! Initial phase takes 4-6 weeks for basic mobility. Full strength and return to normal activities takes 3-6 months.",
  },
  "neurological": {
    title: "Neurological Physiotherapy",
    description: "Specialized movement re-education to improve function after neurological impairment.",
    symptoms: ["Muscle weakness or paralysis", "Poor balance and coordination", "Spasticity or high muscle tone", "Difficulty walking or transferring"],
    causes: ["Stroke (CVA)", "Parkinson's Disease", "Multiple Sclerosis", "Spinal Cord Injuries", "Traumatic Brain Injuries"],
    approach: "Treatment is highly individualized based on neuroplasticity principles. We use task-specific training, gait re-education, balance drills, and functional electrical stimulation (FES) to forge new neural pathways.",
    timeline: "Neurological rehab is a long-term process. Regular sessions over 3-12 months are often required for optimal independence and quality of life.",
  },
  "geriatric": {
    title: "Geriatric Physiotherapy",
    description: "Compassionate care aimed at maintaining independence, mobility, and preventing falls in older adults.",
    symptoms: ["Joint pain and stiffness", "General weakness", "Fear of falling", "Difficulty climbing stairs or rising from a chair"],
    causes: ["Osteoarthritis and rheumatoid arthritis", "Osteoporosis", "Age-related muscle loss (sarcopenia)", "Balance disorders"],
    approach: "Gentle, low-impact strength training combined with flexibility exercises, fall prevention balance training, and pain management modalities like heat and laser therapy.",
    timeline: "Ongoing management. Patients usually feel stronger and more confident after 4-8 weeks of consistent therapy.",
  }
};

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = serviceData[slug as keyof typeof serviceData];
  
  if (!service) {
    return { title: 'Service Not Found' }
  }
  
  return {
    title: `${service.title} | CorePhysio`,
    description: service.description,
  }
}

export default async function ServiceDetailsPage({ params }: Props) {
  const { slug } = await params;
  const service = serviceData[slug as keyof typeof serviceData];

  if (!service) {
    notFound();
  }

  return (
    <div className="pb-24">
      {/* Header */}
      <section className="bg-primary text-primary-foreground pt-20 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <Link href="/services" className="text-primary-foreground/70 hover:text-white inline-flex items-center text-sm mb-6 transition-colors">
             &larr; Back to all services
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{service.title}</h1>
          <p className="text-xl opacity-90 leading-relaxed max-w-3xl">
            {service.description}
          </p>
        </div>
      </section>

      {/* Content Grid */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl mt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          <div className="md:col-span-2 space-y-12">
            {/* Treatment Approach */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Our Treatment Approach</h2>
              <p className="text-muted-foreground text-lg leading-relaxed bg-secondary/20 p-6 rounded-2xl border">
                {service.approach}
              </p>
            </div>

            {/* Symptoms & Causes Grid */}
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                   <div className="w-2 h-8 bg-primary rounded-full"></div>
                   Common Symptoms
                </h3>
                <ul className="space-y-3">
                  {service.symptoms.map((symptom, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span>{symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                   <div className="w-2 h-8 bg-destructive/60 rounded-full"></div>
                   Common Causes
                </h3>
                <ul className="space-y-3">
                  {service.causes.map((cause, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-destructive/60 shrink-0 mt-2.5"></span>
                      <span>{cause}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Recovery Timeline */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Recovery Timeline</h2>
              <div className="border-l-4 border-emerald-500 pl-6 py-2">
                <p className="text-muted-foreground text-lg italic">
                  "{service.timeline}"
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar CTA */}
          <div>
            <div className="bg-card border shadow-lg rounded-2xl p-6 sticky top-28">
              <h3 className="text-xl font-bold mb-2">Need Expert Care?</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Don't let pain hold you back. Schedule a detailed assessment with our specialists today.
              </p>
              
              <Link href="/contact" className="inline-flex h-11 w-full items-center justify-center rounded-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2 text-sm font-medium shadow transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                <Calendar className="w-4 h-4" />
                Book Consultation
              </Link>
              
              <div className="mt-6 pt-6 border-t text-center">
                <span className="text-sm font-medium text-muted-foreground block mb-1">Or call us directly</span>
                <a href="tel:+919876543210" className="text-xl font-bold text-primary hover:underline">
                  +91 98765 43210
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
