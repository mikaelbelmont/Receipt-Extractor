# Receipt Extractor Application

## Overview
A web application that uses AI-powered vision to extract structured information from receipt and invoice images. Users can upload images of receipts, and the application automatically extracts institution name, date, products with prices, and total amount.

## Tech Stack
- **Frontend**: React, TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: Express.js, Node.js
- **AI**: OpenAI GPT-5 Vision API
- **File Upload**: Multer

## Features
- Drag-and-drop image upload
- Support for JPG, JPEG, and PNG formats
- Real-time receipt data extraction using AI
- Responsive design with dark mode support
- Error handling for invalid files and processing failures
- File size limit: 10MB

## Project Structure
- `client/src/` - React frontend application
  - `pages/Home.tsx` - Main application page with upload and display
  - `components/` - Reusable UI components
    - `UploadArea.tsx` - File upload component with drag-and-drop
    - `ReceiptDisplay.tsx` - Displays extracted receipt data
    - `ThemeToggle.tsx` - Dark/light mode toggle
- `server/` - Express backend
  - `routes.ts` - API endpoints for receipt extraction
  - `lib/openai.ts` - OpenAI integration for vision analysis
- `shared/schema.ts` - Shared TypeScript types and Zod schemas

## API Endpoints
### POST /api/extract-receipt
Accepts multipart form data with an image file and returns extracted receipt information.

**Request**: FormData with 'image' field containing the receipt image
**Response**: JSON object with structure:
```json
{
  "institutionName": "string",
  "date": "YYYY-MM-DD",
  "products": [{"name": "string", "price": "string"}],
  "total": "string"
}
```

## Environment Variables
- `OPENAI_API_KEY` - Required for OpenAI API access
- `SESSION_SECRET` - Session management (already configured)

## Recent Changes (2024-10-02)
- Created receipt extraction webapp from scratch
- Implemented OpenAI GPT-5 Vision integration for receipt analysis
- Built responsive UI with Material Design influences
- Added comprehensive error handling and validation
- Implemented file upload with mimetype and size restrictions
- Created dark mode support with theme toggle

## Running the Application
The application runs on port 5000. The workflow "Start application" runs `npm run dev` which starts both the Express backend and Vite frontend development server.
