import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Sparkles, Diamond, ShieldCheck } from 'lucide-react';

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-main');
  const featured = [
    { name: 'Nizam Kundan Set', category: 'Necklaces', image: PlaceHolderImages.find(img => img.id === 'necklace-1') },
    { name: 'Royal Rajputana Band', category: 'Rings', image: PlaceHolderImages.find(img => img.id === 'ring-1') },
    { name: 'Heritage Filigree', category: 'Bracelets', image: PlaceHolderImages.find(img => img.id === 'bracelet-1') },
  ];

  return (
    <div className="space-y-40 pb-40">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {heroImg?.imageUrl && (
            <Image
              src={heroImg.imageUrl}
              alt="Heritage Indian Jewelry"
              fill
              className="object-cover opacity-20 grayscale-[20%]"
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center">
          <div className="max-w-4xl mx-auto space-y-12 animate-fade-up">
            <div className="space-y-2">
              <span className="text-primary uppercase tracking-[0.8em] text-[10px] font-bold block">Artisans Since 1995</span>
              <div className="w-16 h-[1px] bg-primary mx-auto opacity-40" />
            </div>
            
            <h1 className="font-headline text-6xl md:text-9xl leading-none text-foreground">
              Heritage <br />
              <span className="gold-text italic">Artistry</span>
            </h1>
            
            <p className="text-muted-foreground text-xs md:text-sm uppercase tracking-[0.4em] font-light max-w-xl mx-auto leading-loose italic">
              Preserving the grandeur of Indian royalty through centuries-old craftsmanship and rare gemstones.
            </p>

            <div className="flex flex-col sm:flex-row gap-8 justify-center pt-8">
              <Link 
                href="/catalog" 
                className="group flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] font-bold text-foreground border border-foreground/10 px-12 py-5 hover:bg-foreground hover:text-white transition-all bg-white/50 backdrop-blur-sm"
              >
                The Collection <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
              </Link>
              <Link 
                href="/bespoke" 
                className="group flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] font-bold text-primary border border-primary/10 px-12 py-5 hover:bg-primary hover:text-white transition-all bg-primary/5"
              >
                Bespoke Studio <Sparkles size={14} className="group-hover:rotate-12 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="max-w-5xl mx-auto px-6 text-center space-y-16">
        <div className="space-y-4">
          <h2 className="font-headline text-4xl md:text-6xl italic">The Chary <span className="gold-text">Philosophy</span></h2>
          <p className="text-muted-foreground text-xs uppercase tracking-[0.5em] font-bold">Tradition in every touch</p>
        </div>
        <p className="text-xl md:text-3xl font-headline leading-relaxed text-foreground/80 font-light italic max-w-4xl mx-auto">
          "Jewelry is not merely an accessory; it is a sacred archive of Indian culture, a tangible piece of history passed through generations."
        </p>
      </section>

      {/* Featured Collections */}
      <section className="max-w-7xl mx-auto px-6 space-y-24">
        <div className="flex justify-center">
          <div className="text-center space-y-4">
            <h2 className="font-headline text-3xl md:text-5xl uppercase tracking-widest">Masterpieces</h2>
            <div className="w-24 h-[1px] bg-primary mx-auto" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {featured.map((item, idx) => (
            <Link key={idx} href="/catalog" className="group space-y-8">
              <div className="relative aspect-[4/5] overflow-hidden bg-white border border-primary/10 p-4">
                <div className="relative w-full h-full overflow-hidden">
                  {item.image?.imageUrl && (
                    <Image 
                      src={item.image.imageUrl} 
                      alt={item.name} 
                      fill 
                      className="object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                </div>
              </div>
              <div className="text-center space-y-3">
                <span className="text-[9px] uppercase tracking-[0.5em] text-primary font-bold">{item.category}</span>
                <h3 className="font-headline text-3xl italic group-hover:text-primary transition-colors">{item.name}</h3>
                <div className="pt-2">
                  <span className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground font-bold border-b border-primary/20 pb-1 group-hover:border-primary transition-all">Explore Heritage</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-40 bg-white/40 border-y border-primary/10 Indian-pattern">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-24">
          <div className="text-center space-y-6 group">
            <div className="w-16 h-16 border border-primary/20 flex items-center justify-center mx-auto transition-all group-hover:rotate-45 bg-white">
              <Sparkles size={24} strokeWidth={1} className="text-primary" />
            </div>
            <h3 className="font-headline text-2xl uppercase tracking-widest italic">Kundan Art</h3>
            <p className="text-[11px] uppercase tracking-widest text-muted-foreground leading-loose">Centuries-old technique of setting gemstones in refined gold foil, preserved by our master artisans.</p>
          </div>
          <div className="text-center space-y-6 group">
            <div className="w-16 h-16 border border-primary/20 flex items-center justify-center mx-auto transition-all group-hover:rotate-45 bg-white">
              <Diamond size={24} strokeWidth={1} className="text-primary" />
            </div>
            <h3 className="font-headline text-2xl uppercase tracking-widest italic">Authentic Polki</h3>
            <p className="text-[11px] uppercase tracking-widest text-muted-foreground leading-loose">Uncut natural diamonds in their rawest beauty, reflecting the untouched majesty of Indian royalty.</p>
          </div>
          <div className="text-center space-y-6 group">
            <div className="w-16 h-16 border border-primary/20 flex items-center justify-center mx-auto transition-all group-hover:rotate-45 bg-white">
              <ShieldCheck size={24} strokeWidth={1} className="text-primary" />
            </div>
            <h3 className="font-headline text-2xl uppercase tracking-widest italic">Artisan Hallmarked</h3>
            <p className="text-[11px] uppercase tracking-widest text-muted-foreground leading-loose">Every piece carries our signature hallmark, ensuring purity, legacy, and lifetime craftsmanship.</p>
          </div>
        </div>
      </section>

      {/* Bespoke CTA */}
      <section className="max-w-6xl mx-auto px-6">
        <div className="relative p-20 md:p-32 text-center space-y-12 bg-white border border-primary/10 overflow-hidden shadow-sm">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          <h2 className="font-headline text-5xl md:text-8xl leading-tight italic">Your Vision, <br /><span className="gold-text">Our Legacy</span></h2>
          <p className="text-[10px] uppercase tracking-[0.5em] text-muted-foreground max-w-xl mx-auto font-bold leading-loose">
            Collaborate with our lead designers to create a one-of-a-kind Indian masterpiece.
          </p>
          <Link 
            href="/bespoke" 
            className="inline-block border border-primary text-primary px-20 py-6 text-[10px] uppercase tracking-[0.5em] font-bold hover:bg-primary hover:text-white transition-all active:scale-95 bg-transparent"
          >
            Initiate Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}