import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function extractReceiptData(base64Image: string, mimeType: string): Promise<{
  institutionName: string;
  date: string;
  products: Array<{ name: string; price: string }>;
  total: string;
}> {
  try {
    const visionResponse = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: `You are an expert at extracting structured data from receipt and invoice images. 
Analyze the image and extract the following information in JSON format:
- institutionName: The name of the business/store
- date: The transaction date in YYYY-MM-DD format
- products: An array of objects with "name" and "price" (include currency symbol)
- total: The total amount (include currency symbol)

If any information is unclear or missing, make your best educated guess based on what's visible.
Respond ONLY with valid JSON in this exact format:
{
  "institutionName": "string",
  "date": "YYYY-MM-DD",
  "products": [{"name": "string", "price": "string"}],
  "total": "string"
}`,
        },
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Please extract the receipt information from this image.",
            },
            {
              type: "image_url",
              image_url: {
                url: `data:${mimeType};base64,${base64Image}`,
              },
            },
          ],
        },
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 2048,
    });

    if (!visionResponse.choices?.[0]?.message?.content) {
      throw new Error("No response content from OpenAI");
    }

    const result = JSON.parse(visionResponse.choices[0].message.content);
    
    if (!result.institutionName || !result.date || !result.products || !result.total) {
      throw new Error("Incomplete data extracted from receipt");
    }

    return result;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to extract receipt data: ${error.message}`);
    }
    throw new Error("Failed to extract receipt data: Unknown error");
  }
}
