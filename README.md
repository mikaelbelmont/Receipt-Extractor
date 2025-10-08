# Receipt Scan - AI-Powered Receipt Extractor

A web application that uses OpenAI's Vision API to extract structured information from receipt and invoice images.

![Receipt Scan Demo](./attached_assets/generated_images/Retail_grocery_store_receipt_aa87a9af.png)

## Features

- 📸 **Drag-and-drop image upload** - Easy receipt uploading interface
- 🤖 **AI-powered extraction** - Uses OpenAI GPT-4 Vision to extract receipt data
- 📊 **Structured data output** - Extracts institution name, date, products, prices, and totals
- 🎨 **Modern UI** - Built with React, Tailwind CSS, and Shadcn UI components
- 🌓 **Dark mode support** - Toggle between light and dark themes
- ⚡ **Real-time processing** - Fast extraction and display

## Tech Stack

- **Frontend**: React, TypeScript, Tailwind CSS, Shadcn UI, Vite
- **Backend**: Express.js, Node.js
- **AI**: OpenAI GPT-4 Vision API
- **File Upload**: Multer

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

## Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd ReceiptScan
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` and add your OpenAI API key:

```env
OPENAI_API_KEY=sk-your-actual-api-key-here
SESSION_SECRET=any-random-string
PORT=5001
```

**Note for macOS users**: Port 5000 may be occupied by Apple's AirTunes service. Use port 5001 instead.

### 4. Start the development server

```bash
npm run dev
```

The app will be available at `http://localhost:5001` (or the port you configured).

## Usage

1. Open the application in your browser
2. Drag and drop a receipt image, or click to select one
3. Supported formats: JPG, JPEG, PNG (max 10MB)
4. Wait for the AI to extract the data
5. View the structured receipt information

## API Endpoints

### POST `/api/extract-receipt`

Extracts data from a receipt image.

**Request**: `multipart/form-data` with `image` field

**Response**:
```json
{
  "institutionName": "Store Name",
  "date": "YYYY-MM-DD",
  "products": [
    {"name": "Product 1", "price": "$9.99"},
    {"name": "Product 2", "price": "$5.49"}
  ],
  "total": "$15.48"
}
```

## Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
ReceiptScan/
├── client/               # React frontend
│   ├── src/
│   │   ├── components/   # UI components
│   │   ├── pages/        # Page components
│   │   └── lib/          # Utilities
├── server/               # Express backend
│   ├── lib/
│   │   └── openai.ts     # OpenAI integration
│   ├── routes.ts         # API routes
│   └── index.ts          # Server entry point
├── shared/
│   └── schema.ts         # Shared types and schemas
└── package.json
```

## Security Notes

⚠️ **Important**: Never commit your `.env` file to Git. It contains your API key!

- The `.gitignore` file is configured to exclude `.env` files
- Use `.env.example` as a template for others
- For production, use proper environment variable management

## Troubleshooting

### Port 5000 already in use (macOS)

Apple's AirTunes service often uses port 5000. Change the `PORT` in your `.env` file to 5001 or another available port.

### OpenAI API errors

- Verify your API key is correct in the `.env` file
- Check you have available credits in your OpenAI account
- Ensure the API key has the correct permissions

### Server won't start

- Make sure all dependencies are installed: `npm install`
- Check that port 5001 (or your configured port) is available
- Verify Node.js version is 18 or higher: `node --version`

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

