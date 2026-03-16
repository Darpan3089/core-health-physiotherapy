"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
  featured?: boolean;
  index?: number;
}

export function ServiceCard({ title, description, href, icon, featured, index = 0 }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="h-full"
    >
      <Card 
      className={cn(
        "group h-full overflow-hidden transition-all duration-500 hover:shadow-[0_20px_40px_rgba(30,58,138,0.1)] hover:-translate-y-2 bg-card/60 backdrop-blur-md border-border/60 hover:border-primary/30",
        featured && "ring-2 ring-primary bg-primary/[0.02]"
      )}
    >
      <CardHeader>
        <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 shadow-sm">
          {icon}
        </div>
        <CardTitle className="text-2xl font-extrabold tracking-tight group-hover:text-primary transition-colors">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col justify-between flex-1 gap-6">
        <CardDescription className="text-base leading-relaxed line-clamp-3">
          {description}
        </CardDescription>
        <div className="pt-2 mt-auto border-t border-border/40">
          <Link 
            href={href}
            className="inline-flex items-center text-sm font-semibold text-primary group-hover:text-primary/80 transition-colors"
          >
            Learn more
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </CardContent>
    </Card>
    </motion.div>
  );
}
