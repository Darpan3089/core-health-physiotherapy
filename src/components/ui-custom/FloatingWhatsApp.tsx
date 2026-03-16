"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import Link from "next/link";

export function FloatingWhatsApp() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 1, type: "spring", stiffness: 200, damping: 20 }}
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
    >
      <motion.div 
        initial={{ opacity: 0, width: 0 }}
        animate={{ opacity: 1, width: "auto" }}
        transition={{ delay: 2.5, duration: 0.5 }}
        className="bg-background/95 backdrop-blur-md px-4 py-2 rounded-2xl shadow-xl border border-border/50 hidden sm:block overflow-hidden origin-right"
      >
        <p className="text-sm font-bold text-foreground whitespace-nowrap">Need help? Chat with us 👋</p>
      </motion.div>
      
      <Link 
        href="https://wa.me/916354865059" 
        target="_blank" 
        rel="noopener noreferrer"
        className="group relative flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition-transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-[#25D366]/30"
        aria-label="Chat on WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 duration-1000"></span>
        <MessageCircle className="h-8 w-8 relative z-10 transition-transform group-hover:rotate-12" />
        
        {/* Unread Badge Indicator */}
        <span className="absolute top-0 right-0 h-4 w-4 rounded-full bg-red-500 border-2 border-background flex items-center justify-center text-[10px] font-bold z-20">1</span>
      </Link>
    </motion.div>
  );
}
