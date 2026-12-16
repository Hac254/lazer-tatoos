# Production Deployment Guide — Arun Tattoos

This guide covers deploying the **Arun Tattoos** website to popular high-performance hosting platforms.

---

## Option 1: Deploy on Vercel (Recommended)

1. **Install Vercel CLI** (or connect your GitHub repository to [Vercel](https://vercel.com)):
   ```bash
   npm i -g vercel
   ```

2. **Deploy directly from the project directory:**
   ```bash
   cd "C:\Users\navee\OneDrive\Desktop\tatoos"
   vercel
   ```

3. **Set Environment Variables in Vercel Dashboard:**
   - Copy keys from `.env.example` into your Vercel Project Settings > Environment Variables.

4. **Production Build Command:**
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`

---

## Option 2: Deploy on Netlify

1. **Install Netlify CLI** (or drag & drop the `dist/` folder via [Netlify App](https://netlify.com)):
   ```bash
   npm i -g netlify-cli
   npm run build
   netlify deploy --prod --dir=dist
   ```

---

## Option 3: Deploy to Custom VPS / NGINX

1. Build the production files:
   ```bash
   npm run build
   ```

2. Copy the contents of the `dist` folder to your server web root (e.g. `/var/www/aruntattoos`).

3. Example NGINX Configuration:
   ```nginx
   server {
       listen 80;
       server_name aruntattoos.com www.aruntattoos.com;

       root /var/www/aruntattoos;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }

       # Cache static 3D models and images
       location ~* \.(glb|gltf|svg|jpg|jpeg|png|webp|ico|css|js)$ {
           expires 30d;
           add_header Cache-Control "public, no-transform";
       }
   }
   ```

---

## Custom Domain Setup

1. Add `CNAME` or `A` records in your domain registrar (GoDaddy, Namecheap, Google Domains) pointing to your hosting provider.
2. Ensure SSL/HTTPS is enabled (automatic on Vercel and Netlify).
