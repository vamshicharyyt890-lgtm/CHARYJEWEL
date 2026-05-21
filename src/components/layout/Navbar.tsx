"use client";

import Link from 'next/link';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Collection', href: '/catalog' },
    { name: 'Bespoke', href: '/bespoke' },
    { name: 'Heritage', href: '/lookbook' },
    { name: 'About', href: '#footer' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-700 py-8 px-8 md:px-16",
      isScrolled ? "bg-white/95 backdrop-blur-md py-4 shadow-[0_4px_30px_rgba(0,0,0,0.03)]" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand - Left on Mobile, Center on Desktop */}
        <Link href="/" className="flex flex-col items-start md:items-center group">
          <span className="font-headline text-3xl md:text-4xl tracking-[0.4em] text-foreground group-hover:gold-text transition-all">CHARY</span>
          <span className="text-[7px] md:text-[8px] tracking-[0.6em] text-primary uppercase mt-[-4px] font-bold">Jewellers</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-16">
          <div className="flex gap-12 uppercase tracking-[0.3em] text-[9px] font-bold">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} className="hover:text-primary transition-colors relative group">
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all group-hover:w-full" />
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-8 pl-12 border-l border-primary/10">
            <Search size={14} className="text-foreground/60 cursor-pointer hover:text-primary transition-colors" />
            <ShoppingBag size={14} className="text-foreground/60 cursor-pointer hover:text-primary transition-colors" />
          </div>
        </div>

        {/* Mobile Nav Right */}
        <div className="md:hidden flex items-center gap-6">
          <ShoppingBag size={18} className="text-foreground" />
          <button 
            className="text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[88px] bg-white z-40 p-12 flex flex-col gap-10 uppercase tracking-[0.4em] text-[10px] font-bold animate-in fade-in slide-in-from-top-4">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsMenuOpen(false)}
              className="border-b border-primary/5 pb-6 hover:text-primary transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-8 space-y-4">
            <p className="text-[8px] text-muted-foreground">Private Consultation</p>
            <p className="text-[8px] text-muted-foreground">+91 (REDACTED)</p>
          </div>
        </div>
      )}
    </nav>
  );
}