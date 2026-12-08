# Sri Guru Travels — Modern 3D Travel Package Website

A responsive, airy travel package website built with **React (Vite)**, **Three.js (`@react-three/fiber` & `@react-three/drei`)**, **React Router**, **Framer Motion**, and **Tailwind CSS**.

## Project Structure

```
src/
├── assets/               # Static brand SVGs and media assets
├── components/           # Reusable UI components (Navbar, Footer, PackageCard, Lightbox, Loader, etc.)
│   └── three/            # Procedural 3D Three.js scenes with static fallbacks
├── data/
│   ├── siteConfig.js     # Brand name, tagline, address, WhatsApp, map & form keys
│   ├── packages.json     # Editable travel packages (8 curated samples)
│   └── gallery.json      # Editable gallery photos & categories
├── hooks/                # useDeviceCapabilities (3D/reduced-motion detection), usePageMeta
└── pages/                # Lazy-loaded routes: Home, Packages, Gallery, Location, Contact
```

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open the local URL printed in your terminal (usually `http://localhost:5173`).

3. **Build for production:**
   ```bash
   npm run build
   ```

## Customizing Content

### 1. Brand Name, Address, WhatsApp & Contact Form Keys
Edit [`src/data/siteConfig.js`](src/data/siteConfig.js):
- `brandName` & `tagline`: Your business name and tagline.
- `contact.address`, `contact.phone`, `contact.whatsappNumber`, `contact.email`, `contact.workingHours`: Office & WhatsApp info (WhatsApp uses digits only with country code, e.g., `919876543210`).
- `contact.googleMapsEmbedUrl` & `contact.googleMapsDirectionsUrl`: Paste your Google Maps Share → Embed iframe `src` URL and directions link.
- `formIntegration`:
  - **Formspree**: Set `provider: 'formspree'` and replace `YOUR_FORMSPREE_ID` with your Formspree form ID.
  - **EmailJS**: Set `provider: 'emailjs'` and replace `serviceId`, `templateId`, and `publicKey`.

### 2. Editing Packages
Edit [`src/data/packages.json`](src/data/packages.json) to add, remove, or update packages:
- Set `"featured": true` on up to 3 packages to showcase them on the Home page.
- Supported categories/tags: `Domestic`, `International`, `Honeymoon`, `Adventure`, `Family`.
- Update `image`, `gallery`, `price`, `duration`, `inclusions`, `exclusions`, and `itinerary`.

### 3. Editing Gallery Photos
Edit [`src/data/gallery.json`](src/data/gallery.json) to update Unsplash URLs, captions, locations, and categories (`Beaches`, `Mountains`, `Nature`, `Heritage`, `Cityscapes`).

## Deploying

### Vercel
1. Push your repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com).
3. Framework preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`.
4. Add a `vercel.json` rewrite if you want direct deep-link SPA routing:
   ```json
   {
     "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
   }
   ```

### Netlify
1. Connect your repository in [Netlify](https://www.netlify.com).
2. Build Command: `npm run build`, Publish Directory: `dist`.
3. Add `public/_redirects` containing `/* /index.html 200` so React Router routes work on direct page reloads.
