"use client";

import { use, useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, ShieldCheck, Truck, Star, Share2, Heart, Diamond, Award, Loader2, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { WhatsAppNegotiationButton } from '@/components/negotiation/WhatsAppNegotiationButton';
import { cn } from '@/lib/utils';
import { useDoc, useFirestore } from '@/firebase';
import { doc } from 'firebase/firestore';

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const db = useFirestore();
  const productRef = useMemo(() => {
    if (!db || !id) return null;
    return doc(db, 'products', id);
  }, [db, id]);

  const { data: product, loading } = useDoc(productRef);
  const [activeImg, setActiveImg] = useState(0);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-primary" size={32} />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-6">
          <h1 className="font-headline text-5xl italic">Piece Not Found</h1>
          <Link href="/catalog" className="text-primary hover:underline uppercase tracking-[0.4em] text-[10px] font-bold">Return to Vault</Link>
        </div>
      </div>
    );
  }

  const allImages = [product.mainImageUrl, ...(product.additionalImages || [])].filter(Boolean);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-24 space-y-24">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-[9px] uppercase tracking-[0.4em] text-muted-foreground font-bold">
        <Link href="/" className="hover:text-primary">Home</Link>
        <ChevronRight size={10} />
        <Link href="/catalog" className="hover:text-primary">Vault</Link>
        <ChevronRight size={10} />
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-32">
        {/* Left: Gallery (Amazon Inspired) */}
        <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-8">
          {/* Thumbnails */}
          <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible no-scrollbar shrink-0">
            {allImages.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImg(idx)}
                className={cn(
                  "relative w-24 h-24 rounded-xl transition-all duration-300 overflow-hidden border-2 shrink-0",
                  activeImg === idx ? "border-primary luxury-shadow" : "border-border hover:border-primary/30"
                )}
              >
                {img && (
                  <Image src={img} alt={`Angle ${idx}`} fill className="object-cover" />
                )}
              </button>
            ))}
          </div>

          {/* Main Display */}
          <div className="relative aspect-[4/5] w-full bg-slate-50 border border-border/50 rounded-3xl overflow-hidden luxury-shadow">
            {allImages[activeImg] && (
              <Image 
                src={allImages[activeImg]} 
                alt={product.name} 
                fill 
                className="object-cover animate-in fade-in duration-700"
                priority
              />
            )}
            <div className="absolute top-8 right-8 flex flex-col gap-4">
              <button className="w-12 h-12 rounded-full bg-white/90 backdrop-blur shadow-sm flex items-center justify-center text-muted-foreground hover:text-red-500 transition-all hover:scale-110">
                <Heart size={20} />
              </button>
              <button className="w-12 h-12 rounded-full bg-white/90 backdrop-blur shadow-sm flex items-center justify-center text-muted-foreground hover:text-primary transition-all hover:scale-110">
                <Share2 size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Technical Info & CTA */}
        <div className="lg:col-span-5 space-y-12">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Badge className="rounded-full px-4 py-1 bg-primary/10 text-primary border-none text-[8px] uppercase tracking-[0.2em] font-bold">Limited Heritage Piece</Badge>
              <div className="flex items-center gap-1 text-yellow-500">
                {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
                <span className="text-[9px] text-muted-foreground ml-2 font-bold uppercase tracking-widest">(Flawless Review)</span>
              </div>
            </div>
            
            <h1 className="font-headline text-6xl leading-tight tracking-tighter">{product.name}</h1>
            <p className="text-muted-foreground text-lg font-light leading-relaxed italic">{product.shortDesc}</p>
            
            <div className="pt-6 border-t border-border flex items-baseline gap-6">
              <span className="font-headline text-5xl text-foreground">${product.price.toLocaleString()}</span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-bold">Est. Appraisal Included</span>
            </div>
          </div>

          <div className="space-y-6 pt-10 border-t border-border">
            <div className="flex flex-col gap-4">
              <WhatsAppNegotiationButton 
                productName={product.name} 
                productDetails={`${product.metal}, ${product.stone}, ${product.weight}`} 
              />
              <Button variant="outline" className="w-full py-8 rounded-full uppercase tracking-[0.3em] font-bold text-xs hover:bg-slate-50 border-border">
                Inquire via Artisan Call
              </Button>
            </div>
            <p className="text-[9px] text-center text-muted-foreground uppercase tracking-[0.4em] leading-relaxed">
              Global Insured Delivery • Lifetime Craftsmanship Guarantee
            </p>
          </div>

          {/* Quick Specifications */}
          <div className="grid grid-cols-2 gap-8 py-10 border-y border-border">
            <div className="space-y-2">
              <h4 className="text-[9px] uppercase font-bold tracking-[0.3em] text-muted-foreground">Metal</h4>
              <p className="text-sm font-medium">{product.metal}</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-[9px] uppercase font-bold tracking-[0.3em] text-muted-foreground">Weight</h4>
              <p className="text-sm font-medium">{product.weight}</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-[9px] uppercase font-bold tracking-[0.3em] text-muted-foreground">Stones</h4>
              <p className="text-sm font-medium">{product.stone}</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-[9px] uppercase font-bold tracking-[0.3em] text-muted-foreground">Hallmark</h4>
              <p className="text-sm font-medium">CHARY 916</p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-[10px] text-primary font-bold uppercase tracking-widest">
            <ShieldCheck size={16} /> Certified Authentic Heritage Design
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="max-w-4xl mx-auto pt-20">
        <Tabs defaultValue="details" className="w-full">
          <TabsList className="w-full justify-start bg-transparent border-b border-border h-16 rounded-none p-0 gap-16">
            <TabsTrigger value="details" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent text-[10px] uppercase tracking-[0.3em] font-bold px-0 h-full">The Story</TabsTrigger>
            <TabsTrigger value="specs" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent text-[10px] uppercase tracking-[0.3em] font-bold px-0 h-full">Technical Record</TabsTrigger>
            <TabsTrigger value="care" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent text-[10px] uppercase tracking-[0.3em] font-bold px-0 h-full">Care & Maintenance</TabsTrigger>
          </TabsList>
          
          <TabsContent value="details" className="py-16 space-y-12 animate-in fade-in duration-700">
            <div className="space-y-8">
              <h3 className="font-headline text-4xl italic">Artistry & Legacy</h3>
              <p className="text-muted-foreground text-xl font-light leading-relaxed max-w-2xl">
                {product.description} 
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="p-10 bg-slate-50 rounded-3xl space-y-4">
                <Diamond size={24} className="text-primary" strokeWidth={1} />
                <h4 className="font-headline text-2xl">Ethical Sourcing</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Every stone in our collection is conflict-free and certified by global gemological labs.</p>
              </div>
              <div className="p-10 bg-slate-50 rounded-3xl space-y-4">
                <Award size={24} className="text-primary" strokeWidth={1} />
                <h4 className="font-headline text-2xl">Artisan Signature</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">This piece required over 120 hours of intricate manual labor by our master silversmiths.</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="specs" className="py-16 animate-in fade-in duration-700">
            <div className="rounded-3xl border border-border overflow-hidden">
              <table className="w-full text-left border-collapse">
                <tbody>
                  <tr className="border-b border-border">
                    <th className="p-8 text-[10px] uppercase tracking-[0.2em] font-bold bg-slate-50/50 w-1/3">Vault Reference</th>
                    <td className="p-8 text-sm font-mono text-muted-foreground">CHARY-HER-{id.slice(-6).toUpperCase()}</td>
                  </tr>
                  <tr className="border-b border-border">
                    <th className="p-8 text-[10px] uppercase tracking-[0.2em] font-bold bg-slate-50/50">Base Composition</th>
                    <td className="p-8 text-sm text-muted-foreground">{product.metal}</td>
                  </tr>
                  <tr className="border-b border-border">
                    <th className="p-8 text-[10px] uppercase tracking-[0.2em] font-bold bg-slate-50/50">Net Gold Weight</th>
                    <td className="p-8 text-sm text-muted-foreground">{product.weight}</td>
                  </tr>
                  <tr className="border-b border-border">
                    <th className="p-8 text-[10px] uppercase tracking-[0.2em] font-bold bg-slate-50/50">Primary Gemstone</th>
                    <td className="p-8 text-sm text-muted-foreground">{product.stone}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </TabsContent>

          <TabsContent value="care" className="py-16 space-y-12 animate-in fade-in duration-700">
             <div className="p-12 border border-primary/10 rounded-3xl space-y-6">
                <div className="flex items-center gap-4 text-primary">
                  <Info size={24} strokeWidth={1} />
                  <h3 className="font-headline text-3xl italic">Preserving the Grandeur</h3>
                </div>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Traditional Indian jewelry requires professional touch-ups to maintain its luster. We provide complimentary professional cleaning and inspection at any of our flagship boutiques worldwide twice a year.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[11px] uppercase tracking-widest font-bold text-muted-foreground pt-6">
                  <p>• Avoid contact with fine perfumes</p>
                  <p>• Store in our signature velvet casket</p>
                  <p>• Clean only with warm soft water</p>
                  <p>• Professional inspection recommended annually</p>
                </div>
             </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}