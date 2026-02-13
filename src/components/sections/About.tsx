
import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold font-headline">Dedicated to Excellence Since 2015</h2>
            <div className="w-20 h-1 bg-primary rounded-full" />
          </div>
          
          <p className="text-lg text-muted-foreground leading-relaxed">
            Events Planners KE is Nairobi's premier event management firm, dedicated to transforming your vision into breathtaking reality. With over a decade of experience in the Kenyan events landscape, we have built a reputation for reliability, creativity, and impeccable execution.
          </p>
          
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our mission is simple: to alleviate the stress of planning so you can focus on making memories. Whether it's a high-stakes corporate conference or a once-in-a-lifetime wedding, we bring the same level of passion and professionalism to every project.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-4">
            <div className="space-y-1">
              <p className="text-3xl font-bold text-primary">500+</p>
              <p className="text-sm text-muted-foreground">Events Managed</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-bold text-primary">100%</p>
              <p className="text-sm text-muted-foreground">Client Satisfaction</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-bold text-primary">12+</p>
              <p className="text-sm text-muted-foreground">Years Experience</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-square rounded-2xl overflow-hidden border-8 border-white/5 relative z-10">
            <img 
              src="https://picsum.photos/seed/nairobi-city/800/800" 
              alt="Events Planners KE Team"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-full h-full bg-primary/10 rounded-2xl -z-0" />
          <div className="absolute -top-10 -left-10 w-32 h-32 bg-accent/20 rounded-full blur-3xl" />
        </div>
      </div>
    </section>
  );
}
