import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { extractReceiptData } from "./lib/openai";
import { receiptDataSchema } from "@shared/schema";
import { ZodError } from "zod";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_MIMETYPES = ['image/jpeg', 'image/jpg', 'image/png'];

const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE },
  fileFilter: (req: any, file: any, cb: any) => {
    if (ALLOWED_MIMETYPES.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only JPG, JPEG, and PNG are allowed.'));
    }
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/extract-receipt", (req, res, next) => {
    upload.single("image")(req, res, (err: any) => {
      if (err) {
        if (err instanceof multer.MulterError) {
          if (err.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({ error: 'File size exceeds 10MB limit' });
          }
          return res.status(400).json({ error: `Upload error: ${err.message}` });
        }
        if (err.message.includes('Invalid file type')) {
          return res.status(400).json({ error: err.message });
        }
        return res.status(500).json({ error: 'File upload failed' });
      }
      next();
    });
  }, async (req: any, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No image file provided" });
      }

      const base64Image = req.file.buffer.toString("base64");
      const mimeType = req.file.mimetype;
      
      const extractedData = await extractReceiptData(base64Image, mimeType);
      
      const validatedData = receiptDataSchema.parse(extractedData);
      
      res.json(validatedData);
    } catch (error) {
      console.error("Error extracting receipt data:", error);
      
      if (error instanceof ZodError) {
        return res.status(400).json({ 
          error: "Invalid receipt data format",
          details: error.errors
        });
      }
      
      res.status(500).json({ 
        error: "Failed to extract receipt data",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
