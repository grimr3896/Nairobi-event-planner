
"use client";

import React from 'react';
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { ArrowLeft, ExternalLink } from 'lucide-react';

const portfolioItems = [
  {
    id: 1,
    title: "Global Tech Summit 2023",
    category: "corporate",
    location: "Nairobi CBD",
    description: "A three-day international conference for over 1,000 delegates featuring interactive workshops and gala dinner.",
    image: "https://picsum.photos/seed/portfolio-1/800/600",
  },
  {
    id: 2,
    title: "The Kamau Wedding",
    category: "wedding",
    location: "Karen, Nairobi",
    description: "An elegant garden wedding with a fusion of traditional Kenyan culture and modern luxury aesthetics.",
    image: "https://picsum.photos/seed/portfolio-2/800/600",
  },
  {
    id: 3,
    title: "Safari Luxe Birthday",
    category: "social",
    location: "Naivasha Lakefront",
    description: "A 40th birthday celebration set against the backdrop of Lake Naivasha with boutique catering and live entertainment.",
    image: "https://picsum.photos/seed/portfolio-3/800/600",
  },
  {
    id: 4,
    title: "Banking Excellence Awards",
    category: "corporate",
    location: "Westlands, Nairobi",
    description: "Prestigious annual awards ceremony for the financial sector featuring high-end decor and seamless production.",
    image: "https://picsum.photos/seed/portfolio-4/800/600",
  },
  {
    id: 5,
    title: "Amina & David's Nuptials",
    category: "wedding",
    location: "Runda Estates",
    description: "Intimate residential wedding with a focus on artisanal dining and personalized guest experiences.",
    image: "https://picsum.photos/seed/portfolio-5/800/600",
  },
  {
    id: 6,
    title: "Luxury Brand Launch",
    category: "corporate",
    location: "Village Market",
    description: "Experiential marketing event for a luxury automotive brand featuring VIP hospitality and immersive tech.",
    image: "https://picsum.photos/seed/portfolio-6/800/600",
  },
];

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Portfolio Hero */}
      <section className="pt-32 pb-16 px-6 bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto space-y-8">
          <Button variant="ghost" asChild className="mb-4 text-muted-foreground hover:text-white">
            <Link href="/"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Home</Link>
          </Button>
          
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold font-headline text-white">Our <span className="text-primary">Portfolio</span></h1>
            <div className="w-20 h-1 bg-primary rounded-full" />
            <p className="text-xl text-muted-foreground max-w-2xl">
              A gallery of our most celebrated events. From high-profile corporate summits to intimate life milestones.
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio Gallery */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <Tabs defaultValue="all" className="space-y-12">
            <div className="flex justify-center">
              <TabsList className="bg-card border border-white/5 p-1 h-12 rounded-full">
                <TabsTrigger value="all" className="rounded-full px-8 data-[state=active]:bg-primary">All Events</TabsTrigger>
                <TabsTrigger value="corporate" className="rounded-full px-8 data-[state=active]:bg-primary">Corporate</TabsTrigger>
                <TabsTrigger value="wedding" className="rounded-full px-8 data-[state=active]:bg-primary">Weddings</TabsTrigger>
                <TabsTrigger value="social" className="rounded-full px-8 data-[state=active]:bg-primary">Social</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="all" className="mt-0">
              <PortfolioGrid items={portfolioItems} />
            </TabsContent>
            <TabsContent value="corporate" className="mt-0">
              <PortfolioGrid items={portfolioItems.filter(i => i.category === 'corporate')} />
            </TabsContent>
            <TabsContent value="wedding" className="mt-0">
              <PortfolioGrid items={portfolioItems.filter(i => i.category === 'wedding')} />
            </TabsContent>
            <TabsContent value="social" className="mt-0">
              <PortfolioGrid items={portfolioItems.filter(i => i.category === 'social')} />
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function PortfolioGrid({ items }: { items: typeof portfolioItems }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {items.map((item) => (
        <Card key={item.id} className="group overflow-hidden bg-card border-white/5 hover:border-primary/50 transition-all duration-300">
          <div className="aspect-[4/3] overflow-hidden relative">
            <img 
              src={item.image} 
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute top-4 left-4">
              <Badge className="bg-primary text-white border-none capitalize">{item.category}</Badge>
            </div>
          </div>
          <CardContent className="p-6 space-y-4">
            <div className="space-y-1">
              <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{item.title}</h3>
              <p className="text-sm text-primary/80 font-medium">{item.location}</p>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {item.description}
            </p>
            <Button variant="outline" size="sm" className="w-full border-white/10 hover:border-primary hover:bg-primary/5 group/btn">
              View Case Study <ExternalLink className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
