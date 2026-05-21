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
    { name: 'Collections', href: '/catalog' },
    { name: 'Bespoke', href: '/bespoke' },
    { name: 'Lookbook', href: '/lookbook' },
    { name: 'About', href: '#footer' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-6 px-6 md:px-12",
      isScrolled ? "bg-white/90 backdrop-blur-md py-4 border-b border-gray-100 shadow-sm" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Mobile Menu Trigger */}
        <button 
          className="md:hidden text-primary"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-10 uppercase tracking-[0.2em] text-[10px] font-bold">
          {navLinks.slice(0, 2).map((link) => (
            <Link key={link.name} href={link.href} className="hover:text-primary transition-colors">
              {link.name}
            </Link>
          ))}
        </div>

        {/* Brand */}
        <Link href="/" className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
          <span className="font-headline text-2xl md:text-3xl tracking-[0.3em] text-foreground">CHARY</span>
          <span className="text-[8px] md:text-[9px] tracking-[0.5em] text-muted-foreground uppercase mt-[-2px] font-medium">Jewellers</span>
        </Link>

        {/* Desktop Nav Right */}
        <div className="hidden md:flex items-center gap-10 uppercase tracking-[0.2em] text-[10px] font-bold">
          {navLinks.slice(2).map((link) => (
            <Link key={link.name} href={link.href} className="hover:text-primary transition-colors">
              {link.name}
            </Link>
          ))}
          <div className="flex items-center gap-5 ml-4">
            <Search size={16} className="text-foreground/70 cursor-pointer hover:text-primary transition-colors" />
            <ShoppingBag size={16} className="text-foreground/70 cursor-pointer hover:text-primary transition-colors" />
          </div>
        </div>

        {/* Mobile Nav Right */}
        <div className="md:hidden flex items-center gap-4">
          <ShoppingBag size={20} className="text-foreground" />
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[72px] bg-white z-40 p-8 flex flex-col gap-8 uppercase tracking-widest text-sm font-bold animate-in fade-in slide-in-from-top-4">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsMenuOpen(false)}
              className="border-b border-gray-100 pb-4 hover:text-primary transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
