# Design Guidelines for J&G Trinity Care Website

## Design Approach
**Reference-Based**: Healthcare/Service industry standards with emphasis on trust, professionalism, and accessibility. Clean, minimal aesthetic inspired by professional healthcare services.

## Color Palette

**Light Mode (Primary)**
- Background: #FFFFFF (white)
- Primary (Headings/Accents): #0A5741 (dark teal/green)
- Secondary (Highlights/Links): #1A8FB5 (lighter teal/blue)
- Body Text: #333333 or #2D2D2D (dark gray/black)
- Soft Gray: #F5F5F5 (subtle backgrounds)

**Optional Decorative Element**: Subtle semi-transparent palm leaf watermark matching logo background

## Typography

**Headings**: Montserrat or Poppins
- Section titles: Uppercase with generous letter-spacing (tracking-wider)
- Font weights: 600-700 for primary headings
- Hierarchy: text-4xl/text-5xl for hero, text-3xl for sections, text-xl for subsections

**Body Text**: Open Sans or Lato
- Normal case
- Font weight: 400 (regular), 600 (emphasis)
- Size: text-base to text-lg for optimal readability

## Layout System

**Spacing**: Tailwind units of 4, 6, 8, 12, 16, 20, 24 (e.g., py-16, px-6, gap-8)
**Container**: max-w-7xl with mx-auto for content sections
**Vertical Rhythm**: Consistent py-16 to py-24 section padding (responsive: py-12 mobile, py-20 desktop)

## Page Structure & Sections

### 1. Hero Section
- Full-width banner with company logo (top-left or centered)
- Hero image: Subtle, abstract care/community imagery with semi-transparent overlay for text readability
- Headline: **"Compassionate Home Health Care"** (large, bold)
- Subheading: **"Quality care for your loved ones at home"**
- Dual CTAs (side-by-side): "Schedule a Consultation" + "Apply for Employment"
- Clean, professional layout with generous white space

### 2. About/Mission Section
- Two-column layout (desktop) / single column (mobile)
- Emphasize: compassion, integrity, professionalism
- Highlight: NJ Personal Preference Program (PPP) participation
- Key message: personalized home health care for adults with special needs
- Supporting text about Medicaid/Medicare programs

### 3. Services Section
- 4-item grid (2x2 on desktop, stacked on mobile)
- Each service card includes:
  - Icon or simple graphic
  - Service title (bold)
  - Brief description (2-3 lines)
- Services: Personal Care Assistance, Meal Preparation, Medication Reminders, Community Outings

### 4. Why Choose J&G Trinity Care
- Bullet point list with icon/checkmark design
- 4 key differentiators
- Clean, scannable layout
- Emphasis on Personal Preference Program allowing family member hiring

### 5. Contact & Consultation Form
- Two-column layout: Contact info (left) + Form (right)
- Contact details prominently displayed:
  - Phone: (973) 508-8570
  - Email: jgtrinitycare@gmail.com
  - Note: New Jersey location, business hours
- Form fields: Name, Email, Phone, Message, Submit button
- Form styling: clean inputs with teal accent borders on focus

### 6. Employment Section
- Brief invitation text
- Positions: HHA, CNA, LPN mentions
- Primary CTA: Link to PDF application (opens new tab)
- PDF URL: https://img1.wsimg.com/blobby/go/13bbcd49-bd40-4a51-b7ec-705bc9ea76a3/downloads/b0431fa5-740b-4fe8-99d8-c4a8905ece6f/J%26G%20Trinity%20Care%20Application.pdf?ver=1759084189903

### 7. Footer
- Simple, centered or left-aligned
- Copyright: © 2025 J&G Trinity Care LLC – All Rights Reserved
- Optional: Quick links back to top

## Component Library

**Buttons**
- Primary: Filled teal (#0A5741) with white text
- Secondary: Outlined teal with teal text
- Hover states: Slightly darker teal or elevated shadow
- Generous padding: px-8 py-3
- If buttons on images: blurred background (backdrop-blur-sm)

**Cards**
- White background with subtle shadow
- Border-radius: rounded-lg
- Hover: gentle lift (shadow increase)

**Forms**
- Input fields: border with teal focus state
- Labels: above inputs, medium weight
- Generous spacing between fields

**Navigation** (if sticky header)
- Clean, minimal top bar
- Smooth scroll to anchor sections
- Mobile: hamburger menu

## Images

**Hero Section**: Large hero image covering 60-70vh
- Subject: Caring professional with client, community setting, or abstract care imagery
- Treatment: Semi-transparent overlay (bg-black/40) for text contrast
- Positioning: object-cover, centered

**Section Graphics**: Optional subtle icons for services section (healthcare-related)

## Responsive Behavior

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Hero: Stack elements vertically on mobile
- Services grid: 1 column mobile, 2 columns tablet, 4 columns desktop
- Contact form: Stack vertically on mobile
- Font sizes scale down appropriately (text-3xl → text-2xl on mobile)

## Accessibility & UX

- WCAG AA compliant contrast ratios (4.5:1 minimum for text)
- Smooth scroll behavior for anchor links
- External links (PDF) open in new tab with target="_blank" rel="noopener"
- Focus states clearly visible on all interactive elements
- Generous touch targets (min 44x44px) for mobile

## Animations (Minimal)

- Fade-in on scroll for sections (subtle, optional)
- Button hover transitions (200ms ease)
- Smooth scroll for navigation
- No distracting or excessive motion

## Key Design Principles

- **Clean & Uncluttered**: Abundant white space
- **Professional Trust**: Healthcare-appropriate aesthetic
- **Compassionate**: Warm without being unprofessional
- **Accessible**: Easy to read, navigate, and understand
- **Mobile-Optimized**: Seamless experience across devices