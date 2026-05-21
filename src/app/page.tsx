
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Sparkles, Diamond, ShieldCheck } from 'lucide-react';

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-main');
  const featured = [
    { name: 'Bridal Eterna', category: 'Rings', image: PlaceHolderImages.find(img => img.id === 'ring-1') },
    { name: 'Azure Majesty', category: 'Necklaces', image: PlaceHolderImages.find(img => img.id === 'necklace-1') },
    { name: 'Celestial Cuff', category: 'Bracelets', image: PlaceHolderImages.find(img => img.id === 'bracelet-1') },
  ];

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImg?.imageUrl || ''}
            alt="Luxury Jewelry Hero"
            fill
            className="object-cover opacity-60 scale-105"
            priority
            data-ai-hint="jewelry hero"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-2xl space-y-8 animate-fade-in">
            <span className="text-primary uppercase tracking-[0.4em] text-xs font-bold block mb-4">Established 1995</span>
            <h1 className="font-headline text-5xl md:text-8xl leading-tight">
              Elegance <br />
              <span className="gold-text italic">Redefined</span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl font-light leading-relaxed max-w-lg">
              Discover a collection where architectural precision meets the world's most exquisite gemstones.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 pt-8">
              <Link 
                href="/catalog" 
                className="bg-primary text-primary-foreground px-10 py-5 text-sm uppercase tracking-widest font-bold hover:bg-white hover:text-black transition-all duration-500 text-center"
              >
                Explore Collection
              </Link>
              <Link 
                href="/bespoke" 
                className="border border-white/20 hover:border-primary px-10 py-5 text-sm uppercase tracking-widest font-bold backdrop-blur-sm transition-all duration-500 text-center"
              >
                Custom Design
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections - Bento Grid */}
      <section className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="space-y-2">
            <h2 className="font-headline text-3xl md:text-5xl">Curated <span className="gold-text">Excellence</span></h2>
            <p className="text-muted-foreground">The most coveted pieces from our master craftsmen.</p>
          </div>
          <Link href="/catalog" className="text-xs uppercase tracking-widest font-bold flex items-center gap-2 hover:text-primary transition-colors">
            View All Collections <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[600px]">
          <div className="md:col-span-7 relative group overflow-hidden border border-white/5">
            <Image 
              src={featured[0].image?.imageUrl || ''} 
              alt="Collection 1" 
              fill 
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
            <div className="absolute bottom-8 left-8 space-y-2">
              <span className="text-[10px] uppercase tracking-widest text-primary font-bold">{featured[0].category}</span>
              <h3 className="font-headline text-3xl">{featured[0].name}</h3>
            </div>
          </div>
          <div className="md:col-span-5 grid grid-rows-2 gap-6">
            {featured.slice(1).map((item, idx) => (
              <div key={idx} className="relative group overflow-hidden border border-white/5">
                <Image 
                  src={item.image?.imageUrl || ''} 
                  alt="Collection" 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                <div className="absolute bottom-6 left-6">
                  <span className="text-[10px] uppercase tracking-widest text-primary font-bold">{item.category}</span>
                  <h3 className="font-headline text-xl">{item.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="bg-card/30 py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full border border-primary/20 flex items-center justify-center text-primary mb-2">
              <Sparkles size={28} strokeWidth={1} />
            </div>
            <h3 className="font-headline text-xl">Artisan Craftsmanship</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">Each piece is hand-finished by master jewelers with decades of experience in high-end design.</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full border border-primary/20 flex items-center justify-center text-primary mb-2">
              <Diamond size={28} strokeWidth={1} />
            </div>
            <h3 className="font-headline text-xl">Ethical Sourcing</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">We guarantee conflict-free diamonds and sustainably mined precious metals in all our collections.</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full border border-primary/20 flex items-center justify-center text-primary mb-2">
              <ShieldCheck size={28} strokeWidth={1} />
            </div>
            <h3 className="font-headline text-xl">Lifetime Warranty</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">Our commitment to quality extends beyond the purchase with comprehensive care and protection plans.</p>
          </div>
        </div>
      </section>

      {/* Bespoke CTA */}
      <section className="max-w-7xl mx-auto px-6 py-12 relative overflow-hidden">
        <div className="luxury-gradient absolute inset-0 opacity-5" />
        <div className="relative border border-white/5 p-12 md:p-24 text-center space-y-8 backdrop-blur-sm">
          <h2 className="font-headline text-4xl md:text-6xl">Your Vision, <span className="gold-text italic">Our Craft</span></h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg font-light">
            Bring your dream design to life. Our bespoke studio works with you to create one-of-a-kind masterpieces.
          </p>
          <Link 
            href="/bespoke" 
            className="inline-block bg-primary text-primary-foreground px-12 py-5 text-sm uppercase tracking-widest font-bold hover:scale-105 transition-transform"
          >
            Start Bespoke Journey
          </Link>
        </div>
      </section>
    </div>
  );
}
