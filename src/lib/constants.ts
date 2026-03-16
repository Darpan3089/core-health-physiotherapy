import { Activity, Bone, Stethoscope, UserPlus, HeartPulse, Workflow } from "lucide-react";

export const SERVICES = [
  {
    title: "Non-Surgical Spinal Decompression",
    description: "Advanced treatment for slipped discs, sciatica, and chronic back pain without undergoing surgery.",
    href: "/services/back-pain",
    icon: Activity,
    featured: true
  },
  {
    title: "Sports Injury Rehabilitation",
    description: "Get back to your peak performance with sport-specific physical therapy and strength training routines.",
    href: "/services/sports-injury",
    icon: UserPlus
  },
  {
    title: "Post-Surgery Rehab",
    description: "Comprehensive post-operative care to restore mobility, reduce pain, and regain functional independence.",
    href: "/services/post-surgery",
    icon: HeartPulse
  },
  {
    title: "Manual Therapy",
    description: "Expert joint and soft-tissue mobilization techniques to reduce stiffness and improve your range of motion.",
    href: "/services/manual-therapy",
    icon: Workflow
  },
  {
    title: "Neurological Physiotherapy",
    description: "Specialized care for stroke, Parkinson's, and spinal cord injuries to enhance motor control and balance.",
    href: "/services/neurological",
    icon: Stethoscope
  },
  {
    title: "Bone & Joint Care",
    description: "Effective treatments for arthritis, osteoporosis, and general joint pain to improve daily living.",
    href: "/services/orthopedic",
    icon: Bone
  }
];

export const WHY_CHOOSE_US = [
  "Highly Qualified Experts",
  "Advanced Medical Equipment",
  "Personalized Care Plans",
  "No-Wait Appointments",
  "Over 5000+ Success Stories",
  "Clean, Modern Facility"
];

export const DOCTORS = [
  {
    name: "Dr. Hemangi Patel",
    specialization: "Chief Physiotherapist & Spine Specialist",
    experience: "15+ Years",
    description: "Specializes in non-surgical spinal decompression, complex back pain cases, and neurological rehab.",
    certifications: ["M.P.T (Orthopedics)", "Certified Manual Therapist", "Spine Care Expert"],
    reviews: 142
  },
  {
    name: "Dr. Komal Shukla",
    specialization: "Sports Rehab Specialist",
    experience: "10+ Years",
    description: "Expert in post-surgical knee and shoulder rehabilitation, treating professional athletes and sport enthusiasts.",
    certifications: ["M.P.T (Sports)", "Kinesiotaping Certified", "Dry Needling Expert"],
    reviews: 98
  }
];

export const FAQS = [
  {
    value: "item-1",
    question: "What should I expect during my first visit?",
    answer: "Your first visit includes a comprehensive assessment by our expert physiotherapists. We will review your medical history, perform physical tests to identify the root cause of your pain, and create a customized treatment plan tailored to your needs."
  },
  {
    value: "item-2",
    question: "Is physiotherapy painful?",
    answer: "While you may experience some mild discomfort or soreness during certain stretches and exercises, physiotherapy should not be intensely painful. Our therapists constantly communicate with you to ensure treatments are within your comfort level."
  },
  {
    value: "item-3",
    question: "Do I need a doctor's referral?",
    answer: "No, you do not need a direct referral from a doctor to book an assessment with us. You can contact us directly to begin your recovery journey. However, if using health insurance, your provider might require one."
  },
  {
    value: "item-4",
    question: "How long is each session?",
    answer: "A typical session lasts between 45 to 60 minutes, depending on the complexity of your condition and the specific modalities or exercises required for your treatment that day."
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Ritesh Patel",
    treatment: "Chronic Knee Pain",
    content: "I had been struggling with persistent knee pain for nearly 3 years until I visited Core Health. Dr. Hemangi and the team provided a structured core physiotherapy plan that finally gave me relief within just 15 days.",
    rating: 5
  },
  {
    id: 2,
    name: "Sanjay Desai",
    treatment: "Severe Back Pain",
    content: "The core strengthening exercises recommended by Dr. Komal have completely changed my back health. Very professional nature, clean environment, and outstanding non-surgical treatments.",
    rating: 5
  },
  {
    id: 3,
    name: "Amina Shaikh",
    treatment: "Mobility Issues",
    content: "Core Health Physiotherapy & Rehab Center is exceptionally well-maintained. The doctors listen carefully and provide personalized care. I saw massive improvements in my mobility over two months of consistent sessions.",
    rating: 5
  }
];
