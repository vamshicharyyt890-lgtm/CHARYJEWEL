"use client";

import { useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ChevronLeft, ChevronRight, BookOpen, Share2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function LookbookPage() {
  const [currentPage, setCurrentPage] = useState(0);
  
  const pages = [
    { 
      title: "The Heritage Collection", 
      subtitle: "Chapter One",
      description: "Exploring the timeless allure of 24K gold and ancient filigree techniques reimagined for the modern era.",
      image: PlaceHolderImages.find(img => img.id === 'lookbook-1') 
    },
    { 
      title: "Bridal Brilliance", 
      subtitle: "Chapter Two",
      description: "A celebration of eternal love featuring our most intricate diamond settings and platinum bands.",
      image: PlaceHolderImages.find(img => img.id === 'lookbook-2') 
    },
    { 
      title: "Architectural Lines", 
      subtitle: "Chapter Three",
      description: "Clean geometries and bold silhouettes that challenge traditional jewelry conventions.",
      image: PlaceHolderImages.find(img => img.id === 'bracelet-1') 
    },
    { 
      title: "Azure Dreaming", 
      subtitle: "Chapter Four",
      description: "The deep mystery of the ocean captured in rare blue sapphires and celestial white gold.",
      image: PlaceHolderImages.find(img => img.id === 'earrings-1') 
    }
  ];

  const next = () => setCurrentPage((prev) => (prev + 1) % pages.length);
  const prev = () => setCurrentPage((prev) => (prev - 1 + pages.length) % pages.length);

  return (
    <div className="min-h-[80vh] flex flex-col justify-center items-center py-12 px-6">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 bg-card border border-white/5 shadow-2xl overflow-hidden min-h-[700px]">
        {/* Visual Side (Book Cover) */}
        <div className="relative h-[400px] lg:h-auto overflow-hidden group">
          {pages[currentPage].image?.imageUrl && (
            <Image 
              src={pages[currentPage].image.imageUrl} 
              alt="Lookbook Image" 
              fill 
              className="object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-110"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent lg:hidden" />
          
          <div className="absolute top-8 left-8 flex items-center gap-3 text-white/50 text-[10px] uppercase tracking-[0.3em]">
            <BookOpen size={14} /> Design Lookbook 2024
          </div>
        </div>

        {/* Content Side (Page) */}
        <div className="p-12 md:p-20 flex flex-col justify-between relative bg-card">
          <div className="absolute top-0 right-0 p-8">
            <Share2 size={18} className="text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
          </div>

          <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-700" key={currentPage}>
            <div className="space-y-4">
              <span className="text-primary text-xs uppercase tracking-[0.5em] font-bold block">{pages[currentPage].subtitle}</span>
              <h2 className="font-headline text-5xl md:text-7xl leading-tight">{pages[currentPage].title}</h2>
              <div className="w-20 h-1 luxury-gradient" />
            </div>
            
            <p className="text-muted-foreground text-lg font-light leading-relaxed max-w-md">
              {pages[currentPage].description}
            </p>

            <button className="text-xs uppercase tracking-widest font-bold text-primary group flex items-center gap-3 hover:translate-x-2 transition-transform">
              Explore Pieces <ChevronRight size={14} />
            </button>
          </div>

          <div className="flex items-center justify-between pt-12">
            <div className="flex items-center gap-4">
              <button 
                onClick={prev}
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-primary hover:text-primary transition-all active:scale-90"
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                onClick={next}
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-primary hover:text-primary transition-all active:scale-90"
              >
                <ChevronRight size={20} />
              </button>
            </div>
            
            <div className="flex gap-2">
              {pages.map((_, idx) => (
                <div 
                  key={idx} 
                  className={cn(
                    "w-2 h-2 rounded-full transition-all duration-500",
                    currentPage === idx ? "w-8 bg-primary" : "bg-white/10"
                  )} 
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <p className="mt-8 text-[10px] uppercase tracking-[0.5em] text-muted-foreground italic">
        Page {currentPage + 1} of {pages.length} — Chary Jewellers Digital Edition
      </p>
    </div>
  );
}