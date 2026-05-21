
"use client";

import { use, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, ShieldCheck, Truck, RotateCcw, Star, Share2, Heart, Info, Diamond, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { WhatsAppNegotiationButton } from '@/components/negotiation/WhatsAppNegotiationButton';
import { PRODUCTS } from '../page';
import { cn } from '@/lib/utils';

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = PRODUCTS.find(p => p.id === parseInt(id));
  const [activeImg, setActiveImg] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-6">
          <h1 className="font-headline text-4xl">Piece Not Found</h1>
          <Link href="/catalog" className="text-primary hover:underline uppercase tracking-widest text-xs font-bold">Return to Catalog</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-20">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-12">
        <Link href="/" className="hover:text-primary">Home</Link>
        <ChevronRight size={10} />
        <Link href="/catalog" className="hover:text-primary">Catalog</Link>
        <ChevronRight size={10} />
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
        {/* Left: Gallery (Amazon Style) */}
        <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-6">
          {/* Thumbnails */}
          <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible no-scrollbar shrink-0">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImg(idx)}
                className={cn(
                  "relative w-20 h-20 border-2 transition-all duration-300 overflow-hidden shrink-0",
                  activeImg === idx ? "border-primary" : "border-border hover:border-primary/50"
                )}
              >
                {img?.imageUrl && (
                  <Image src={img.imageUrl} alt={`Thumbnail ${idx}`} fill className="object-cover" />
                )}
              </button>
            ))}
          </div>

          {/* Main Display */}
          <div className="relative aspect-[4/5] w-full bg-slate-50 border border-border/50 overflow-hidden">
            {product.images[activeImg]?.imageUrl && (
              <Image 
                src={product.images[activeImg].imageUrl} 
                alt={product.name} 
                fill 
                className="object-cover animate-in fade-in duration-500"
                priority
              />
            )}
            <div className="absolute top-6 right-6 flex flex-col gap-4">
              <button className="w-10 h-10 rounded-full bg-white/80 backdrop-blur shadow-sm flex items-center justify-center text-muted-foreground hover:text-red-500 transition-colors">
                <Heart size={18} />
              </button>
              <button className="w-10 h-10 rounded-full bg-white/80 backdrop-blur shadow-sm flex items-center justify-center text-muted-foreground hover:text-primary transition-colors">
                <Share2 size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Info & CTA */}
        <div className="lg:col-span-5 space-y-10">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="rounded-none border-primary text-primary uppercase tracking-widest text-[8px] font-bold">Limited Edition</Badge>
              <div className="flex items-center gap-1 text-yellow-500">
                {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                <span className="text-[10px] text-muted-foreground ml-2 font-bold">(Exquisite Rating)</span>
              </div>
            </div>
            <h1 className="font-headline text-5xl leading-tight">{product.name}</h1>
            <p className="text-muted-foreground text-lg font-light leading-relaxed">{product.shortDesc}</p>
            <div className="pt-4 flex items-baseline gap-4">
              <span className="font-headline text-4xl text-primary">${product.price.toLocaleString()}</span>
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Incl. Professional Appraisal</span>
            </div>
          </div>

          <div className="space-y-6 pt-6 border-t border-border">
            <div className="flex flex-col gap-4">
              <WhatsAppNegotiationButton 
                productName={product.name} 
                productDetails={`${product.metal}, ${product.stone}, ${product.weight}`} 
              />
              <Button variant="outline" className="w-full py-8 rounded-none uppercase tracking-[0.2em] font-bold text-xs hover:bg-slate-50 border-border">
                Inquire about availability
              </Button>
            </div>
            
            <p className="text-[10px] text-center text-muted-foreground uppercase tracking-widest leading-relaxed">
              Every CHARY piece is unique. Price subject to market gold rates.
            </p>
          </div>

          {/* Quick Features */}
          <div className="grid grid-cols-2 gap-8 py-8 border-y border-border">
            <div className="flex gap-4 items-start">
              <ShieldCheck className="text-primary mt-1" size={18} strokeWidth={1.5} />
              <div className="space-y-1">
                <h4 className="text-[10px] uppercase font-bold tracking-widest">Lifetime Warranty</h4>
                <p className="text-[10px] text-muted-foreground">Certified craftsmanship</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <Truck className="text-primary mt-1" size={18} strokeWidth={1.5} />
              <div className="space-y-1">
                <h4 className="text-[10px] uppercase font-bold tracking-widest">Global Delivery</h4>
                <p className="text-[10px] text-muted-foreground">Insured priority shipping</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Section: Amazon-like Tabs */}
      <div className="mt-32 max-w-4xl">
        <Tabs defaultValue="details" className="w-full">
          <TabsList className="w-full justify-start bg-transparent border-b border-border h-14 rounded-none p-0 gap-12">
            <TabsTrigger value="details" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent text-[10px] uppercase tracking-widest font-bold px-0 h-full">Product Description</TabsTrigger>
            <TabsTrigger value="specs" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent text-[10px] uppercase tracking-widest font-bold px-0 h-full">Technical Specifications</TabsTrigger>
            <TabsTrigger value="care" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent text-[10px] uppercase tracking-widest font-bold px-0 h-full">Care & Sizing</TabsTrigger>
          </TabsList>
          
          <TabsContent value="details" className="py-12 space-y-8 animate-in fade-in duration-500">
            <div className="prose prose-slate max-w-none">
              <h3 className="font-headline text-3xl mb-6">The Story of {product.name}</h3>
              <p className="text-muted-foreground text-lg font-light leading-relaxed">
                {product.description} 
              </p>
              <p className="text-muted-foreground text-lg font-light leading-relaxed mt-4">
                Designed in our London studio, this piece represents the pinnacle of CHARY JEWELLERS' architectural philosophy. Each curve is calculated to capture maximum light, while the internal finishing ensures a seamless, comfortable fit for daily elegance.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
              <div className="p-8 bg-slate-50 border border-border flex items-start gap-6">
                <Diamond className="text-primary shrink-0" size={24} strokeWidth={1} />
                <div className="space-y-2">
                  <h4 className="font-headline text-xl">The Gemstone</h4>
                  <p className="text-sm text-muted-foreground font-light">Sourced from our private reserve, every stone is GIA certified and ethically mined.</p>
                </div>
              </div>
              <div className="p-8 bg-slate-50 border border-border flex items-start gap-6">
                <Award className="text-primary shrink-0" size={24} strokeWidth={1} />
                <div className="space-y-2">
                  <h4 className="font-headline text-xl">Craftsmanship</h4>
                  <p className="text-sm text-muted-foreground font-light">Over 80 hours of manual labor by our master artisan {product.metal === 'Platinum' ? 'team' : 'smith'}.</p>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="specs" className="py-12 animate-in fade-in duration-500">
            <div className="overflow-hidden border border-border">
              <table className="w-full text-left border-collapse">
                <tbody>
                  <tr className="border-b border-border">
                    <th className="p-6 text-[10px] uppercase tracking-widest font-bold bg-slate-50 w-1/3">Reference Number</th>
                    <td className="p-6 text-sm font-light text-muted-foreground font-mono">CH-{product.id}0092-B</td>
                  </tr>
                  <tr className="border-b border-border">
                    <th className="p-6 text-[10px] uppercase tracking-widest font-bold bg-slate-50">Base Metal</th>
                    <td className="p-6 text-sm font-light text-muted-foreground">{product.metal}</td>
                  </tr>
                  <tr className="border-b border-border">
                    <th className="p-6 text-[10px] uppercase tracking-widest font-bold bg-slate-50">Total Weight</th>
                    <td className="p-6 text-sm font-light text-muted-foreground">{product.weight}</td>
                  </tr>
                  <tr className="border-b border-border">
                    <th className="p-6 text-[10px] uppercase tracking-widest font-bold bg-slate-50">Primary Gemstone</th>
                    <td className="p-6 text-sm font-light text-muted-foreground">{product.stone}</td>
                  </tr>
                  <tr className="border-b border-border">
                    <th className="p-6 text-[10px] uppercase tracking-widest font-bold bg-slate-50">Certification</th>
                    <td className="p-6 text-sm font-light text-muted-foreground">GIA / IGI Dual Certified</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </TabsContent>

          <TabsContent value="care" className="py-12 space-y-8 animate-in fade-in duration-500">
            <div className="space-y-6">
              <h3 className="font-headline text-3xl">Professional Maintenance</h3>
              <p className="text-muted-foreground text-lg font-light leading-relaxed">
                We recommend professional cleaning every six months. For home care, use warm water and a soft-bristled brush. Avoid contact with harsh chemicals or abrasive surfaces.
              </p>
              <div className="pt-6">
                <Button variant="link" className="p-0 text-primary uppercase tracking-widest text-[10px] font-bold flex items-center gap-2">
                  <Info size={14} /> Download Sizing Guide (PDF)
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
