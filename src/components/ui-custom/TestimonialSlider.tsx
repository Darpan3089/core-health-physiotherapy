"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

import { TESTIMONIALS } from "@/lib/constants";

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
        {TESTIMONIALS.map((testimonial) => (
          <motion.div key={testimonial.id} variants={itemVariants}>
            <Card className="h-full bg-card/60 backdrop-blur-xl border-border/60 relative px-4 pt-6 pb-2 hover:shadow-[0_20px_40px_rgba(30,58,138,0.1)] hover:-translate-y-2 transition-all duration-500 group">
              <Quote className="absolute top-8 right-8 w-14 h-14 text-primary/10 transition-transform duration-500 group-hover:scale-110 group-hover:text-primary/20 group-hover:-rotate-6 -z-10" />
              <CardContent className="pt-6 relative z-10 flex flex-col h-full">
                <div className="flex gap-1.5 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400 drop-shadow-sm" />
                  ))}
                </div>
                <p className="text-foreground text-base italic leading-relaxed mb-10 flex-1 font-medium">
                  "{testimonial.content}"
                </p>
                <div className="mt-auto border-t border-border/60 pt-6 flex items-center justify-between">
                  <div>
                    <h4 className="font-extrabold text-foreground text-lg tracking-tight">{testimonial.name}</h4>
                    <span className="text-sm text-emerald-600 font-bold mt-1 block">{testimonial.treatment}</span>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm uppercase shadow-sm border border-primary/20">
                    {testimonial.name.slice(0, 2)}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-16 text-center">
        <a
          href="https://maps.app.goo.gl/DqxkLASnr2vVrBFs9"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white shadow-md hover:shadow-lg border border-border/50 text-sm font-bold text-foreground hover:text-primary transition-all duration-300 hover:-translate-y-1"
        >
          <svg className="w-5 h-5 drop-shadow-sm" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
          </svg>
          Read all 22 Google Reviews (4.9 Stars)
        </a>
      </div>
    </div>
  );
}
