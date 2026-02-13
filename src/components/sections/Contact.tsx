
"use client";

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Phone, Mail, MapPin, Send, Loader2 } from 'lucide-react';
import { submitContactForm } from "@/app/actions/contact";

export default function Contact() {
  const { toast } = useToast();
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsPending(true);
    
    const formData = new FormData(event.currentTarget);
    const result = await submitContactForm(formData);
    
    setIsPending(false);

    if (result.success) {
      toast({
        title: "Message Sent",
        description: result.message,
      });
      (event.target as HTMLFormElement).reset();
    } else if (result.errors) {
      toast({
        variant: "destructive",
        title: "Submission Error",
        description: "Please check your form for errors and try again.",
      });
    }
  }

  return (
    <section id="contact" className="py-24 px-6 bg-[#1a1a1a]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl font-bold font-headline text-white">Let's Create Something <span className="text-primary">Incredible</span></h2>
              <div className="w-20 h-1 bg-primary rounded-full" />
              <p className="text-muted-foreground max-w-lg">
                Ready to start planning your next event? Get in touch with our team of experts in Nairobi today.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                  <Phone className="text-primary group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="text-lg font-semibold text-white">+254 700 000 000</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                  <Mail className="text-primary group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="text-lg font-semibold text-white">hello@eventsplanners.ke</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                  <MapPin className="text-primary group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="text-lg font-semibold text-white">Kilimani, Nairobi, Kenya</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card p-8 md:p-12 rounded-2xl border border-white/5 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/70">Full Name</label>
                <Input 
                  name="name"
                  placeholder="John Doe" 
                  className="bg-white/5 border-white/10 focus:border-primary/50 text-white h-12"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/70">Email Address</label>
                <Input 
                  name="email"
                  type="email"
                  placeholder="john@example.com" 
                  className="bg-white/5 border-white/10 focus:border-primary/50 text-white h-12"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/70">How can we help?</label>
                <Textarea 
                  name="message"
                  placeholder="Tell us about your event..." 
                  className="bg-white/5 border-white/10 focus:border-primary/50 text-white min-h-[150px]"
                  required
                />
              </div>
              <Button 
                type="submit" 
                className="w-full bg-primary hover:bg-primary/90 text-white h-14 text-lg font-bold group"
                disabled={isPending}
              >
                {isPending ? (
                  <Loader2 className="animate-spin mr-2" />
                ) : (
                  <>
                    Send Inquiry
                    <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
