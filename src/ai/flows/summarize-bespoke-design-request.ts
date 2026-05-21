'use server';
/**
 * @fileOverview This file provides a Genkit flow to summarize bespoke jewelry design requests.
 *
 * - summarizeBespokeDesignRequest - A function that summarizes a bespoke design request.
 * - SummarizeBespokeDesignRequestInput - The input type for the summarizeBespokeDesignRequest function.
 * - SummarizeBespokeDesignRequestOutput - The return type for the summarizeBespokeDesignRequest function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeBespokeDesignRequestInputSchema = z.object({
  description: z
    .string()
    .describe(
      'A detailed description of the customer\'s bespoke jewelry design request, including preferences, materials, and desired style.'
    ),
  inspirationImages: z
    .array(z.string())
    .describe(
      "An array of inspiration images, each as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."