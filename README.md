# Rasoi रूम - Landing Website

A modern, premium, fully responsive landing website for Rasoi रूम, a SaaS software for Hotel Room Management, Restaurant KOT, and Bakery POS.

## 🎨 Design Features

- **Clean & Professional**: Modern SaaS design with warm, hospitality-oriented aesthetics
- **Fully Responsive**: Perfect on mobile, tablet, and desktop devices
- **Smooth Animations**: Framer Motion powered micro-interactions and page transitions
- **Premium UI**: Clean component-based architecture with Tailwind CSS

## 🚀 Tech Stack

- **React 18** (JSX only, no TypeScript)
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **React Router DOM** - Client-side routing
- **Vite** - Fast build tool

## 🎨 Color Palette

- **Primary**: Warm Saffron Orange (#F97316)
- **Secondary**: Deep Royal Blue (#1E3A8A)
- **Accent**: Fresh Leaf Green (#22C55E)
- **Text Dark**: Charcoal Black (#1F2937)
- **Text Light**: Slate Gray (#6B7280)
- **Background**: Pure White (#FFFFFF)

## 📁 Project Structure

```
rasoi-room-web/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       # Sticky navbar with login options
│   │   └── Footer.jsx       # Footer with links and social media
│   ├── pages/
│   │   ├── Home.jsx         # Hero section with CTAs
│   │   ├── About.jsx        # Company vision and values
│   │   ├── Features.jsx     # Feature cards with animations
│   │   ├── Pricing.jsx      # Pricing plans with toggle
│   │   └── Contact.jsx      # Contact form and info
│   ├── App.jsx              # Main app with routing
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📄 Pages

1. **Home** (`/`) - Hero section with CTA buttons
2. **About** (`/about`) - Company vision and journey
3. **Features** (`/features`) - Complete feature showcase
4. **Pricing** (`/pricing`) - Plan cards with monthly/yearly toggle
5. **Contact** (`/contact`) - Contact form and support information

## 🔐 Login Options

The navbar includes login options for:
- **Login as Hotel** - Hotel room management access
- **Login as Restaurant** - Restaurant KOT and Bakery POS access

*Note: This is a marketing website only. No authentication or backend is implemented.*

## 🎯 Key Features

- Sticky navbar with smooth scroll effects
- Mobile hamburger menu
- Hover animations on cards and buttons
- Scroll-triggered section animations
- Monthly/Yearly pricing toggle
- Responsive contact form (UI only)
- Beautiful gradient backgrounds
- Professional footer with links

## 📱 Responsive Design

- **Mobile**: Stacked layouts, hamburger menu
- **Tablet**: Balanced spacing and grid layouts
- **Desktop**: Full-width layouts with max-width containers

## 🎨 Design Guidelines

- Background: Pure white (#FFFFFF)
- Style: Modern SaaS, premium Indian startup
- Animations: Subtle and smooth, not distracting
- Typography: Inter font family
- Spacing: Consistent padding and margins
- Colors: Used consistently across all components

## 🚀 Deployment

This project can be deployed to:
- **Vercel**: `vercel --prod`
- **Netlify**: Drag and drop the `dist` folder
- **GitHub Pages**: Use `gh-pages` package
- Any static hosting service

## 📝 Notes

- This is a marketing/landing website only
- No backend or authentication logic included
- Login buttons show alerts (replace with actual login routing)
- Contact form has UI only (no form submission backend)
- All images and icons use emojis for simplicity

## 🤝 Support

For support and inquiries:
- Email: support@rasoiroom.com
- Phone: +91 98765 43210

---

Made with ❤️ in India | © 2024 Rasoi रूम



