"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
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
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center rounded-full border border-primary/20 px-4 py-1.5 text-sm font-semibold text-primary bg-primary/5 mb-8 shadow-sm backdrop-blur-sm"
            >
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse shadow-[0_0_8px_rgba(30,58,138,0.6)]"></span>
              Advanced Spine & Sports Rehab Center
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground sm:max-w-xl mb-6 leading-[1.1]"
            >
              Recover Faster.<br />
              <span className="text-primary relative whitespace-nowrap inline-block mt-2">
                Live Pain-Free.
                <motion.svg 
                  initial={{ strokeDashoffset: 100 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
                  className="absolute w-full h-4 -bottom-2 left-0 text-accent-foreground/30 -z-10" 
                  viewBox="0 0 100 10" preserveAspectRatio="none"
                  strokeDasharray="100"
                >
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" strokeLinecap="round" fill="none" />
                </motion.svg>
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed md:max-w-lg font-medium"
            >
              Experience the most advanced non-surgical treatments in Vapi. Our expert physiotherapists utilize state-of-the-art technology to help you regain mobility and strength.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "rounded-full shadow-xl shadow-primary/20 gap-2 text-base px-8 h-14 hover:-translate-y-1 transition-all duration-300 font-bold")}>
                <Calendar className="w-5 h-5" />
                Book Assessment
              </Link>
              <Link href="https://wa.me/916354865059" target="_blank" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full gap-2 text-base px-8 h-14 group border-2 border-primary/20 hover:border-primary hover:bg-primary/5 hover:-translate-y-1 transition-all duration-300 font-bold")}>
                <Phone className="w-5 h-5 text-green-600" />
                WhatsApp Us
              </Link>
            </motion.div>
            
            {/* Trust Badges */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-6 pt-8 border-t border-border/60"
            >
              <div className="flex flex-col">
                <span className="text-3xl font-extrabold text-foreground tracking-tight">5000+</span>
                <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Happy Patients</span>
              </div>
              <div className="w-px h-12 bg-border hidden sm:block"></div>
              <div className="flex flex-col">
                <span className="text-3xl font-extrabold text-foreground tracking-tight">15+</span>
                <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Years Exp.</span>
              </div>
              <div className="w-px h-12 bg-border hidden sm:block"></div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1 mb-1">
                  {[1,2,3,4,5].map(i => (
                    <svg key={i} className="w-5 h-5 text-amber-400 drop-shadow-sm" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  ))}
                </div>
                <span className="text-sm font-bold text-foreground hover:text-primary transition-colors cursor-pointer underline underline-offset-4 decoration-border">22 Google Reviews (4.9 Stars)</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Image/Visual Content Placeholder */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative lg:h-[600px] flex items-center justify-center rounded-3xl bg-secondary/20 border shadow-2xl overflow-hidden"
          >
            {/* The generated Therapy Session Image */}
            <motion.div 
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="absolute inset-0 w-full h-full"
            >
              <Image 
                src="/images/physio_session_1773682959133.png" 
                alt="Professional Physiotherapy Session" 
                fill
                priority
                className="object-cover transition-transform duration-10000 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 via-primary/5 to-transparent mix-blend-multiply"></div>
            </motion.div>
            
            {/* Floating Card UI */}
            <motion.div 
               initial={{ opacity: 0, x: -50 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 0.8, delay: 1 }}
               whileHover={{ scale: 1.05 }}
               className="absolute bottom-12 left-6 md:left-12 bg-background/95 backdrop-blur-md p-5 rounded-2xl shadow-2xl border border-border/50 flex items-center gap-5 cursor-default"
            >
              <div className="bg-emerald-100 p-3.5 rounded-full shadow-inner">
                <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
              </div>
              <div className="pr-4">
                <p className="font-extrabold text-base text-foreground">Spinal Decompression</p>
                <p className="text-sm font-semibold text-emerald-600 mt-0.5">Available Today</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
