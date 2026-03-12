"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Calendar, Phone, Activity } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background pt-16 md:pt-24 lg:pt-32 pb-16 md:pb-24 lg:pb-32">
      {/* Background decorations */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
        <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-primary to-accent opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium text-primary bg-primary/5 mb-6 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
              Advanced Spine & Sports Injury Recovery
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground sm:max-w-xl mb-6">
              Recover Faster.<br />
              <span className="text-primary relative whitespace-nowrap">
                Live Pain-Free.
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-accent/60 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed md:max-w-lg">
              Experience the most advanced non-surgical treatments in Vapi. Our expert physiotherapists utilize state-of-the-art technology to help you regain your mobility and strength.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "rounded-full shadow-lg gap-2 text-base px-8 h-12")}>
                <Calendar className="w-5 h-5" />
                Book Assessment
              </Link>
              <Link href="/services" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full gap-2 text-base px-8 h-12 group border-primary/20 hover:bg-primary/5")}>
                Explore Services
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            
            {/* Trust Badges */}
            <div className="mt-10 flex items-center gap-6 pt-6 border-t border-border/60">
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-foreground">5000+</span>
                <span className="text-sm font-medium text-muted-foreground">Happy Patients</span>
              </div>
              <div className="w-px h-12 bg-border"></div>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-foreground">15+</span>
                <span className="text-sm font-medium text-muted-foreground">Years Experience</span>
              </div>
              <div className="w-px h-12 bg-border hidden sm:block"></div>
              <div className="flex flex-col hidden sm:flex">
                <div className="flex items-center gap-1 mb-1">
                  {[1,2,3,4,5].map(i => (
                    <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  ))}
                </div>
                <span className="text-sm font-medium text-muted-foreground">Google Google Reviews</span>
              </div>
            </div>
          </motion.div>

          {/* Image/Visual Content Placeholder */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative lg:h-[600px] flex items-center justify-center rounded-3xl bg-secondary/20 border shadow-2xl overflow-hidden"
          >
            {/* The generated Therapy Session Image */}
            <div className="absolute inset-0 w-full h-full">
              <img 
                src="/images/therapy_session_1773337349314.png" 
                alt="Professional Physiotherapy Session" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-transparent mix-blend-overlay"></div>
            </div>
            
            {/* Floating Card UI */}
            <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute bottom-12 left-[-20px] md:left-12 bg-background p-4 rounded-2xl shadow-xl border flex items-center gap-4"
            >
              <div className="bg-emerald-100 p-3 rounded-full">
                <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              </div>
              <div>
                <p className="font-bold text-sm">Spinal Decompression</p>
                <p className="text-xs text-muted-foreground">Available Now</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
