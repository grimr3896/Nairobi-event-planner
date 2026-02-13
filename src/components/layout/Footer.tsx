
import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="py-12 px-6 bg-[#141414] border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left">
          <Link href="/" className="text-xl font-bold tracking-tighter">
            <span className="text-primary">EVENTS PLANNERS</span>
            <span className="text-white opacity-80"> KE</span>
          </Link>
          <p className="text-sm text-muted-foreground mt-2">
            © {new Date().getFullYear()} Events Planners KE. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-8">
          <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Instagram</Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Facebook</Link>
        </div>
      </div>
    </footer>
  );
}
