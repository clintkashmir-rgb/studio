'use server';
/**
 * @fileOverview A Genkit flow for validating invoice entries using AI.
 *
 * - invoiceDataValidationAssistant - A function that handles the AI-powered invoice data validation process.
 * - InvoiceDataValidationAssistantInput - The input type for the invoiceDataValidationAssistant function.
 * - InvoiceDataValidationAssistantOutput - The return type for the invoiceDataValidationAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InvoiceItemInputSchema = z.object({
  itemCode: z.string().describe("The unique code for the inventory item."),
  thickness: z.string().describe("The thickness of the aluminum item."),
  eighteenFeetColumnValue: z.number().describe("The numeric value for the '18 Feet Column' for this item, used as a length or quantity multiplier in calculations."),
  quantity: z.number().describe("The quantity of the item."),
  discount: z.number().describe("The discount amount for this specific line item."),
  rate: z.number().describe("The rate per unit/foot for this item. This value is internal, crucial for calculations, but should be hidden from the main screen view."),
  amount: z.number().describe("The calculated final amount for this line item after applying rate, quantity, and discount."),
});
export type InvoiceItemInput = z.infer<typeof InvoiceItemInputSchema>;

const InvoiceDataValidationAssistantInputSchema = z.object({
  invoiceNumber: z.string().describe("The unique invoice number."),
  items: z.array(InvoiceItemInputSchema).describe("A list of all items included in the invoice."),
  subtotal: z.number().describe("The sum of (rate * eighteenFeetColumnValue * quantity) for all items, before any line item discounts."),
  discountTotal: z.number().describe("The sum of discount amounts for all line items."),
  grossAmount: z.number().describe("The final gross amount of the invoice, calculated as subtotal - discountTotal."),
});
export type InvoiceDataValidationAssistantInput = z.infer<typeof InvoiceDataValidationAssistantInputSchema>;

const InvoiceDataValidationAssistantOutputSchema = z.object({
  isValid: z.boolean().describe("True if the invoice data passes all validation checks, false otherwise."),
  feedback: z.string().describe("A summary message about the validation result, including errors or confirmation of validity. If valid, it should highlight the gross amount."),
  errors: z.array(z.object({
    field: z.string().describe("The field or calculation that has an error (e.g., 'item[0].amount', 'subtotal', 'grossAmount')."),
    message: z.string().describe("A detailed description of the error.")
  })).optional().describe("A list of specific errors found, present only if isValid is false."),
});
export type InvoiceDataValidationAssistantOutput = z.infer<typeof InvoiceDataValidationAssistantOutputSchema>;

export async function invoiceDataValidationAssistant(input: InvoiceDataValidationAssistantInput): Promise<InvoiceDataValidationAssistantOutput> {
  return invoiceDataValidationAssistantFlow(input);
}

const invoiceValidationPrompt = ai.definePrompt({
  name: 'invoiceValidationPrompt',
  input: { schema: InvoiceDataValidationAssistantInputSchema },
  output: { schema: InvoiceDataValidationAssistantOutputSchema },
  prompt: `You are an Invoice Data Validation Assistant. Your primary goal is to meticulously check the provided invoice data for accuracy and compliance with specific business rules for calculations.\n\nHere are the critical business rules for calculation that you must apply:\n1.  **Line Item Base Amount**: For each item, the base amount before discount is calculated as: \`(item.rate * item.eighteenFeetColumnValue * item.quantity)\`.\n2.  **Line Item Final Amount**: For each item, the final \`item.amount\` after discount is calculated as: \`Line Item Base Amount - item.discount\`.\n3.  **Subtotal**: The overall invoice \`subtotal\` is the sum of all calculated \`Line Item Base Amount\` for all items.\n4.  **Discount Total**: The overall invoice \`discountTotal\` is the sum of all \`item.discount\` amounts for all items.\n5.  **Gross Amount**: The overall invoice \`grossAmount\` is calculated as: \`subtotal - discountTotal\`.\n\nYou will receive the complete invoice data, including the calculated line item amounts, subtotal, discount total, and gross amount. Your task is to **re-calculate** these values based on the rules above and compare them to the values provided in the input.\n\nIf any of the provided calculated values (item.amount, subtotal, discountTotal, grossAmount) deviate from your re-calculation by more than a small tolerance (e.g., 0.01 due to floating point arithmetic), consider it an error.\n\nIf any calculation is incorrect, set \`isValid\` to \`false\`, provide a concise summary of the issues in \`feedback\`, and list each specific error in the \`errors\` array. For each error, include the \`field\` (e.g., 'item[0].amount', 'subtotal', 'grossAmount') and a descriptive \`message\` stating the expected vs. actual value and the rule violated.\n\nIf all calculations are correct according to your re-calculation, set \`isValid\` to \`true\`, and provide a concise success message in the \`feedback\` field. The feedback should clearly state that the invoice is valid and highlight the final gross amount.\n\nInvoice Data to Validate:\nInvoice Number: {{{invoiceNumber}}}\nItems:\n{{#each items}}\n  - Item Code: {{{itemCode}}}\n    Thickness: {{{thickness}}}\n    18 Feet Column Value: {{{eighteenFeetColumnValue}}}\n    Quantity: {{{quantity}}}\n    Rate: {{{rate}}}\n    Discount: {{{discount}}}\n    Amount: {{{amount}}}\n{{/each}}\nSubtotal: {{{subtotal}}}\nDiscount Total: {{{discountTotal}}}\nGross Amount: {{{grossAmount}}}\n`,
});

const invoiceDataValidationAssistantFlow = ai.defineFlow(
  {
    name: 'invoiceDataValidationAssistantFlow',
    inputSchema: InvoiceDataValidationAssistantInputSchema,
    outputSchema: InvoiceDataValidationAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await invoiceValidationPrompt(input);
    return output!;
  }
);