"use client";

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, SlidersHorizontal, ChevronRight, Loader2 } from 'lucide-react';
import { useCollection, useFirestore } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortOrder, setSortOrder] = useState<'newest' | 'priceLow' | 'priceHigh'>('newest');

  const db = useFirestore();
  const productsQuery = useMemo(() => {
    if (!db) return null;
    return query(collection(db, 'products'), orderBy('createdAt', 'desc'));
  }, [db]);

  const { data: dbProducts, loading } = useCollection(productsQuery);

  const categories = ['All', 'Rings', 'Necklaces', 'Bracelets', 'Earrings'];

  const filteredProducts = useMemo(() => {
    if (!dbProducts) return [];
    
    let result = dbProducts.filter(p => 
      (activeCategory === 'All' || p.category === activeCategory) &&
      (p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
       (p.stone && p.stone.toLowerCase().includes(searchQuery.toLowerCase())))
    );

    if (sortOrder === 'priceLow') result.sort((a, b) => a.price - b.price);
    if (sortOrder === 'priceHigh') result.sort((a, b) => b.price - a.price);
    
    return result;
  }, [dbProducts, activeCategory, searchQuery, sortOrder]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <div className="space-y-4">
          <nav className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
            <Link href="/" className="hover:text-primary">Home</Link>
            <ChevronRight size={10} />
            <span className="text-foreground">Catalog</span>
          </nav>
          <h1 className="font-headline text-5xl md:text-6xl">The <span className="gold-text italic">Collection</span></h1>
          <p className="text-muted-foreground text-sm font-light uppercase tracking-widest">Hand-selected masterworks</p>
        </div>

        <div className="w-full md:w-auto flex flex-col sm:flex-row gap-4">
          <div className="relative group flex-grow sm:flex-grow-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
            <Input 
              placeholder="Search pieces..." 
              className="pl-10 bg-white border-border w-full sm:w-64 text-sm focus:ring-1 focus:ring-primary/20 rounded-none h-12"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="h-12 border-border rounded-none uppercase tracking-widest text-[10px] font-bold">
                <SlidersHorizontal size={14} className="mr-2" /> Sort
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-white border-border rounded-none">
              <DropdownMenuItem onClick={() => setSortOrder('priceLow')}>Price: Low to High</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortOrder('priceHigh')}>Price: High to Low</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortOrder('newest')}>Newest</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar border-b border-border/50">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "whitespace-nowrap px-8 py-3 text-[10px] uppercase tracking-[0.2em] font-bold border transition-all duration-300 rounded-none",
              activeCategory === cat 
                ? "bg-foreground border-foreground text-white" 
                : "border-border text-muted-foreground hover:border-foreground/20 hover:text-foreground"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-32 space-y-4">
          <Loader2 className="animate-spin text-primary" size={32} />
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Opening the vault...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
          {filteredProducts.map((product) => (
            <Link 
              key={product.id} 
              href={`/catalog/${product.id}`}
              className="group flex flex-col space-y-6"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-slate-50 border border-border/30">
                {product.mainImageUrl && (
                  <Image 
                    src={product.mainImageUrl} 
                    alt={product.name} 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-500" />
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <Button className="rounded-none bg-white text-foreground hover:bg-foreground hover:text-white uppercase tracking-widest text-[10px] font-bold px-6 py-4 border-none shadow-xl">
                    Explore Piece
                  </Button>
                </div>
              </div>

              <div className="space-y-2 text-center">
                <p className="text-[10px] text-muted-foreground uppercase tracking-[0.3em] font-medium">{product.category}</p>
                <h3 className="font-headline text-2xl group-hover:text-primary transition-colors">{product.name}</h3>
                <p className="font-headline text-lg text-primary">${product.price.toLocaleString()}</p>
              </div>
            </Link>
          ))}
        </div>
      )}

      {!loading && filteredProducts.length === 0 && (
        <div className="py-32 text-center space-y-6">
          <p className="text-muted-foreground uppercase tracking-widest text-sm italic">Our vault is empty for this criteria.</p>
          <Button 
            variant="link" 
            onClick={() => {setActiveCategory('All'); setSearchQuery('');}} 
            className="text-foreground underline decoration-primary/30 underline-offset-8 font-bold uppercase tracking-widest text-[10px]"
          >
            Reset Filters
          </Button>
        </div>
      )}
    </div>
  );
}
