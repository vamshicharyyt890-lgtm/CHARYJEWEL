"use client";

import { useState } from 'react';
import { useFirestore, useUser } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';
import { ShieldCheck, Plus, Image as ImageIcon, AlertCircle, LayoutDashboard } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

export default function AdminDashboard() {
  const { user } = useUser();
  const db = useFirestore();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!db) return;

    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    const productData = {
      name: formData.get('name') as string,
      category: formData.get('category') as string,
      price: Number(formData.get('price')),
      metal: formData.get('metal') as string,
      weight: formData.get('weight') as string,
      stone: formData.get('stone') as string,
      shortDesc: formData.get('shortDesc') as string,
      description: formData.get('description') as string,
      mainImageUrl: formData.get('mainImageUrl') as string,
      additionalImages: (formData.get('additionalImages') as string).split(',').map(s => s.trim()).filter(Boolean),
      createdAt: serverTimestamp(),
    };

    addDoc(collection(db, 'products'), productData)
      .then(() => {
        toast({
          title: "Success",
          description: "Masterpiece recorded in the vault.",
        });
        (e.target as HTMLFormElement).reset();
      })
      .catch(async (err) => {
        const permissionError = new FirestorePermissionError({
          path: 'products',
          operation: 'create',
          requestResourceData: productData,
        });
        errorEmitter.emit('permission-error', permissionError);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-20 space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b pb-12">
        <div className="space-y-2">
          <div className="flex items-center gap-3 text-primary">
            <ShieldCheck size={24} />
            <span className="uppercase tracking-[0.4em] text-[10px] font-bold">Owner Authorization Active</span>
          </div>
          <h1 className="font-headline text-5xl">Design <span className="italic gold-text">Vault</span></h1>
          <p className="text-muted-foreground text-xs uppercase tracking-widest">Global Inventory Management</p>
        </div>
        <div className="bg-muted p-6 rounded-2xl flex items-center gap-6">
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-primary border border-primary/10">
            <LayoutDashboard size={20} />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Active Session</p>
            <p className="text-sm font-medium">{user?.email || 'Authorized Owner'}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-8 bg-white p-10 border border-border rounded-3xl luxury-shadow">
            <div className="flex items-center gap-2 text-primary border-b pb-6">
              <Plus size={20} />
              <h2 className="font-headline text-2xl italic">Record New Design</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <Label className="text-[10px] uppercase tracking-[0.2em] font-bold">Piece Name</Label>
                <Input name="name" required placeholder="e.g. Royal Nizam Kundan Set" className="bg-slate-50/50" />
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] uppercase tracking-[0.2em] font-bold">Collection</Label>
                <Select name="category" defaultValue="Necklaces">
                  <SelectTrigger className="bg-slate-50/50">
                    <SelectValue placeholder="Select Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Rings">Rings</SelectItem>
                    <SelectItem value="Necklaces">Necklaces</SelectItem>
                    <SelectItem value="Bracelets">Bracelets</SelectItem>
                    <SelectItem value="Earrings">Earrings</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] uppercase tracking-[0.2em] font-bold">Valuation (USD)</Label>
                <Input name="price" type="number" required placeholder="15000" className="bg-slate-50/50" />
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] uppercase tracking-[0.2em] font-bold">Composition</Label>
                <Input name="metal" placeholder="e.g. 22K Yellow Gold" className="bg-slate-50/50" />
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] uppercase tracking-[0.2em] font-bold">Total Weight</Label>
                <Input name="weight" placeholder="e.g. 45.5g" className="bg-slate-50/50" />
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] uppercase tracking-[0.2em] font-bold">Gemstone Details</Label>
                <Input name="stone" placeholder="e.g. Burmese Rubies & Uncut Diamonds" className="bg-slate-50/50" />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] uppercase tracking-[0.2em] font-bold flex items-center gap-2">
                Primary Master Image URL <ImageIcon size={12} className="text-muted-foreground" />
              </Label>
              <Input name="mainImageUrl" required placeholder="/images/neck-01.jpg" className="bg-slate-50/50" />
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] uppercase tracking-[0.2em] font-bold">Short Catchphrase</Label>
              <Input name="shortDesc" required placeholder="A timeless masterpiece for royal celebrations." className="bg-slate-50/50" />
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] uppercase tracking-[0.2em] font-bold">Additional Angle Images (Comma Separated)</Label>
              <Textarea name="additionalImages" placeholder="/images/side-view.jpg, /images/detail.jpg" className="bg-slate-50/50 min-h-[80px]" />
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] uppercase tracking-[0.2em] font-bold">Historical & Craft Storytelling</Label>
              <Textarea name="description" required placeholder="Describe the heritage, the craftsmanship, and the soul of the piece..." className="bg-slate-50/50 min-h-[150px]" />
            </div>

            <Button 
              type="submit" 
              disabled={loading}
              className="w-full py-8 rounded-2xl uppercase tracking-[0.3em] font-bold text-xs"
            >
              {loading ? "Authenticating Data..." : "Publish to Gallery"}
            </Button>
          </form>
        </div>

        <div className="space-y-8">
          <Alert className="bg-primary/5 border-primary/20 rounded-3xl p-8">
            <AlertCircle className="h-4 w-4 text-primary" />
            <AlertTitle className="text-xs font-bold uppercase tracking-widest text-primary mb-4">Owner's Guidance</AlertTitle>
            <AlertDescription className="text-xs text-muted-foreground leading-relaxed space-y-4">
              <p>For GitHub-hosted images, please upload to your <code className="bg-white px-1">public/images/</code> directory.</p>
              <p>Reference them as: <br /> <code className="bg-white px-1 block mt-2 p-2 rounded">/images/filename.jpg</code></p>
              <p>The system will automatically cache these assets for high-performance delivery.</p>
            </AlertDescription>
          </Alert>

          <div className="bg-foreground text-white p-10 rounded-3xl space-y-6">
            <h3 className="font-headline text-2xl">Vault Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between border-b border-white/10 pb-4">
                <span className="text-[10px] uppercase tracking-widest text-white/60">Total Designs</span>
                <span className="text-sm font-bold">Active Collection</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-4">
                <span className="text-[10px] uppercase tracking-widest text-white/60">Global Reach</span>
                <span className="text-sm font-bold">42 Countries</span>
              </div>
            </div>
            <p className="text-[9px] uppercase tracking-[0.4em] text-white/40 italic">Last vault access: Just now</p>
          </div>
        </div>
      </div>
    </div>
  );
}