# J&G Trinity Care Website

Official website for J&G Trinity Care LLC — a compassionate home health care provider serving New Jersey.

## Tech Stack

- **React 18** + TypeScript
- **Vite** — fast build tool
- **Tailwind CSS** — utility-first styling
- **shadcn/ui** — accessible UI components (Radix UI)
- **Wouter** — lightweight client-side routing
- **Deployed on Netlify**

## Local Development

```bash
cd client
npm install
npm run dev
```

The dev server starts at `http://localhost:5173`.

## Production Build

```bash
cd client
npm run build
```

Output goes to `client/dist/`. This is what Netlify deploys.

## Deployment

Automatically deploys to Netlify on push to the `main` branch.

- **Netlify base directory:** `client`
- **Build command:** `npm install && npm run build`
- **Publish directory:** `dist`

No environment variables are required for the base site. To enable Google Analytics, add `VITE_GA_MEASUREMENT_ID` in the Netlify environment variables dashboard.

## Project Structure

```
├── client/                    # All source code & build configs
│   ├── public/                # Static assets (copied as-is to dist/)
│   │   ├── favicon.png
│   │   ├── _headers           # Netlify security/cache headers
│   │   ├── robots.txt
│   │   └── sitemap.xml
│   ├── src/
│   │   ├── assets/            # Images imported by components
│   │   │   └── logo.png
│   │   ├── components/
│   │   │   ├── sections/      # Page sections (hero, services, footer, etc.)
│   │   │   └── ui/            # shadcn/ui base components
│   │   ├── data/              # Static data (FAQs, testimonials)
│   │   ├── hooks/             # Custom React hooks
│   │   ├── lib/               # Utilities (analytics, queryClient)
│   │   └── pages/             # Route-level page components
│   ├── index.html             # HTML entry point with SEO meta tags
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.ts
│   ├── postcss.config.js
│   └── tsconfig.json
├── netlify.toml               # Netlify build configuration
├── .gitignore
└── README.md
```

## Content Updates

### Business Hours / Contact Info
Edit `client/src/components/sections/contact-section.tsx`.

### Services
Edit `client/src/components/sections/services-section.tsx`.

### FAQs
Edit `client/src/data/faqs.ts`.

### Employment Positions
Edit `client/src/components/sections/employment-section.tsx` to update job listings or the application PDF link.

### Logo
Replace `client/src/assets/logo.png` or update the import in `client/src/components/sections/hero-section.tsx`.

### SEO / Meta Tags
Update `client/index.html` to change page title, description, Open Graph image, or structured data.

### Google Analytics
Set `VITE_GA_MEASUREMENT_ID` in Netlify environment variables to your GA4 Measurement ID (e.g., `G-XXXXXXXXXX`).

## Adding shadcn/ui Components

From inside the `client/` directory:

```bash
npx shadcn@latest add [component-name]
```

---

*Website designed and developed by [Main Street Digital Consulting](https://mainstreetdigitalconsulting.com)*
