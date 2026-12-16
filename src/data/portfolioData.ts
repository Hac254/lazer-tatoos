export interface PortfolioItem {
  id: string;
  title: string;
  category: 'custom-tattoos' | 'fine-line' | 'blackwork' | 'realism' | 'cover-up';
  categoryLabel: string;
  placement: string;
  sessionTime: string;
  description: string;
  imageUrl: string;
  featured: boolean;
  tags: string[];
}

/**
 * ==============================================================================
 * LAZER INK STUDIO - REAL CLIENT PORTFOLIO ARCHIVE
 * ==============================================================================
 * 
 * To add/update real tattoo photos:
 * 1. Place image files (JPG, PNG, WEBP) in: public/images/gallery/
 * 2. Add or edit entries below matching the imageUrl path (e.g. /images/gallery/my-photo.jpg).
 * ==============================================================================
 */
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "work-1",
    title: "Compass & Geometric Band",
    category: "fine-line",
    categoryLabel: "Fine Line",
    placement: "Forearm",
    sessionTime: "3.5 Hours",
    description: "Forearm band tattoo combining geometric dotwork patterns, a compass, and lettering.",
    imageUrl: "/images/gallery/compass-geometric-band.png",
    featured: true,
    tags: ["Fine Line", "Geometric Band", "Compass", "Lettering"]
  },
  {
    id: "work-2",
    title: "Shiva Trishul",
    category: "blackwork",
    categoryLabel: "Blackwork",
    placement: "Forearm / Arm",
    sessionTime: "3 Hours",
    description: "Trishul tattoo featuring Om symbol, crescent moon, and Devanagari calligraphy.",
    imageUrl: "/images/gallery/shiva-mahakal-trishul.png",
    featured: true,
    tags: ["Blackwork", "Shiva", "Trishul", "Calligraphy"]
  },
  {
    id: "work-3",
    title: "Goddess Kali Backpiece",
    category: "custom-tattoos",
    categoryLabel: "Custom Tattoos",
    placement: "Upper / Full Back",
    sessionTime: "6.5 Hours",
    description: "Full backpiece tattoo featuring Goddess Kali with ornate floral crown and red accents.",
    imageUrl: "/images/gallery/kali-goddess-backpiece.jpg",
    featured: true,
    tags: ["Custom Tattoos", "Backpiece", "Kali"]
  },
  {
    id: "work-4",
    title: "Portrait Tattoo",
    category: "realism",
    categoryLabel: "Realism",
    placement: "Forearm / Arm",
    sessionTime: "5.5 Hours",
    description: "Portrait tribute tattoo with detailed facial shading and smooth tonal transitions.",
    imageUrl: "/images/gallery/realism-portrait-tribute.png",
    featured: true,
    tags: ["Realism", "Portrait", "Shading"]
  },
  {
    id: "work-5",
    title: "Studio Tattoo Session",
    category: "custom-tattoos",
    categoryLabel: "Custom Tattoos",
    placement: "Studio Session",
    sessionTime: "In-Studio",
    description: "In-studio tattoo session at Lazer Ink Studio.",
    imageUrl: "/images/gallery/arun-studio-session.png",
    featured: true,
    tags: ["Studio Session", "Lazer Ink Studio"]
  }
];
