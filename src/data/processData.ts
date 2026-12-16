export interface ProcessStep {
  number: string;
  title: string;
  tagline: string;
  description: string;
  details: string[];
  duration: string;
  iconName: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Private Consultation",
    tagline: "Exploring Your Vision & Story",
    description: "We begin with an in-depth conversation discussing your narrative, placement dynamics, size parameters, and stylistic direction.",
    details: [
      "Story & concept discussion",
      "Sizing & placement assessment",
      "Style and reference exploration"
    ],
    duration: "30 — 45 mins",
    iconName: "MessageSquareText"
  },
  {
    number: "02",
    title: "Custom Artwork & Stencil",
    tagline: "Bespoke Design & Sizing",
    description: "lazer creates a custom composition. We review mockups on your anatomy before transferring the stencil.",
    details: [
      "Custom tattoo design draft",
      "Precise stencil transfer & adjustment",
      "Alignment with natural muscle flow"
    ],
    duration: "Prior to session",
    iconName: "PenTool"
  },
  {
    number: "03",
    title: "The Inking Session",
    tagline: "Precision Needlecraft & Comfort",
    description: "Conducted in a clean, dedicated studio environment with high focus, precision rotary machines, and client comfort.",
    details: [
      "Single-use cartridge needles",
      "Precision rotary machines",
      "Comfort pauses throughout session"
    ],
    duration: "Varies by piece size",
    iconName: "Flame"
  },
  {
    number: "04",
    title: "Aftercare Guidance",
    tagline: "Care Protocol For Best Healing",
    description: "Your tattoo is wrapped and protected. You receive comprehensive aftercare instructions directly from lazer.",
    details: [
      "Protective bandage application",
      "Step-by-step daily care routine",
      "Healing guidance & advice"
    ],
    duration: "2 — 3 weeks healing",
    iconName: "ShieldCheck"
  }
];
