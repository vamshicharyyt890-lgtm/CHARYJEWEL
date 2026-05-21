
"use client";

import { useState } from 'react';
import { Upload, Camera, Send, Sparkles, Diamond, PenTool } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';

export default function BespokePage() {
  const [loading, setLoading] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Request Received",
        description: "Our master designers will review your request and contact you within 24 hours.",
      });
      (e.target as HTMLFormElement).reset();
      setFiles([]);
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Left Side: Info */}
        <div className="space-y-12">
          <div className="space-y-6">
            <span className="text-primary uppercase tracking-[0.4em] text-xs font-bold flex items-center gap-3">
              <Sparkles size={14} /> Bespoke Studio
            </span>
            <h1 className="font-headline text-6xl leading-tight">Craft Your <br /><span className="gold-text italic">Masterpiece</span></h1>
            <p className="text-muted-foreground text-lg font-light leading-relaxed max-w-md">
              From initial sketch to final polish, our bespoke service offers an unparalleled journey into the heart of high jewelry.
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex gap-6 items-start">
              <div className="mt-1 p-3 border border-primary/20 text-primary">
                <PenTool size={20} strokeWidth={1} />
              </div>
              <div className="space-y-1">
                <h3 className="font-headline text-xl">Consultation</h3>
                <p className="text-sm text-muted-foreground">Work directly with our lead designers to visualize your dream piece.</p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <div className="mt-1 p-3 border border-primary/20 text-primary">
                <Diamond size={20} strokeWidth={1} />
              </div>
              <div className="space-y-1">
                <h3 className="font-headline text-xl">Material Selection</h3>
                <p className="text-sm text-muted-foreground">Select from our private reserve of conflict-free diamonds and rare gemstones.</p>
              </div>
            </div>
          </div>

          <div className="p-8 border border-white/5 glass-card bg-primary/5">
            <h4 className="font-headline text-lg mb-2">Private Viewing</h4>
            <p className="text-sm text-muted-foreground">Interested in a physical viewing? Visit our flagship studio in London for a private session.</p>
            <button className="text-xs uppercase tracking-widest font-bold text-primary mt-4 hover:underline">Schedule Visit</button>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="bg-card/40 border border-white/10 p-10 md:p-12 space-y-10 animate-in fade-in slide-in-from-right-8 duration-700">
          <div className="space-y-2">
            <h2 className="font-headline text-3xl italic">Tell us your vision</h2>
            <p className="text-sm text-muted-foreground">Provide as much detail as possible for an accurate quote.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-[10px] uppercase tracking-widest text-muted-foreground">Full Name</Label>
                <Input required className="bg-transparent border-white/10 rounded-none focus:border-primary" placeholder="Jane Doe" />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] uppercase tracking-widest text-muted-foreground">Email Address</Label>
                <Input required type="email" className="bg-transparent border-white/10 rounded-none focus:border-primary" placeholder="jane@example.com" />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] uppercase tracking-widest text-muted-foreground">Project Budget (USD)</Label>
              <Input required type="number" className="bg-transparent border-white/10 rounded-none focus:border-primary" placeholder="e.g. 5000" />
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] uppercase tracking-widest text-muted-foreground">Design Description</Label>
              <Textarea required className="bg-transparent border-white/10 rounded-none focus:border-primary min-h-[120px]" placeholder="Describe the style, materials, stones, and story behind the piece..." />
            </div>

            <div className="space-y-4">
              <Label className="text-[10px] uppercase tracking-widest text-muted-foreground">Inspiration Images</Label>
              <div 
                className="border border-dashed border-white/10 p-10 flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-primary/50 transition-colors"
                onClick={() => document.getElementById('file-upload')?.click()}
              >
                <Upload className="text-muted-foreground" size={24} />
                <span className="text-xs text-muted-foreground uppercase tracking-widest">Click to upload images</span>
                <input 
                  id="file-upload" 
                  type="file" 
                  multiple 
                  className="hidden" 
                  onChange={(e) => setFiles(Array.from(e.target.files || []))}
                />
              </div>
              {files.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {files.map((file, i) => (
                    <div key={i} className="px-3 py-1 bg-primary/10 text-[10px] uppercase tracking-widest text-primary border border-primary/20 flex items-center gap-2">
                      {file.name}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Button 
              type="submit" 
              disabled={loading}
              className="w-full bg-primary text-primary-foreground py-8 rounded-none uppercase tracking-[0.2em] font-bold text-sm transition-all hover:bg-white hover:text-black"
            >
              {loading ? "Transmitting Vision..." : "Submit Design Request"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
