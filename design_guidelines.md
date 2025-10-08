# Receipt Extraction Webapp Design Guidelines

## Design Approach
**System-Based: Material Design with Linear/Notion Influences**
This utility-focused application prioritizes clarity, efficiency, and data visibility. Drawing inspiration from modern productivity tools like Linear and Notion, combined with Material Design principles for structured data presentation.

## Color Palette

**Dark Mode (Primary)**
- Background Primary: 220 15% 12%
- Background Secondary: 220 15% 16%
- Background Elevated: 220 15% 20%
- Text Primary: 220 10% 95%
- Text Secondary: 220 8% 70%
- Brand Primary: 220 90% 56%
- Brand Hover: 220 85% 62%
- Success: 142 76% 45%
- Border: 220 15% 25%

**Light Mode**
- Background Primary: 0 0% 100%
- Background Secondary: 220 15% 98%
- Background Elevated: 220 10% 96%
- Text Primary: 220 15% 15%
- Text Secondary: 220 10% 45%
- Brand Primary: 220 90% 56%
- Success: 142 76% 36%
- Border: 220 15% 88%

## Typography

**Font Stack**
- Primary: 'Inter', system-ui, sans-serif (via Google Fonts)
- Monospace: 'JetBrains Mono', monospace (for prices/data)

**Hierarchy**
- Page Title: text-3xl font-semibold (30px)
- Section Heading: text-xl font-semibold (20px)
- Card Title: text-lg font-medium (18px)
- Body Text: text-base (16px)
- Label/Meta: text-sm font-medium (14px)
- Data Values: text-sm font-mono (14px monospace)

## Layout System

**Spacing Primitives**
Use Tailwind units of 2, 4, 6, 8, 12, 16 for consistent rhythm
- Micro spacing (gaps, padding): p-2, gap-2
- Component padding: p-4, p-6
- Section spacing: py-8, py-12
- Large margins: mb-16

**Container Strategy**
- Max width: max-w-4xl mx-auto (centered, ~896px)
- Page padding: px-4 md:px-6
- Card/Panel padding: p-6 md:p-8

## Core Components

### Upload Area
- Large drag-and-drop zone with dashed border (border-2 border-dashed)
- Icon: Cloud upload icon (Heroicons)
- Height: min-h-64 on desktop, min-h-48 on mobile
- Hover state: Slight background color change, border color intensifies
- Active drag state: Border becomes solid, background highlighted
- Accepted formats badge: Small pill showing "JPG, PNG, JPEG"

### Receipt Display Card
- Elevated card design (shadow-lg, rounded-lg)
- Header section: Institution name + date in a flex row
- Products section: Table-like grid layout with product name | price columns
- Total section: Prominent display at bottom with larger font, border-top separator
- Grid structure: grid grid-cols-[1fr_auto] gap-4

### Data Labels & Values
- Labels: text-sm text-secondary uppercase tracking-wide
- Values: text-base text-primary, numbers in monospace font
- Spacing between label-value pairs: space-y-1

### Buttons
- Primary CTA: Solid brand color, medium size (px-6 py-3)
- Secondary: Outline variant with border
- Icon buttons: Square, p-2, rounded-md
- Icons: Use Heroicons (outline style)

### Status Indicators
- Processing state: Animated pulse on upload area
- Success: Green checkmark icon + success color
- Error: Red alert icon + error message

## Layout Structure

### Main Application View
1. **Header** (sticky top-0)
   - App title/logo on left
   - Minimal, clean header with subtle border-bottom
   - Height: h-16
   - Background: Elevated background color

2. **Main Content Area**
   - Two-column responsive layout on desktop (grid md:grid-cols-2 gap-8)
   - Left column: Upload interface (sticky positioning)
   - Right column: Extracted results display
   - Single column stack on mobile

3. **Upload Section**
   - Large upload dropzone
   - File input button below
   - Format helper text
   - Recent uploads list (optional history)

4. **Results Section**
   - Empty state: Placeholder with icon and helper text
   - Loaded state: Receipt card with extracted data
   - Multiple results: Vertical stack with gap-6

## Interactions & States

**Upload Flow**
1. Default: Dashed border, subtle background
2. Drag hover: Border solidifies, background brightens
3. Processing: Disabled state + loading spinner overlay
4. Success: Smooth transition to results display
5. Error: Error message with retry option

**Data Display**
- Smooth fade-in animation for results (duration-300)
- Copy-to-clipboard buttons for individual values
- Hover states on interactive elements only

## Icon Library
**Heroicons (outline)** via CDN
- CloudArrowUp (upload)
- DocumentText (receipt)
- CheckCircle (success)
- ExclamationCircle (error)
- ClipboardDocument (copy)
- Calendar (date)
- BuildingStorefront (institution)

## Accessibility & Dark Mode
- Maintain consistent dark mode across all inputs and text fields
- Use semantic HTML elements
- Proper focus states with visible outlines (ring-2 ring-brand)
- ARIA labels for upload zones and status messages
- Sufficient color contrast (WCAG AA minimum)

## Visual Principles
- **Clarity Over Flash**: No unnecessary animations or gradients
- **Data Prominence**: Extracted information is the hero, not decorative elements
- **Breathing Room**: Generous whitespace around data sections
- **Functional Hierarchy**: Size and weight indicate importance, not decoration
- **Instant Feedback**: Clear visual response to all user actions

## Images
No hero images needed. This is a utility application focused on function. The only images will be user-uploaded receipt photos displayed within the results card as a thumbnail for reference (small, rounded corners, max-w-32).