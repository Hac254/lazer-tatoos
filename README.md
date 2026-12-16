# ARUN TATTOOS — Immersive 3D Tattoo Studio

A premium immersive 3D tattoo studio website built for ARUN TATTOOS, combining a cinematic Three.js environment, interactive tattoo machine, responsive design, real gallery work and online booking.

---

## 🏛️ Business Information

* **Brand:** ARUN TATTOOS
* **Owner:** Arun
* **Phone:** 7207202082
* **Location:** Opposite to Gravity Gym, First Floor

---

## ✨ Features

* **Interactive 3D Studio Experience:** Real-time Three.js scene featuring a precision-engineered 3D tattoo machine with active reciprocating needle movement, copper coils, armature bar oscillation, knurled grip, workstation tray, and ink wells.
* **Cinematic Lighting & Depth:** Dynamic overhead spotlight responding to user cursor movements, floating ambient dust embers, and metallic materials.
* **Responsive Architecture:** Tailored viewing experiences across desktop/laptop screens and mobile devices with zero horizontal overflow.
* **Typography Hierarchy:** Premium editorial typography using Bebas Neue, Italiana, Syne, and Plus Jakarta Sans with fluid scaling.
* **Authentic Gallery:** Portfolio showcasing real client tattoo photos with category filtering and interactive Lightbox.
* **Direct Booking System:** Customer booking form saving directly to Google Sheets with immediate prefilled WhatsApp message handoff.
* **Custom Precision Cursor:** Spring-physics cursor with magnetic reaction over interactive elements (disabled on touch devices).

---

## 🎨 Services

1. **Custom Tattoos** — Original custom artwork designed for your concept, milestone, or narrative.
2. **Fine Line** — Delicate single-needle and thin linework with minimal details.
3. **Blackwork** — Solid black saturation, high-contrast geometry, and bold contours.
4. **Realism** — Lifelike portraiture and figures with smooth tonal gradient shading.
5. **Cover Up** — Custom coverage and adaptation to rework or cover existing tattoos.
6. **Tattoo Consultation** — In-person 1-on-1 discussion for concept planning, sizing, and scheduling.

---

## 📅 Booking Flow

```
Customer Form Submission
         ↓
Google Sheets Webhook (Direct Save)
         ↓
BOOKING REQUEST SAVED Screen
         ↓
Prefilled WhatsApp Message Handover
         ↓
Customer Manually Sends Message / Direct Call
```

* Submissions validate required customer information, placement, and preferred date/time.
* Generates a unique tracking Booking ID (`AT-YYYYMMDD-XXXX`).
* Records entry into Google Sheets.
* Presents immediate confirmation with one-tap options:
  * **MESSAGE ARUN ON WHATSAPP** (prefilled with full appointment details for the customer to manually send)
  * **CALL ARUN** (`tel:7207202082`)

---

## ⚡ Tech Stack

* **Core Framework:** React 18, TypeScript, Vite
* **3D Graphics:** Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`)
* **Motion & Animations:** Framer Motion, Canvas Confetti
* **Styling:** Tailwind CSS, PostCSS
* **Icons:** Lucide React
* **Routing:** React Router v6

---

## 📁 Project Structure

```
tatoos/
├── public/
│   └── images/
│       ├── branding/
│       │   └── arun-tattoos-logo.jpg
│       └── gallery/
│           ├── arun-studio-session.png
│           ├── compass-geometric-band.png
│           ├── kali-goddess-backpiece.jpg
│           ├── realism-portrait-tribute.png
│           └── shiva-mahakal-trishul.png
├── src/
│   ├── components/
│   │   ├── 3d/
│   │   │   ├── GlobalStudioScene.tsx
│   │   │   ├── StudioCanvas.tsx
│   │   │   ├── TattooMachine3D.tsx
│   │   │   └── WebGLFallback.tsx
│   │   ├── common/
│   │   │   ├── Button.tsx
│   │   │   ├── GlassCard.tsx
│   │   │   └── SectionHeader.tsx
│   │   ├── layout/
│   │   │   ├── Footer.tsx
│   │   │   └── Navbar.tsx
│   │   ├── sections/
│   │   │   ├── About.tsx
│   │   │   ├── Booking.tsx
│   │   │   ├── Contact.tsx
│   │   │   ├── FeaturedWork.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── Process.tsx
│   │   │   └── Styles.tsx
│   │   └── ui/
│   │       ├── CustomCursor.tsx
│   │       ├── Lightbox.tsx
│   │       ├── PageTransition.tsx
│   │       └── StudioLoader.tsx
│   ├── data/
│   │   ├── portfolioData.ts
│   │   ├── processData.ts
│   │   ├── studioConfig.ts
│   │   └── stylesData.ts
│   ├── pages/
│   ├── styles/
│   ├── App.tsx
│   └── main.tsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 💻 Local Development

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/naveenk7100-ship-it/arun-tattoos.git
cd arun-tattoos
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Set your optional Google Sheets webhook URL if connecting live sheets:

```env
VITE_GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
```

### 3. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` (or the port specified by Vite).

---

## 🔨 Build Command

To compile the production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```
