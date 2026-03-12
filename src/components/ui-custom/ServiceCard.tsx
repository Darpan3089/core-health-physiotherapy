import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  featured?: boolean;
}

export function ServiceCard({ title, description, href, icon: Icon, featured }: ServiceCardProps) {
  return (
    <Card 
      className={cn(
        "group h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-card/50 backdrop-blur-sm border-border/50",
        featured && "ring-2 ring-primary ring-offset-2 ring-offset-background"
      )}
    >
      <CardHeader>
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/30 text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
          <Icon className="h-6 w-6" />
        </div>
        <CardTitle className="text-xl">{title}</CardTitle>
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
  );
}
