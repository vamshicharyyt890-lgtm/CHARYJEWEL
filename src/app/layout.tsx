import type {Metadata} from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase';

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen flex flex-col bg-white">
        <FirebaseClientProvider>
          <Navbar />
          <main className="flex-grow pt-20">
            {children}
          </main>
          <footer id="footer" className="border-t border-border py-16 px-6 bg-slate-50">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
              <div className="space-y-6">
                <h2 className="font-headline text-2xl gold-text tracking-widest text-primary">CHARY JEWELLERS</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Crafting moments of timeless elegance since 1995. Luxury redefined through architectural precision and premium gemstones.
                </p>
              </div>
              <div>
                <h3 className="font-headline text-lg mb-4 text-primary">Collections</h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="hover:text-primary cursor-pointer transition-colors">Bespoke Designs</li>
                  <li className="hover:text-primary cursor-pointer transition-colors">Wedding Gallery</li>
                  <li className="hover:text-primary cursor-pointer transition-colors">Heritage Collection</li>
                  <li className="hover:text-primary cursor-pointer transition-colors">Modern Minimalist</li>
                </ul>
              </div>
              <div>
                <h3 className="font-headline text-lg mb-4 text-primary">Customer Care</h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="hover:text-primary cursor-pointer transition-colors">Shipping & Returns</li>
                  <li className="hover:text-primary cursor-pointer transition-colors">Jewelry Care</li>
                  <li className="hover:text-primary cursor-pointer transition-colors">Ring Sizing</li>
                  <li className="hover:text-primary cursor-pointer transition-colors">Contact Us</li>
                </ul>
              </div>
              <div>
                <h3 className="font-headline text-lg mb-4 text-primary">Newsletter</h3>
                <p className="text-sm text-muted-foreground mb-4">Subscribe to receive exclusive collection updates.</p>
                <div className="flex flex-col gap-2">
                  <input type="email" placeholder="Your email" className="bg-white border border-border p-3 text-sm w-full rounded-md focus:outline-none focus:ring-1 focus:ring-primary" />
                  <button className="bg-primary text-primary-foreground px-4 py-3 text-xs uppercase tracking-widest font-bold rounded-md hover:opacity-90 transition-opacity">Join</button>
                </div>
              </div>
            </div>
            <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center text-[10px] text-muted-foreground tracking-widest">
              <p>© 2024 CHARY JEWELLERS. ALL RIGHTS RESERVED.</p>
              <div className="flex gap-6 mt-4 md:mt-0 uppercase">
                <span className="hover:text-primary cursor-pointer">Privacy Policy</span>
                <span className="hover:text-primary cursor-pointer">Terms of Service</span>
              </div>
            </div>
          </footer>
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
