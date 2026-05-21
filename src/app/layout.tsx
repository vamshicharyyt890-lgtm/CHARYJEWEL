
import type {Metadata} from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'CHARY JEWELLERS | Premium Luxury Jewelry',
  description: 'Exquisite jewelry collection for the sophisticated individual. Bespoke designs, premium craftsmanship, and luxury aesthetic.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <footer className="border-t border-border py-12 px-6 bg-background">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="space-y-4">
              <h2 className="font-headline text-2xl gold-text tracking-widest">CHARY JEWELLERS</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Crafting moments of timeless elegance since 1995. Luxury redefined through architectural precision and premium gemstones.
              </p>
            </div>
            <div>
              <h3 className="font-headline text-lg mb-4 text-primary">Collections</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Bespoke Designs</li>
                <li>Wedding Gallery</li>
                <li>Heritage Collection</li>
                <li>Modern Minimalist</li>
              </ul>
            </div>
            <div>
              <h3 className="font-headline text-lg mb-4 text-primary">Customer Care</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Shipping & Returns</li>
                <li>Jewelry Care</li>
                <li>Ring Sizing</li>
                <li>Contact Us</li>
              </ul>
            </div>
            <div>
              <h3 className="font-headline text-lg mb-4 text-primary">Newsletter</h3>
              <p className="text-sm text-muted-foreground mb-4">Subscribe to receive exclusive collection updates.</p>
              <div className="flex gap-2">
                <input type="email" placeholder="Your email" className="bg-muted border-none p-2 text-sm w-full" />
                <button className="bg-primary text-primary-foreground px-4 py-2 text-xs uppercase tracking-widest font-bold">Join</button>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground">
            <p>© 2024 CHARY JEWELLERS. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-6 mt-4 md:mt-0 uppercase tracking-widest">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </footer>
        <Toaster />
      </body>
    </html>
  );
}
