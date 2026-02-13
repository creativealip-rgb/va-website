# Virtual Assistant Indonesia - Modern Company Profile Website

A modern, professional company profile website for Virtual Assistant Indonesia built with Next.js, React, and Tailwind CSS.

## Features

- **Modern Design**: Clean, professional interface with blue trust colors
- **Responsive**: Mobile-first design that works on all devices
- **Multiple Pages**: 
  - Home (Hero, Services, Pricing, Testimonials, CTA)
  - About Us (Company story, Mission, Vision, Values)
  - Services (Detailed service offerings with pricing)
  - Portfolio (Case studies, Client success stories)
  - Team (VA profiles with expertise and languages)
  - Contact (Contact form, WhatsApp integration, FAQ)
- **Interactive Components**: Hover effects, animations, form handling
- **SEO Optimized**: Meta tags, semantic HTML structure
- **Fast Performance**: Static site generation with Next.js

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Font**: Inter (Google Fonts)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

The static files will be generated in the `dist` folder.

## Project Structure

```
va-website/
├── app/                    # Next.js app directory
│   ├── about/             # About Us page
│   ├── contact/           # Contact page
│   ├── portfolio/         # Portfolio page
│   ├── services/          # Services page
│   ├── team/              # Team page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── Navbar.tsx         # Navigation bar
│   ├── Footer.tsx         # Footer
│   ├── Hero.tsx           # Hero section
│   ├── Services.tsx       # Services section
│   ├── Pricing.tsx        # Pricing section
│   ├── Testimonials.tsx   # Testimonials section
│   ├── Stats.tsx          # Statistics section
│   └── CTA.tsx            # Call-to-action section
├── package.json           # Dependencies
├── tailwind.config.js     # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── next.config.js         # Next.js configuration
```

## Customization

### Colors

The primary color scheme is defined in `tailwind.config.js` and `app/globals.css`:
- Primary: `#1e40af` (Blue)
- Secondary: `#0ea5e9` (Sky Blue)
- Accent: `#06b6d4` (Cyan)

### Content

- Update testimonials in `components/Testimonials.tsx`
- Update team members in `app/team/page.tsx`
- Update services in `components/Services.tsx` and `app/services/page.tsx`
- Update pricing in `components/Pricing.tsx`

### Contact Information

Update contact details in:
- `components/Navbar.tsx`
- `components/Footer.tsx`
- `app/contact/page.tsx`

## Deployment

### Static Hosting (Recommended)

The site is configured for static export. Upload the `dist` folder to any static hosting service:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Cloudflare Pages

### Vercel (One-click)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for Virtual Assistant Indonesia.

## Contact

For questions or support, contact:
- Email: hello@vaindonesia.com
- WhatsApp: +62 812-3456-7890
