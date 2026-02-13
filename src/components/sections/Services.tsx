
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Heart, Users, MapPin, Utensils, Palette } from 'lucide-react';

const services = [
  {
    title: "Corporate Events",
    description: "Conferences, product launches, and gala dinners executed with corporate precision.",
    icon: <Building2 className="w-10 h-10 text-primary" />,
    image: "https://picsum.photos/seed/corporate/600/400"
  },
  {
    title: "Weddings",
    description: "From intimate gatherings to grand celebrations, we craft weddings that tell your unique love story.",
    icon: <Heart className="w-10 h-10 text-primary" />,
    image: "https://picsum.photos/seed/wedding/600/400"
  },
  {
    title: "Social Events",
    description: "Birthdays, anniversaries, and private parties designed for maximum joy and connection.",
    icon: <Users className="w-10 h-10 text-primary" />,
    image: "https://picsum.photos/seed/social/600/400"
  },
  {
    title: "Venue Management",
    description: "Access to Kenya's most exclusive venues and comprehensive on-site coordination.",
    icon: <MapPin className="w-10 h-10 text-primary" />,
    image: "https://picsum.photos/seed/venue/600/400"
  },
  {
    title: "Catering & Food",
    description: "Exquisite culinary experiences tailored to your event's theme and guest preferences.",
    icon: <Utensils className="w-10 h-10 text-primary" />,
    image: "https://picsum.photos/seed/catering/600/400"
  },
  {
    title: "Entertainment & Decor",
    description: "Breathtaking aesthetics and world-class entertainment to elevate your event atmosphere.",
    icon: <Palette className="w-10 h-10 text-primary" />,
    image: "https://picsum.photos/seed/decor/600/400"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-[#1f1f1f]">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold font-headline">What We Do</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive planning services tailored to exceed expectations across every event category.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group overflow-hidden bg-card border-white/5 hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  {service.icon}
                </div>
              </div>
              <CardHeader className="space-y-2">
                <CardTitle className="text-2xl group-hover:text-primary transition-colors">{service.title}</CardTitle>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </CardHeader>
              <CardContent>
                <button className="text-primary text-sm font-semibold flex items-center gap-1 group/btn">
                  Learn More <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function ArrowRight({ size, className }: { size?: number, className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size || 24} 
      height={size || 24} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
    </svg>
  );
}
