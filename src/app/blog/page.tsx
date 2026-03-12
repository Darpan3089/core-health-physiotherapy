import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, ArrowRight, User } from "lucide-react";

export const metadata = {
  title: "Health & Recovery Blog | CorePhysio",
  description: "Read our latest articles on pain management, physiotherapy exercises, posture correction, and recovery tips.",
};

const blogPosts = [
  {
    id: 1,
    title: "5 Simple Exercises to Fix Your Posture and Relieve Neck Pain",
    category: "Posture Correction",
    date: "March 10, 2026",
    author: "Dr. Hemangi Patel",
    excerpt: "In our modern digital age, 'tech neck' is incredibly common. Learn how just 10 minutes a day can reverse hours of slouching.",
    readTime: "5 min read"
  },
  {
    id: 2,
    title: "Understanding Sciatica: Causes, Symptoms, and Non-Surgical Solutions",
    category: "Back Pain",
    date: "February 28, 2026",
    author: "Dr. Hemangi Patel",
    excerpt: "Experiencing shooting pain down your leg? You might have sciatica. Discover how spinal decompression therapy can help you avoid surgery.",
    readTime: "8 min read"
  },
  {
    id: 3,
    title: "The Ultimate Guide to Recovering from an ACL Tear",
    category: "Sports Rehab",
    date: "February 15, 2026",
    author: "Dr. Komal Shukla",
    excerpt: "An ACL tear doesn't mean the end of your athletic career. Here is our comprehensive timeline and protocol for a strong return.",
    readTime: "10 min read"
  },
  {
    id: 6,
    title: "The Role of Nutrition in Soft Tissue Repair",
    category: "Recovery",
    date: "December 05, 2025",
    author: "Dr. Komal Shukla",
    excerpt: "Therapy alone isn't enough. What you eat significantly impacts how fast your muscles and ligaments heal after an injury.",
    readTime: "5 min read"
  }
];

export default function BlogPage() {
  return (
    <div className="pb-24">
      <section className="bg-secondary/20 pt-24 pb-16 border-b mb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Patient Education Hub</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Stay informed with expert insights on pain management, injury prevention, and healthy living from our clinical team.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Card key={post.id} className="overflow-hidden group flex flex-col hover:border-primary/50 transition-colors h-full bg-card/60">
              <div className="aspect-video w-full bg-secondary/30 relative overflow-hidden">
                {/* Image Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:scale-105 transition-transform duration-500">
                  <svg className="w-16 h-16 text-primary" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14h-2V9h-2V7h4v10z" /></svg>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                    {post.category}
                  </span>
                </div>
              </div>

              <CardContent className="p-6 flex flex-col flex-1 divide-y divide-border/60">
                <div className="pb-4 flex-1">
                  <div className="flex items-center text-xs text-muted-foreground gap-4 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </span>
                    <span className="font-medium text-foreground">{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 leading-snug group-hover:text-primary transition-colors">
                    <Link href={`#`} className="focus:outline-none">
                      {/* Link to actual blog post in a real app */}
                      {post.title}
                    </Link>
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold text-xs uppercase">
                      {post.author.split(' ')[1]?.[0] || 'D'}
                    </div>
                    <span className="text-sm font-medium text-foreground">{post.author}</span>
                  </div>
                  <Link href={`#`} className="text-primary hover:bg-primary/10 p-2 rounded-full transition-colors">
                    <ArrowRight className="w-5 h-5 -rotate-45" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
