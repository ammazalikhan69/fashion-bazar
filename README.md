# Fashion Bazar — Vercel Deployment

Full-stack e-commerce site built with **React + Vite** (frontend) and **Express** (backend as Vercel serverless functions).

---

## 🚀 Deploy to Vercel (One-Click)

1. Upload this folder to a GitHub repository
2. Import the repo on [vercel.com](https://vercel.com)
3. Vercel auto-detects Vite — click **Deploy**

No environment variables are required for the basic deployment.

---

## 🛠 Local Development

### Prerequisites
- Node.js 18+
- npm or pnpm

### Install dependencies
```bash
npm install
```

### Run the frontend
```bash
npm run dev
```
Frontend runs on http://localhost:5173

### Admin Panel
Visit `/admin` to access the admin panel.

**Default credentials:**
- Username: `fashionbazar0`
- Password: `fashionbazar@123`

> **Change your password** immediately after first login via Admin → Settings.

---

## 📁 Project Structure

```
├── vercel.json          # Vercel routing config
├── vite.config.ts       # Frontend build config
├── src/                 # React frontend
│   ├── pages/           # Store pages (Home, Shop, Product)
│   ├── pages/admin/     # Admin panel
│   ├── components/      # Reusable components
│   ├── context/         # React contexts (Settings)
│   └── lib/api.ts       # API client
├── api/
│   └── index.ts         # Vercel serverless function (Express adapter)
├── server/
│   ├── app.ts           # Express app
│   ├── routes/          # API routes
│   ├── lib/             # Utilities (storage, cache, image processing)
│   ├── middleware/       # Auth middleware
│   └── data/            # JSON data store (seed data)
├── public/              # Static assets (images, favicon)
└── uploads/             # Local upload storage (not used on Vercel)
```

---

## ⚠️ Vercel Limitations

### File Storage
The backend uses JSON files for data storage. On Vercel's serverless functions:
- **Reads** work fine (data loads from `server/data/`)
- **Writes** (creating/editing products, settings) will **reset** on the next cold start

**For production persistence**, replace `server/lib/storage.ts` with a database (e.g., MongoDB Atlas, PlanetScale, or Neon Postgres).

### Image Uploads
Uploaded images are stored locally and **won't persist on Vercel**. For production, integrate a cloud storage service:
- [Cloudinary](https://cloudinary.com) (free tier available)
- AWS S3
- Vercel Blob Storage

---

## 🔧 Admin Panel Features

- **Dashboard** — Overview stats
- **Products** — Add/edit/delete products with gallery, availability, badges
- **Categories** — Manage product categories
- **Reviews** — Manage customer reviews
- **Homepage** — Configure hero, sections visibility, new arrivals
- **Settings** — Store info, WhatsApp number, social links, announcement bar

---

## 📞 Contact
- WhatsApp: +92 307 6802896
- Email: fashionbazar533@gmail.com
