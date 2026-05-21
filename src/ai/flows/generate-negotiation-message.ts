'use server';
/**
 * @fileOverview A Genkit flow for generating professional negotiation messages for sellers.
 *
 * - generateNegotiationMessage - A function that handles the generation of negotiation messages.
 * - GenerateNegotiationMessageInput - The input type for the generateNegotiationMessage function.
 * - GenerateNegotiationMessageOutput - The return type for the generateNegotiationMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateNegotiationMessageInputSchema = z.object({
  productDetails: z
    .string()
    .describe('Detailed information about the product, including its name, price, and features.'),
  customerInquiry: z
    .string()
    .describe("The customer's original inquiry or question about the product."),
});
export type GenerateNegotiationMessageInput = z.infer<
  typeof GenerateNegotiationMessageInputSchema
>;

const GenerateNegotiationMessageOutputSchema = z.object({
  negotiationMessage: z
    .string()
    .describe('A professional, pre-filled negotiation message for WhatsApp.'),
});
export type GenerateNegotiationMessageOutput = z.infer<
  typeof GenerateNegotiationMessageOutputSchema
>;

export async function generateNegotiationMessage(
  input: GenerateNegotiationMessageInput
): Promise<GenerateNegotiationMessageOutput> {
  return generateNegotiationMessageFlow(input);
}

const generateNegotiationMessagePrompt = ai.definePrompt({
  name: 'generateNegotiationMessagePrompt',
  input: {schema: GenerateNegotiationMessageInputSchema},
  output: {schema: GenerateNegotiationMessageOutputSchema},
  prompt: `You are a professional sales associate for a luxury jewelry brand called CHARY JEWELLERS.
Your goal is to assist sellers in generating polite, professional, and pre-filled negotiation messages for WhatsApp.
The message should address the customer's inquiry and be ready for the seller to send directly.

Product Details:
{{{productDetails}}}

Customer Inquiry:
{{{customerInquiry}}}

Based on the above information, generate a professional negotiation message. Focus on maintaining a premium and elegant tone.
`,
});

const generateNegotiationMessageFlow = ai.defineFlow(
  {
    name: 'generateNegotiationMessageFlow',
    inputSchema: GenerateNegotiationMessageInputSchema,
    outputSchema: GenerateNegotiationMessageOutputSchema,
  },
  async input => {
    const {output} = await generateNegotiationMessagePrompt(input);
    return output!;
  }
);
