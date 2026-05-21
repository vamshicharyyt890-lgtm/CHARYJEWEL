"use client";

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, SlidersHorizontal, ChevronRight, Loader2, Sparkles } from 'lucide-react';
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
    <div className="max-w-7xl mx-auto px-6 py-20 space-y-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
        <div className="space-y-6">
          <nav className="flex items-center gap-2 text-[9px] uppercase tracking-[0.4em] text-muted-foreground font-bold">
            <Link href="/" className="hover:text-primary">Mansion</Link>
            <ChevronRight size={10} />
            <span className="text-foreground">The Vault</span>
          </nav>
          <h1 className="font-headline text-6xl md:text-8xl tracking-tighter">The <span className="gold-text italic">Collection</span></h1>
          <p className="text-muted-foreground text-[10px] uppercase tracking-[0.5em] font-bold flex items-center gap-3">
             <Sparkles size={12} className="text-primary" /> Curated Heritage Masterpieces
          </p>
        </div>

        <div className="w-full md:w-auto flex flex-col sm:flex-row gap-6">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={14} />
            <Input 
              placeholder="Search by stone or style..." 
              className="pl-12 bg-white border-border w-full sm:w-80 h-14 rounded-full text-xs focus-visible:ring-primary/20"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="h-14 rounded-full border-border px-8 uppercase tracking-widest text-[10px] font-bold">
                <SlidersHorizontal size={14} className="mr-2" /> Sort By
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-white border-border rounded-xl">
              <DropdownMenuItem onClick={() => setSortOrder('priceLow')} className="text-[10px] uppercase tracking-widest p-4">Price: Low to High</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortOrder('priceHigh')} className="text-[10px] uppercase tracking-widest p-4">Price: High to Low</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortOrder('newest')} className="text-[10px] uppercase tracking-widest p-4">Newly Minted</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-4 overflow-x-auto pb-6 no-scrollbar border-b border-border/50">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "whitespace-nowrap px-10 py-4 text-[10px] uppercase tracking-[0.3em] font-bold transition-all duration-300 rounded-full",
              activeCategory === cat 
                ? "bg-foreground text-white shadow-xl" 
                : "bg-muted text-muted-foreground hover:bg-slate-100"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-40 space-y-4">
          <Loader2 className="animate-spin text-primary" size={32} />
          <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground">Authenticating Collection...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
          {filteredProducts.map((product) => (
            <Link 
              key={product.id} 
              href={`/catalog/${product.id}`}
              className="group space-y-6"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-50 border border-border/50 transition-all duration-500 group-hover:luxury-shadow">
                {product.mainImageUrl && (
                  <Image 
                    src={product.mainImageUrl} 
                    alt={product.name} 
                    fill 
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    data-ai-hint="jewelry"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <div className="space-y-2 text-center">
                <p className="text-[9px] text-primary uppercase tracking-[0.4em] font-bold">{product.category}</p>
                <h3 className="font-headline text-3xl group-hover:text-primary transition-colors">{product.name}</h3>
                <p className="font-headline text-xl text-muted-foreground">${product.price.toLocaleString()}</p>
              </div>
            </Link>
          ))}
        </div>
      )}

      {!loading && filteredProducts.length === 0 && (
        <div className="py-40 text-center space-y-8">
          <p className="text-muted-foreground uppercase tracking-[0.4em] text-xs italic">The vault is quiet for this selection.</p>
          <Button 
            variant="outline" 
            onClick={() => {setActiveCategory('All'); setSearchQuery('');}} 
            className="rounded-full px-12 py-8 font-bold uppercase tracking-[0.4em] text-[10px]"
          >
            Refresh Vault
          </Button>
        </div>
      )}
    </div>
  );
}