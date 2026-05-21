"use client";

import Link from 'next/link';
import { ShoppingBag, Search, Menu, X, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { useUser } from '@/firebase';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user } = useUser();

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
    { name: 'The Lookbook', href: '/lookbook' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-700 py-8 px-8 md:px-16",
      isScrolled ? "bg-white/95 backdrop-blur-md py-4 shadow-sm" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand */}
        <Link href="/" className="flex flex-col items-center group">
          <span className="font-headline text-2xl md:text-3xl tracking-[0.5em] text-foreground group-hover:gold-text transition-all">CHARY</span>
          <span className="text-[7px] tracking-[0.8em] text-primary uppercase mt-[-4px] font-bold">Jewellers</span>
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
            {user && (
              <Link href="/admin" className="text-primary hover:text-primary/80 transition-colors relative group">
                ADMIN VAULT
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all group-hover:w-full" />
              </Link>
            )}
          </div>
          <div className="flex items-center gap-8 pl-12 border-l border-border">
            <Search size={14} className="text-muted-foreground cursor-pointer hover:text-primary transition-colors" />
            <div className="relative">
              <ShoppingBag size={14} className="text-muted-foreground cursor-pointer hover:text-primary transition-colors" />
              <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-primary rounded-full" />
            </div>
            {user && <User size={14} className="text-primary" />}
          </div>
        </div>

        {/* Mobile Nav Right */}
        <div className="md:hidden flex items-center gap-6">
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
        <div className="md:hidden fixed inset-0 top-0 bg-white z-[100] p-12 flex flex-col gap-10 uppercase tracking-[0.4em] text-[10px] font-bold">
          <div className="flex justify-end">
            <button onClick={() => setIsMenuOpen(false)}><X size={24} /></button>
          </div>
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsMenuOpen(false)}
              className="border-b border-border pb-6"
            >
              {link.name}
            </Link>
          ))}
          {user && (
            <Link href="/admin" onClick={() => setIsMenuOpen(false)} className="text-primary">Admin Vault</Link>
          )}
          <div className="pt-8 space-y-4">
            <p className="text-[8px] text-muted-foreground">Est. 1995 • Heritage Artistry</p>
          </div>
        </div>
      )}
    </nav>
  );
}