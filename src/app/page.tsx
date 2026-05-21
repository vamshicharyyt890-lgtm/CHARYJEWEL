import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Sparkles, Diamond, ShieldCheck, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-main');
  const featured = [
    { name: 'Nizam Kundan Set', category: 'Necklaces', image: PlaceHolderImages.find(img => img.id === 'necklace-1') },
    { name: 'Royal Solitaire', category: 'Rings', image: PlaceHolderImages.find(img => img.id === 'ring-1') },
    { name: 'Heritage Cuff', category: 'Bracelets', image: PlaceHolderImages.find(img => img.id === 'bracelet-1') },
  ];

  return (
    <div className="space-y-32 pb-32">
      {/* Hero Section */}
      <section className="relative h-[95vh] flex items-center justify-center overflow-hidden bg-white">
        <div className="absolute inset-0 z-0">
          {heroImg?.imageUrl && (
            <Image
              src={heroImg.imageUrl}
              alt="Heritage Indian Jewelry"
              fill
              className="object-cover opacity-10"
              priority
              data-ai-hint="indian jewelry"
            />
          )}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center space-y-12">
          <div className="space-y-4 animate-fade-up">
            <span className="text-primary uppercase tracking-[0.6em] text-[10px] font-bold block">Artisans of the Deccan</span>
            <h1 className="font-headline text-7xl md:text-[10rem] leading-none text-foreground tracking-tighter">
              CHARY <br />
              <span className="gold-text italic font-light">Jewellers</span>
            </h1>
          </div>
          
          <p className="text-muted-foreground text-sm uppercase tracking-[0.3em] font-light max-w-2xl mx-auto leading-relaxed animate-fade-up delay-150">
            A sanctuary of heritage Kundan, Polki, and Temple designs crafted for modern royalty.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8 animate-fade-up delay-300">
            <Button asChild size="lg" className="rounded-none px-12 py-8 uppercase tracking-[0.2em] text-xs font-bold">
              <Link href="/catalog">The Collection</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-none px-12 py-8 uppercase tracking-[0.2em] text-xs font-bold bg-transparent">
              <Link href="/bespoke">Bespoke Studio</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Trust & Craftsmanship */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="space-y-6 group p-10 border border-transparent hover:border-primary/10 transition-all rounded-2xl">
            <div className="w-12 h-12 mx-auto text-primary flex items-center justify-center">
              <Diamond size={32} strokeWidth={1} />
            </div>
            <h3 className="font-headline text-2xl">Purity Guaranteed</h3>
            <p className="text-xs text-muted-foreground leading-loose uppercase tracking-widest">BIS Hallmarked 22K & 24K Gold, ethically sourced diamonds.</p>
          </div>
          <div className="space-y-6 group p-10 border border-transparent hover:border-primary/10 transition-all rounded-2xl">
            <div className="w-12 h-12 mx-auto text-primary flex items-center justify-center">
              <ShieldCheck size={32} strokeWidth={1} />
            </div>
            <h3 className="font-headline text-2xl">Heritage Craft</h3>
            <p className="text-xs text-muted-foreground leading-loose uppercase tracking-widest">Handcrafted using the ancient 500-year-old Kundan setting technique.</p>
          </div>
          <div className="space-y-6 group p-10 border border-transparent hover:border-primary/10 transition-all rounded-2xl">
            <div className="w-12 h-12 mx-auto text-primary flex items-center justify-center">
              <Star size={32} strokeWidth={1} />
            </div>
            <h3 className="font-headline text-2xl">Global Legacy</h3>
            <p className="text-xs text-muted-foreground leading-loose uppercase tracking-widest">Insured worldwide shipping to over 40 countries since 1995.</p>
          </div>
        </div>
      </section>

      {/* Featured Gallery */}
      <section className="max-w-7xl mx-auto px-6 space-y-20">
        <div className="text-center space-y-4">
          <h2 className="font-headline text-5xl">The <span className="italic gold-text">Signature</span> Gallery</h2>
          <div className="w-24 h-[1px] bg-primary/20 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((item, idx) => (
            <Link key={idx} href="/catalog" className="group block space-y-6">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-50 border border-border transition-all duration-500 group-hover:luxury-shadow">
                {item.image?.imageUrl && (
                  <Image 
                    src={item.image.imageUrl} 
                    alt={item.name} 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    data-ai-hint={item.image.imageHint}
                  />
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
                   <Button variant="secondary" className="rounded-full px-8 py-6 uppercase tracking-widest text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                    View Masterpiece
                   </Button>
                </div>
              </div>
              <div className="text-center space-y-1">
                <span className="text-[9px] uppercase tracking-[0.4em] text-primary font-bold">{item.category}</span>
                <h3 className="font-headline text-2xl italic">{item.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Bespoke Banner */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="relative p-20 md:p-32 rounded-[2rem] overflow-hidden bg-foreground text-white">
          <div className="absolute inset-0 opacity-20 indian-pattern" />
          <div className="relative z-10 text-center space-y-10">
            <h2 className="font-headline text-5xl md:text-7xl leading-tight">Your Vision, <br />Our <span className="gold-text italic">Mastery</span></h2>
            <p className="text-[10px] uppercase tracking-[0.5em] text-white/60 max-w-xl mx-auto font-bold leading-loose">
              Collaborate directly with our master designers to breathe life into your dream piece.
            </p>
            <Button asChild variant="outline" className="rounded-none px-20 py-8 uppercase tracking-[0.4em] text-xs font-bold border-white/20 hover:bg-white hover:text-black transition-all">
              <Link href="/bespoke">Initiate Consultation</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}