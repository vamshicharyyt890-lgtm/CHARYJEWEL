
"use client";

import { useState } from 'react';
import { MessageCircle, Loader2 } from 'lucide-react';
import { generateNegotiationMessage } from '@/ai/flows/generate-negotiation-message';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';

interface WhatsAppNegotiationButtonProps {
  productName: string;
  productDetails: string;
}

export function WhatsAppNegotiationButton({ productName, productDetails }: WhatsAppNegotiationButtonProps) {
  const [loading, setLoading] = useState(false);

  const handleNegotiate = async () => {
    setLoading(true);
    try {
      const result = await generateNegotiationMessage({
        productDetails: `${productName} (${productDetails})`,
        customerInquiry: `I am interested in the ${productName}. Can we discuss the pricing and availability?`,
      });

      const message = encodeURIComponent(result.negotiationMessage);
      const phone = "1234567890"; // In a real app, this would be the seller's verified number
      window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
      
      toast({
        title: "Negotiation Started",
        description: "Your personalized message has been generated for WhatsApp.",
      });
    } catch (error) {
      console.error("Negotiation error:", error);
      toast({
        title: "Connection Error",
        description: "Failed to generate negotiation message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button 
      onClick={handleNegotiate}
      disabled={loading}
      className="bg-[#25D366] hover:bg-[#128C7E] text-white border-none px-8 py-6 rounded-none text-xs uppercase tracking-widest font-bold flex items-center gap-3 transition-all active:scale-95"
    >
      {loading ? <Loader2 className="animate-spin" size={16} /> : <MessageCircle size={16} />}
      {loading ? 'Preparing...' : 'Negotiate via WhatsApp'}
    </Button>
  );
}
