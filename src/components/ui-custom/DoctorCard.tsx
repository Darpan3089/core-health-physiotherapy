"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Star } from "lucide-react";

interface DoctorCardProps {
  name: string;
  specialization: string;
  experience: string;
  description: string;
  certifications: string[];
  reviews: number;
  index?: number;
}

export function DoctorCard({ name, specialization, experience, description, certifications, reviews, index = 0 }: DoctorCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="h-full"
    >
      <Card className="overflow-hidden border-border/50 shadow-sm hover:shadow-[0_20px_40px_rgba(30,58,138,0.1)] hover:-translate-y-2 transition-all duration-500 bg-card/60 backdrop-blur-sm h-full group">
      {/* Profile Header Image Placeholder */}
      <div className="aspect-[4/3] w-full bg-gradient-to-tr from-secondary/80 to-primary/20 relative flex items-end p-6 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center mix-blend-overlay opacity-30 group-hover:scale-110 transition-transform duration-700">
          <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
        </div>
        <div className="relative z-10 w-full flex justify-between items-end">
          <Badge className="bg-background text-foreground hover:bg-background z-10 font-bold shadow-md px-3 py-1">
            {experience} Exp
          </Badge>
          <div className="flex bg-white/90 backdrop-blur rounded-full px-2 py-1 items-center shadow-md">
            <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
            <span className="text-xs font-bold ml-1">4.9</span>
            <span className="text-xs text-muted-foreground ml-1">({reviews})</span>
          </div>
        </div>
      </div>
      
      <CardContent className="p-7">
        <div className="mb-5">
          <h3 className="text-2xl font-extrabold tracking-tight group-hover:text-primary transition-colors">{name}</h3>
          <p className="text-sm font-bold text-primary mt-1.5">{specialization}</p>
        </div>
        
        <p className="text-sm text-muted-foreground mb-6 line-clamp-2">
          {description}
        </p>
        
        <div className="space-y-2">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Certifications</h4>
          {certifications.map((cert, i) => (
             <div key={i} className="flex items-start gap-2">
               <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
               <span className="text-sm border-b border-transparent">{cert}</span>
             </div>
          ))}
        </div>
      </CardContent>
    </Card>
    </motion.div>
  );
}
