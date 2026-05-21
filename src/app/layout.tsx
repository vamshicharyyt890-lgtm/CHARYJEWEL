import type {Metadata} from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase';

export const metadata: Metadata = {
  title: 'CHARY JEWELLERS | Heritage Indian Luxury',
  description: 'Exquisite Indian jewelry crafted with centuries of tradition. Bespoke Kundan, Polki, and Temple designs for the modern royalty.',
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
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Poppins:wght@200;300;400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen flex flex-col bg-background">
        <FirebaseClientProvider>
          <Navbar />
          <main className="flex-grow pt-24">
            {children}
          </main>
          <footer id="footer" className="border-t border-primary/10 py-20 px-6 bg-white">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
              <div className="space-y-6">
                <h2 className="font-headline text-3xl gold-text tracking-widest">CHARY</h2>
                <p className="text-xs text-muted-foreground leading-relaxed uppercase tracking-widest">
                  Preserving the grandeur of Indian artistry since 1995. Every piece is a testament to our royal heritage and architectural precision.
                </p>
              </div>
              <div>
                <h3 className="font-headline text-lg mb-6 text-primary italic">The Vault</h3>
                <ul className="space-y-4 text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-bold">
                  <li className="hover:text-primary cursor-pointer transition-colors">Bespoke Kundan</li>
                  <li className="hover:text-primary cursor-pointer transition-colors">Temple Collection</li>
                  <li className="hover:text-primary cursor-pointer transition-colors">Bridal Heritage</li>
                  <li className="hover:text-primary cursor-pointer transition-colors">Modern Polki</li>
                </ul>
              </div>
              <div>
                <h3 className="font-headline text-lg mb-6 text-primary italic">Services</h3>
                <ul className="space-y-4 text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-bold">
                  <li className="hover:text-primary cursor-pointer transition-colors">Private Viewing</li>
                  <li className="hover:text-primary cursor-pointer transition-colors">Gold Exchange</li>
                  <li className="hover:text-primary cursor-pointer transition-colors">Global Insured Shipping</li>
                  <li className="hover:text-primary cursor-pointer transition-colors">Contact Artisan</li>
                </ul>
              </div>
              <div className="space-y-6">
                <h3 className="Indian-headline text-lg text-primary italic">Newsletter</h3>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Stay informed about the next masterpiece.</p>
                <div className="flex flex-col gap-3">
                  <input type="email" placeholder="EMAIL ADDRESS" className="bg-transparent border-b border-primary/20 py-2 text-[10px] tracking-widest focus:outline-none focus:border-primary transition-colors" />
                  <button className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary text-left hover:translate-x-2 transition-transform">Subscribe →</button>
                </div>
              </div>
            </div>
            <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-primary/5 flex flex-col md:flex-row justify-between items-center text-[9px] text-muted-foreground tracking-[0.4em] uppercase font-bold">
              <p>© 2024 CHARY JEWELLERS. REGISTERED TRADEMARK.</p>
              <div className="flex gap-10 mt-6 md:mt-0">
                <span className="hover:text-primary cursor-pointer transition-colors">Privacy</span>
                <span className="hover:text-primary cursor-pointer transition-colors">Terms</span>
              </div>
            </div>
          </footer>
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}