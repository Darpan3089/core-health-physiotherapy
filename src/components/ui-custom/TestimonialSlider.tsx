"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  treatment: string;
  content: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Ritesh Patel",
    treatment: "Chronic Knee Pain",
    content: "Dr. Hemangi Patel is incredible. I had been suffering from persistent knee pain for months, but after just a few physiotherapy sessions here, the relief was immense. Highly professional and supportive.",
    rating: 5
  },
  {
    id: 2,
    name: "Sanjay Desai",
    treatment: "Neck & Back Rehabilitation",
    content: "The treatment I received from Dr. Komal Shukla for my severe neck pain was exceptional. The clinic is clean, modern, and they really take the time to understand your issues. A true 5-star experience.",
    rating: 5
  },
  {
    id: 3,
    name: "Amina Shaikh",
    treatment: "Hijama / Cupping Therapy",
    content: "Core Health is the best physiotherapy center in Vapi. Their specialized cupping therapy combined with standard exercises provided me with quick and effective pain relief. The entire team is very caring.",
    rating: 5
  }
];

export function TestimonialSlider() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="py-12" ref={containerRef}>
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {testimonials.map((testimonial) => (
          <motion.div key={testimonial.id} variants={itemVariants}>
            <Card className="h-full bg-card/40 backdrop-blur-md border-border/50 relative px-2 pt-4 hover:shadow-xl transition-shadow duration-300">
              <Quote className="absolute top-6 right-6 w-12 h-12 text-secondary/30 -z-10" />
              <CardContent className="pt-6 relative z-10 flex flex-col h-full">
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-muted-foreground text-base italic leading-relaxed mb-8 flex-1">
                  "{testimonial.content}"
                </p>
                <div className="mt-auto border-t border-border/40 pt-4 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                    <span className="text-xs text-primary font-medium">{testimonial.treatment}</span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold text-xs uppercase shadow-sm">
                    {testimonial.name.slice(0, 2)}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-12 text-center">
        <a 
          href="https://maps.app.goo.gl/DqxkLASnr2vVrBFs9" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary transition-colors underline underline-offset-4"
        >
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="Google" className="w-4 h-4" />
          Read all our Google Reviews
        </a>
      </div>
    </div>
  );
}
