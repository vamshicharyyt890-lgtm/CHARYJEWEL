"use client";

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, Filter, SlidersHorizontal, ChevronRight, MessageCircle } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { WhatsAppNegotiationButton } from '@/components/negotiation/WhatsAppNegotiationButton';

const PRODUCTS = [
  { id: 1, name: 'Royal Solitaire Ring', category: 'Rings', price: 12500, metal: '18K Yellow Gold', weight: '4.5g', stone: 'Diamond 1.5ct', image: PlaceHolderImages.find(img => img.id === 'ring-1') },
  { id: 2, name: 'Emerald Empress', category: 'Necklaces', price: 28000, metal: 'Platinum', weight: '12.2g', stone: 'Emerald 5.0ct', image: PlaceHolderImages.find(img => img.id === 'necklace-1') },
  { id: 3, name: 'Architectural Gold Cuff', category: 'Bracelets', price: 8900, metal: '22K Gold', weight: '18.5g', stone: 'None', image: PlaceHolderImages.find(img => img.id === 'bracelet-1') },
  { id: 4, name: 'Stellar Sapphire Drops', category: 'Earrings', price: 15400, metal: 'White Gold', weight: '6.8g', stone: 'Sapphire 3ct', image: PlaceHolderImages.find(img => img.id === 'earrings-1') },
  { id: 5, name: 'Classic Rose Band', category: 'Rings', price: 3200, metal: 'Rose Gold', weight: '3.2g', stone: 'Diamond 0.2ct', image: PlaceHolderImages.find(img => img.id === 'ring-2') },
  { id: 6, name: 'The Chary Heirloom', category: 'Necklaces', price: 45000, metal: '24K Gold', weight: '35g', stone: 'Multiple Diamonds', image: PlaceHolderImages.find(img => img.id === 'hero-main') },
];

export default function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Rings', 'Necklaces', 'Bracelets', 'Earrings'];

  const filteredProducts = PRODUCTS.filter(p => 
    (activeCategory === 'All' || p.category === activeCategory) &&
    (p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.stone.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <div className="space-y-4">
          <nav className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-muted-foreground">
            <Link href="/" className="hover:text-primary">Home</Link>
            <ChevronRight size={10} />
            <span className="text-foreground">Catalog</span>
          </nav>
          <h1 className="font-headline text-5xl md:text-6xl">Luxury <span className="gold-text italic">Collections</span></h1>
        </div>

        <div className="w-full md:w-auto flex flex-col sm:flex-row gap-4">
          <div className="relative group flex-grow sm:flex-grow-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
            <Input 
              placeholder="Search pieces, stones..." 
              className="pl-10 bg-card border-white/10 w-full sm:w-64 text-sm focus:border-primary transition-all rounded-none h-12"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="h-12 border-white/10 rounded-none uppercase tracking-widest text-[10px] font-bold">
                <SlidersHorizontal size={14} className="mr-2" /> Sort By
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-card border-white/10 rounded-none min-w-[160px]">
              <DropdownMenuItem>Price: Low to High</DropdownMenuItem>
              <DropdownMenuItem>Price: High to Low</DropdownMenuItem>
              <DropdownMenuItem>Newest Arrivals</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "whitespace-nowrap px-6 py-2 text-[10px] uppercase tracking-widest font-bold border transition-all duration-300",
              activeCategory === cat 
                ? "bg-primary border-primary text-primary-foreground" 
                : "border-white/10 text-muted-foreground hover:border-white/40"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product) => (
          <div key={product.id} className="group relative flex flex-col space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="relative aspect-[4/5] overflow-hidden border border-white/5 product-card-zoom bg-card">
              {product.image?.imageUrl && (
                <Image 
                  src={product.image.imageUrl} 
                  alt={product.name} 
                  fill 
                  className="object-cover"
                />
              )}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500" />
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <Badge className="bg-primary text-primary-foreground uppercase tracking-widest text-[8px]">New Arrival</Badge>
              </div>
              
              {/* Overlay Action */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                <div className="space-y-4 text-center">
                  <WhatsAppNegotiationButton 
                    productName={product.name} 
                    productDetails={`${product.metal}, ${product.stone}, Weight: ${product.weight}`} 
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h3 className="font-headline text-2xl group-hover:text-primary transition-colors cursor-pointer">{product.name}</h3>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{product.category} • {product.metal}</p>
                </div>
                <span className="font-headline text-xl text-primary">${product.price.toLocaleString()}</span>
              </div>
              <div className="pt-4 border-t border-white/5 grid grid-cols-2 gap-4 text-[10px] uppercase tracking-widest text-muted-foreground">
                <div className="flex flex-col gap-1">
                  <span>Weight</span>
                  <span className="text-foreground">{product.weight}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span>Gemstone</span>
                  <span className="text-foreground">{product.stone}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="py-32 text-center space-y-4">
          <p className="text-muted-foreground uppercase tracking-widest text-sm italic">No pieces found matching your criteria.</p>
          <Button variant="link" onClick={() => {setActiveCategory('All'); setSearchQuery('');}} className="text-primary font-bold">Clear All Filters</Button>
        </div>
      )}
    </div>
  );
}