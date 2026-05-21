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
    <div className="space-y-32 pb-32">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden bg-white">
        <div className="absolute inset-0 z-0">
          {heroImg?.imageUrl && (
            <Image
              src={heroImg.imageUrl}
              alt="Luxury Jewelry Hero"
              fill
              className="object-cover opacity-10 scale-100 grayscale-[20%]"
              priority
              data-ai-hint="jewelry hero"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-2xl space-y-10 animate-fade-in">
            <span className="text-primary uppercase tracking-[0.5em] text-[10px] font-bold block mb-4">Established 1995</span>
            <h1 className="font-headline text-5xl md:text-8xl leading-[1.1] text-foreground">
              Authentic <br />
              <span className="gold-text italic">Craftsmanship</span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl font-light leading-relaxed max-w-lg">
              A minimal sanctuary for those who appreciate architectural precision and the world's most exquisite gemstones.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 pt-6">
              <Link 
                href="/catalog" 
                className="bg-primary text-primary-foreground px-12 py-5 text-xs uppercase tracking-widest font-bold hover:shadow-lg transition-all duration-300 text-center rounded-sm"
              >
                View Catalog
              </Link>
              <Link 
                href="/bespoke" 
                className="border border-border hover:border-primary text-foreground px-12 py-5 text-xs uppercase tracking-widest font-bold transition-all duration-300 text-center rounded-sm"
              >
                Custom Design
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="max-w-7xl mx-auto px-6 space-y-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="space-y-4">
            <h2 className="font-headline text-3xl md:text-5xl">Curated <span className="gold-text">Excellence</span></h2>
            <p className="text-muted-foreground font-light text-lg">Masterfully finished pieces for the modern collector.</p>
          </div>
          <Link href="/catalog" className="text-xs uppercase tracking-[0.3em] font-bold flex items-center gap-2 hover:text-primary transition-colors border-b border-primary/20 pb-1">
            Browse All <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-auto md:h-[650px]">
          <div className="md:col-span-7 relative group overflow-hidden rounded-lg bg-slate-50 border border-border">
            {featured[0].image?.imageUrl && (
              <Image 
                src={featured[0].image.imageUrl} 
                alt={featured[0].name} 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-105 opacity-90"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute bottom-10 left-10 space-y-3">
              <span className="text-[10px] uppercase tracking-[0.4em] text-primary font-bold">{featured[0].category}</span>
              <h3 className="font-headline text-4xl">{featured[0].name}</h3>
            </div>
          </div>
          <div className="md:col-span-5 grid grid-rows-2 gap-8">
            {featured.slice(1).map((item, idx) => (
              <div key={idx} className="relative group overflow-hidden rounded-lg bg-slate-50 border border-border">
                {item.image?.imageUrl && (
                  <Image 
                    src={item.image.imageUrl} 
                    alt={item.name} 
                    fill 
                    className="object-cover transition-transform duration-1000 group-hover:scale-105 opacity-90"
                  />
                )}
                <div className="absolute bottom-8 left-8">
                  <span className="text-[10px] uppercase tracking-[0.4em] text-primary font-bold">{item.category}</span>
                  <h3 className="font-headline text-2xl mt-1">{item.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="bg-slate-50/50 py-32 border-y border-border">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="flex flex-col items-center text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-white shadow-sm flex items-center justify-center text-primary mb-2 border border-border/50">
              <Sparkles size={32} strokeWidth={1} />
            </div>
            <h3 className="font-headline text-2xl">Artisan Heritage</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-light">Each piece is hand-finished by master jewelers with decades of experience in high-end design.</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-white shadow-sm flex items-center justify-center text-primary mb-2 border border-border/50">
              <Diamond size={32} strokeWidth={1} />
            </div>
            <h3 className="font-headline text-2xl">Ethical Sourcing</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-light">We guarantee conflict-free diamonds and sustainably mined precious metals in all our collections.</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-white shadow-sm flex items-center justify-center text-primary mb-2 border border-border/50">
              <ShieldCheck size={32} strokeWidth={1} />
            </div>
            <h3 className="font-headline text-2xl">Lifetime Warranty</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-light">Our commitment to quality extends beyond the purchase with comprehensive care and protection plans.</p>
          </div>
        </div>
      </section>

      {/* Bespoke CTA */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="relative rounded-2xl border border-border p-16 md:p-32 text-center space-y-10 bg-white smooth-shadow overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 luxury-gradient opacity-20" />
          <h2 className="font-headline text-4xl md:text-7xl leading-tight text-foreground">Your Vision, <br /><span className="gold-text italic">Our Legacy</span></h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg font-light">
            Bring your dream design to life in our private studio. We work with you to create one-of-a-kind masterpieces.
          </p>
          <Link 
            href="/bespoke" 
            className="inline-block bg-foreground text-background px-16 py-6 text-xs uppercase tracking-[0.3em] font-bold hover:bg-primary hover:text-white transition-all duration-500 rounded-sm"
          >
            Start Your Journey
          </Link>
        </div>
      </section>
    </div>
  );
}
