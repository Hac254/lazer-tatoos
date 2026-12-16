export interface StudioConfig {
  brandName: string;
  ownerName: string;
  logoUrl: string;
  tagline: string;
  subheadline: string;
  location: {
    address: string;
    landmark: string;
    floor: string;
    googleMapsDirectionsUrl: string;
  };
  contact: {
    phone: string;
    displayPhone: string;
    whatsapp: string;
    whatsappMessage: string;
  };
  socials: {
    tiktokUsername: string;
  };
  hours: {
    appointmentNote: string;
  };
  googleSheetsWebhookUrl: string;
}

export const STUDIO_CONFIG: StudioConfig = {
  brandName: "LAZER TATTOOS",
  ownerName: "lazer",
  logoUrl: "/images/branding/arun-tattoos-logo.jpg",
  tagline: "INK YOUR STORY.",
  subheadline: "Precision. Artistry. Identity.",
  location: {
    address: "Opposite to Gravity Gym, First Floor",
    landmark: "Opposite to Gravity Gym",
    floor: "First Floor",
    googleMapsDirectionsUrl: "https://maps.google.com/?q=Opposite+to+Gravity+Gym+First+Floor"
  },
  contact: {
    phone: "7207202082",
    displayPhone: "7207202082",
    whatsapp: "254726106061",
    whatsappMessage: "Hi, I'd like to enquire about a tattoo design"
  },
  socials: {
    tiktokUsername: "wafula_josh"
  },
  hours: {
    appointmentNote: "Appointments & Consultations: Call 7207202082 or WhatsApp 254726106061"
  },
  googleSheetsWebhookUrl: (import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL || '').toString().trim()
};
