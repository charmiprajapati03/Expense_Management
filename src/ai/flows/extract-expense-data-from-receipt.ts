'use server';
/**
 * @fileOverview Extracts expense data from a receipt image using OCR.
 *
 * - extractExpenseData - A function that handles the expense data extraction process.
 * - ExtractExpenseDataInput - The input type for the extractExpenseData function.
 * - ExtractExpenseDataOutput - The return type for the extractExpenseData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractExpenseDataInputSchema = z.object({
  receiptDataUri: z
    .string()
    .describe(
      "A receipt image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ExtractExpenseDataInput = z.infer<typeof ExtractExpenseDataInputSchema>;

const ExtractExpenseDataOutputSchema = z.object({
  amount: z.number().describe('The total amount on the receipt.'),
  date: z.string().describe('The date on the receipt (YYYY-MM-DD).'),
  merchantName: z.string().describe('The name of the merchant on the receipt.'),
});
export type ExtractExpenseDataOutput = z.infer<typeof ExtractExpenseDataOutputSchema>;

export async function extractExpenseData(input: ExtractExpenseDataInput): Promise<ExtractExpenseDataOutput> {
  return extractExpenseDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractExpenseDataPrompt',
  input: {schema: ExtractExpenseDataInputSchema},
  output: {schema: ExtractExpenseDataOutputSchema},
  prompt: `You are an expert at extracting data from receipts.

  Extract the following information from the receipt image:
  - Total amount
  - Date
  - Merchant name

  Return the data in JSON format.

  Receipt Image: {{media url=receiptDataUri}}`,
});

const extractExpenseDataFlow = ai.defineFlow(
  {
    name: 'extractExpenseDataFlow',
    inputSchema: ExtractExpenseDataInputSchema,
    outputSchema: ExtractExpenseDataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
