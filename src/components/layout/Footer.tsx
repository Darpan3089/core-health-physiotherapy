import Link from "next/link";
import { Activity, Mail, MapPin, Phone, Clock, Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary/30 mt-auto border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Brand & About */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-primary/10 p-2 rounded-xl">
                <Activity className="h-6 w-6 text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl tracking-tight text-foreground leading-tight">
                  Core <span className="text-primary">Health</span>
                </span>
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Physiotherapy & Rehab Center - VAPI
                </span>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs pt-2">
              Advanced physiotherapy and spine care center dedicated to helping you recover faster and live a pain-free life.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="p-2 bg-background rounded-full hover:bg-primary hover:text-white transition-all text-muted-foreground shadow-sm">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-background rounded-full hover:bg-primary hover:text-white transition-all text-muted-foreground shadow-sm">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-background rounded-full hover:bg-primary hover:text-white transition-all text-muted-foreground shadow-sm">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Quick Links</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Our Services</Link></li>
              <li><Link href="/doctors" className="hover:text-primary transition-colors">Our Doctors</Link></li>
              <li><Link href="/blog" className="hover:text-primary transition-colors">Health Blog</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Specialties</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/services/back-pain" className="hover:text-primary transition-colors">Back Pain Treatment</Link></li>
              <li><Link href="/services/neck-pain" className="hover:text-primary transition-colors">Neck Pain Relief</Link></li>
              <li><Link href="/services/sports-injury" className="hover:text-primary transition-colors">Sports Rehabilitation</Link></li>
              <li><Link href="/services/post-surgery" className="hover:text-primary transition-colors">Post-Surgery Care</Link></li>
              <li><Link href="/services/neurological" className="hover:text-primary transition-colors">Neuro Physiotherapy</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Contact Us</h3>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span>Shop No.128, Shoppers Gate, Daman Rd,<br />Chala, Vapi, Gujarat 396191</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>+91 63548 65059 / +91 89803 83902</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>care@corehealth.in</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span>Mon - Sat: 9:00 AM - 1:00 PM, 4:00 PM - 8:00 PM<br />Sun: Closed</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Core Health Physiotherapy & Rehab Center - VAPI. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-primary">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
