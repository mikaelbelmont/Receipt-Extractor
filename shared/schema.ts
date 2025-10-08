import { z } from "zod";

export const receiptProductSchema = z.object({
  name: z.string(),
  price: z.string(),
});

export const receiptDataSchema = z.object({
  institutionName: z.string(),
  date: z.string(),
  products: z.array(receiptProductSchema),
  total: z.string(),
});

export type ReceiptProduct = z.infer<typeof receiptProductSchema>;
export type ReceiptData = z.infer<typeof receiptDataSchema>;
