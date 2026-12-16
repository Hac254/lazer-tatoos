export interface TattooStyle {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  recommendedPlacement: string[];
  sessionEstimate: string;
  accentColor: string;
  badge: string;
}

export const TATTOO_STYLES: TattooStyle[] = [
  {
    id: "custom-tattoos",
    name: "Custom Tattoos",
    tagline: "Original designs created for your concept",
    description: "Custom tattoo artwork designed based on your ideas, references, and preferred placement.",
    features: ["1-on-1 concept discussion", "Custom design", "Sizing and placement review"],
    recommendedPlacement: ["Forearm", "Sleeve", "Back", "Chest", "Leg"],
    sessionEstimate: "Custom Project",
    accentColor: "from-amber-500/20 to-zinc-900/80",
    badge: "Custom Design"
  },
  {
    id: "fine-line",
    name: "Fine Line",
    tagline: "Delicate single-needle and thin linework",
    description: "Fine line tattoos including micro designs, typography, floral elements, and subtle detailed art.",
    features: ["Single-needle lines", "Clean minimal details", "Precise placement"],
    recommendedPlacement: ["Wrist", "Ribs", "Collarbone", "Ankle", "Behind Ear"],
    sessionEstimate: "1 - 3 hrs",
    accentColor: "from-rose-500/20 to-zinc-900/80",
    badge: "Fine Line"
  },
  {
    id: "blackwork",
    name: "Blackwork",
    tagline: "Solid black ink and high-contrast designs",
    description: "Tattoos featuring solid black fills, bold linework, dark shading, and monochromatic art.",
    features: ["Solid black ink", "High contrast", "Bold linework"],
    recommendedPlacement: ["Full Sleeve", "Outer Arm", "Calf", "Chest"],
    sessionEstimate: "3 - 7 hrs",
    accentColor: "from-zinc-400/20 to-zinc-900/80",
    badge: "Blackwork"
  },
  {
    id: "realism",
    name: "Realism",
    tagline: "Detailed portraits, figures, and smooth shading",
    description: "Realistic tattoo rendering with smooth shading, tonal gradients, and fine details.",
    features: ["Smooth shading", "Tonal contrast", "Detailed reference mapping"],
    recommendedPlacement: ["Forearm", "Bicep", "Back", "Thigh"],
    sessionEstimate: "4 - 8 hrs / Multi-session",
    accentColor: "from-gold/30 to-zinc-900/80",
    badge: "Realism"
  },
  {
    id: "cover-up",
    name: "Cover Up",
    tagline: "Reworking or covering existing tattoos",
    description: "Designing a new custom tattoo to cover or rework an existing piece based on consultation.",
    features: ["Coverage assessment", "Design adaptation", "Custom placement"],
    recommendedPlacement: ["Existing Tattoo Area", "Custom Coverage"],
    sessionEstimate: "Consultation Required",
    accentColor: "from-emerald-500/20 to-zinc-900/80",
    badge: "Cover Up"
  },
  {
    id: "tattoo-consultation",
    name: "Tattoo Consultation",
    tagline: "In-person discussion for design and scheduling",
    description: "In-person consultation with lazer to discuss tattoo concepts, sizing, placement, and appointments.",
    features: ["Direct 1-on-1 consultation", "Sizing & placement review", "Design discussion"],
    recommendedPlacement: ["Studio"],
    sessionEstimate: "30 - 45 mins",
    accentColor: "from-cyan-500/20 to-zinc-900/80",
    badge: "Consultation"
  }
];
