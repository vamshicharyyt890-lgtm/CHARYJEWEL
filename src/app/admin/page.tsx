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
import { ShieldCheck, Plus, Image as ImageIcon, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function AdminDashboard() {
  const { user } = useUser();
  const db = useFirestore();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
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

    try {
      await addDoc(collection(db, 'products'), productData);
      toast({
        title: "Success",
        description: "New design added to the vault.",
      });
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to save design. Check permissions.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-20 space-y-12">
      <div className="flex items-center justify-between border-b pb-8">
        <div className="space-y-1">
          <h1 className="font-headline text-4xl flex items-center gap-3">
            <ShieldCheck className="text-primary" /> Owner Vault
          </h1>
          <p className="text-muted-foreground text-xs uppercase tracking-widest">Manage your masterworks</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Admin Session</p>
          <p className="text-sm font-medium">{user?.email || 'Authorized Owner'}</p>
        </div>
      </div>

      <Alert className="bg-primary/5 border-primary/20 rounded-none">
        <AlertCircle className="h-4 w-4 text-primary" />
        <AlertTitle className="text-xs font-bold uppercase tracking-widest text-primary">Storage Tip</AlertTitle>
        <AlertDescription className="text-xs text-muted-foreground mt-1">
          You can use external URLs or local paths. If you upload images to <code className="bg-white px-1">public/images/</code> in your GitHub repo, reference them as <code className="bg-white px-1">/images/filename.jpg</code>.
        </AlertDescription>
      </Alert>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white p-10 border border-border/50 rounded-none shadow-sm">
        <div className="md:col-span-2 flex items-center gap-2 text-primary border-b pb-4 mb-2">
          <Plus size={18} />
          <h2 className="font-headline text-2xl italic">Add New Design</h2>
        </div>

        <div className="space-y-2">
          <Label className="text-[10px] uppercase tracking-widest">Piece Name</Label>
          <Input name="name" required placeholder="e.g. Royal Nizam Kundan Set" className="bg-white rounded-none" />
        </div>

        <div className="space-y-2">
          <Label className="text-[10px] uppercase tracking-widest">Category</Label>
          <Select name="category" defaultValue="Necklaces">
            <SelectTrigger className="bg-white rounded-none">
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
          <Label className="text-[10px] uppercase tracking-widest">Price (USD)</Label>
          <Input name="price" type="number" required placeholder="15000" className="bg-white rounded-none" />
        </div>

        <div className="space-y-2">
          <Label className="text-[10px] uppercase tracking-widest">Base Metal</Label>
          <Input name="metal" placeholder="e.g. 22K Yellow Gold" className="bg-white rounded-none" />
        </div>

        <div className="space-y-2">
          <Label className="text-[10px] uppercase tracking-widest">Total Weight</Label>
          <Input name="weight" placeholder="e.g. 45.5g" className="bg-white rounded-none" />
        </div>

        <div className="space-y-2">
          <Label className="text-[10px] uppercase tracking-widest">Gemstone Info</Label>
          <Input name="stone" placeholder="e.g. Burmese Rubies & Uncut Diamonds" className="bg-white rounded-none" />
        </div>

        <div className="md:col-span-2 space-y-2">
          <Label className="text-[10px] uppercase tracking-widest flex items-center gap-2">
            Main Image URL <ImageIcon size={12} className="text-muted-foreground" />
          </Label>
          <Input name="mainImageUrl" required placeholder="/images/neck-01.jpg or https://..." className="bg-white rounded-none" />
        </div>

        <div className="md:col-span-2 space-y-2">
          <Label className="text-[10px] uppercase tracking-widest">Short Catchphrase</Label>
          <Input name="shortDesc" required placeholder="A timeless masterpiece for royal celebrations." className="bg-white rounded-none" />
        </div>

        <div className="md:col-span-2 space-y-2">
          <Label className="text-[10px] uppercase tracking-widest">Additional Images (Comma Separated)</Label>
          <Textarea name="additionalImages" placeholder="/images/side-view.jpg, /images/detail.jpg" className="bg-white rounded-none min-h-[60px]" />
        </div>

        <div className="md:col-span-2 space-y-2">
          <Label className="text-[10px] uppercase tracking-widest">Full Storytelling Description</Label>
          <Textarea name="description" required placeholder="Describe the heritage, the craftsmanship, and the soul of the piece..." className="bg-white rounded-none min-h-[150px]" />
        </div>

        <div className="md:col-span-2 pt-6">
          <Button 
            type="submit" 
            disabled={loading}
            className="w-full bg-foreground text-white py-8 rounded-none uppercase tracking-[0.3em] font-bold text-xs transition-all hover:bg-primary"
          >
            {loading ? "Securing to Vault..." : "Publish Design"}
          </Button>
        </div>
      </form>
    </div>
  );
}