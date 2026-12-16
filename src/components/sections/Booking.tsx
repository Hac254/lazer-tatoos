import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  User,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Layers,
  Phone,
  RotateCcw,
  Clock,
  MessageCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SectionHeader } from '../common/SectionHeader';
import { STUDIO_CONFIG } from '../../data/studioConfig';
import { TATTOO_STYLES } from '../../data/stylesData';
import { Button } from '../common/Button';

export interface BookingSubmissionData {
  bookingId: string;
  name: string;
  phone: string;
  tattooType: string;
  placement: string;
  tattooSize: string;
  preferredDate: string;
  preferredTime: string;
  description: string;
  createdAt: string;
}

interface BookingFormData {
  name: string;
  phone: string;
  tattooType: string;
  placement: string;
  tattooSize: string;
  preferredDate: string;
  preferredTime: string;
  description: string;
}

interface BookingProps {
  prefilledStyle?: string;
}

const PLACEMENT_OPTIONS = [
  'Forearm (Inner / Outer)',
  'Full Sleeve / Bicep',
  'Chest / Collarbone',
  'Upper / Full Back',
  'Ribcage / Side',
  'Thigh / Calf / Shin',
  'Wrist / Hand / Finger',
  'Ankle / Foot',
  'Neck / Behind Ear',
  'Other / Custom Placement'
];

const SIZE_OPTIONS = [
  { label: 'Micro / Fine (1" – 2")', id: 'micro' },
  { label: 'Small (3" – 4")', id: 'small' },
  { label: 'Medium (5" – 7")', id: 'medium' },
  { label: 'Large (8" – 12")', id: 'large' },
  { label: 'Half / Full Sleeve', id: 'sleeve' },
  { label: 'Full Backpiece / Project', id: 'back' }
];

const TIME_SLOTS = [
  'Morning Slot (11:00 AM – 2:00 PM)',
  'Afternoon Slot (2:00 PM – 6:00 PM)',
  'Evening Slot (6:00 PM – 9:00 PM)'
];

// Generate standard Booking ID: AT-YYYYMMDD-XXXX
function generateBookingId(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return `AT-${year}${month}${day}-${randomSuffix}`;
}

export const Booking: React.FC<BookingProps> = ({ prefilledStyle }) => {
  const todayDate = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    phone: '',
    tattooType: 'Custom Tattoos',
    placement: PLACEMENT_OPTIONS[0],
    tattooSize: 'Medium (5" – 7")',
    preferredDate: '',
    preferredTime: TIME_SLOTS[0],
    description: '',
  });

  useEffect(() => {
    if (prefilledStyle) {
      const matched = TATTOO_STYLES.find(
        (s) => s.name.toLowerCase() === prefilledStyle.toLowerCase()
      );
      if (matched) {
        setFormData((prev) => ({ ...prev, tattooType: matched.name }));
      } else {
        setFormData((prev) => ({ ...prev, tattooType: prefilledStyle }));
      }
    }
  }, [prefilledStyle]);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<BookingSubmissionData | null>(null);
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    }

    const cleanPhone = formData.phone.replace(/[\s\-+]/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[0-9]{7,15}$/.test(cleanPhone)) {
      newErrors.phone = 'Please enter a valid phone number (min 10 digits)';
    }

    if (!formData.preferredDate) {
      newErrors.preferredDate = 'Please select a preferred date';
    } else if (formData.preferredDate < todayDate) {
      newErrors.preferredDate = 'Preferred date cannot be in the past';
    }

    if (!formData.preferredTime) {
      newErrors.preferredTime = 'Please select a preferred time window';
    }

    if (!formData.placement) {
      newErrors.placement = 'Please select target placement';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Please describe your tattoo idea or concept';
    } else if (formData.description.trim().length < 5) {
      newErrors.description = 'Please provide at least 5 characters describing your idea';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionError(null);

    if (!validateForm()) return;

    setIsSubmitting(true);

    const bookingId = generateBookingId();
    const submissionRecord: BookingSubmissionData = {
      bookingId,
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      tattooType: formData.tattooType,
      placement: formData.placement,
      tattooSize: formData.tattooSize,
      preferredDate: formData.preferredDate,
      preferredTime: formData.preferredTime,
      description: formData.description.trim(),
      createdAt: new Date().toISOString()
    };

    const webhookUrl = STUDIO_CONFIG.googleSheetsWebhookUrl;

    try {
      // 1. Send booking payload to Google Sheets Webhook if URL is configured
      if (webhookUrl && webhookUrl.startsWith('http')) {
        const payload = {
          bookingId: submissionRecord.bookingId,
          name: submissionRecord.name,
          phone: submissionRecord.phone,
          style: submissionRecord.tattooType,
          placement: submissionRecord.placement,
          size: submissionRecord.tattooSize,
          preferredDate: submissionRecord.preferredDate,
          preferredTime: submissionRecord.preferredTime,
          message: submissionRecord.description,
          status: 'Pending'
        };

        const response = await fetch(webhookUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8',
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok && response.status !== 0) {
          throw new Error(`Google Sheets responded with status ${response.status}`);
        }

        try {
          const resJson = await response.json();
          if (resJson && resJson.sheetSaved === false) {
            throw new Error(resJson.error || 'Failed to save to Google Sheets');
          }
        } catch {
          // If response is not direct JSON, status 200/ok indicates receipt
        }
      }

      // Store in browser localStorage as auxiliary backup
      try {
        const existing = JSON.parse(localStorage.getItem('arun_tattoo_inquiries') || '[]');
        localStorage.setItem(
          'arun_tattoo_inquiries',
          JSON.stringify([
            {
              id: submissionRecord.bookingId,
              name: submissionRecord.name,
              phone: submissionRecord.phone,
              tattooType: submissionRecord.tattooType,
              placement: submissionRecord.placement,
              tattooSize: submissionRecord.tattooSize,
              preferredDate: submissionRecord.preferredDate,
              preferredTime: submissionRecord.preferredTime,
              description: submissionRecord.description,
              createdAt: submissionRecord.createdAt,
              status: 'Pending'
            },
            ...existing
          ])
        );
      } catch {
        // LocalStorage fallback
      }

      setIsSubmitting(false);
      setSubmittedData(submissionRecord);

      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 },
          colors: ['#e7e0d3', '#f2ece3', '#ffffff', '#e11d48']
        });
      } catch {
        // Confetti fallback
      }

    } catch (err: unknown) {
      console.error('Booking submission error:', err);
      setIsSubmitting(false);
      setSubmissionError(
        'Something went wrong while saving your booking. Please try again or contact lazer directly.'
      );
    }
  };

  const getWhatsAppPrefillUrl = (data: BookingSubmissionData) => {
    const text = `Hi Lazer, I submitted a booking request on the Lazer Ink Studio website.

Booking ID: ${data.bookingId}
Name: ${data.name}
Phone: ${data.phone}
Style: ${data.tattooType}
Placement: ${data.placement}
Size: ${data.tattooSize}
Preferred Date: ${data.preferredDate}
Preferred Time: ${data.preferredTime}
Concept: ${data.description}`;

    return `https://wa.me/${STUDIO_CONFIG.contact.whatsapp}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="book" className="relative py-24 md:py-32 bg-studio-950 overflow-hidden border-t border-white/12">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-gold/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="Reserve A Session"
          subtitle="Consultation & Booking"
          title="Begin Your Inking Journey"
          description="Submit your tattoo idea, preferred date, and placement. We review every request individually to plan your custom piece."
        />

        {/* ERROR STATE */}
        {submissionError && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-6 rounded-2xl bg-crimson/10 border border-crimson/40 text-left space-y-4"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-crimson-light shrink-0 mt-0.5" />
              <div>
                <h4 className="font-headline text-xl font-bold uppercase text-white">Submission Notice</h4>
                <p className="text-xs sm:text-sm text-metal-200 mt-1 leading-relaxed font-sans">
                  {submissionError}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="px-4 py-2 rounded-xl bg-crimson/20 hover:bg-crimson/30 text-white font-bold text-xs uppercase tracking-wider border border-crimson/50 transition-colors flex items-center gap-1.5 cursor-pointer font-display"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Try Again</span>
              </button>

              <a
                href={`tel:${STUDIO_CONFIG.contact.phone}`}
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-gold hover:text-accent-contrast text-white font-bold text-xs uppercase tracking-wider border border-white/12 transition-colors flex items-center gap-1.5 font-display"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call lazer</span>
              </a>

              <a
                href={`https://wa.me/${STUDIO_CONFIG.contact.whatsapp}?text=${encodeURIComponent(
                  `Hi lazer, I tried submitting a booking for ${formData.tattooType} on ${formData.preferredDate || 'upcoming date'}. Name: ${formData.name || 'Client'}, Phone: ${formData.phone || ''}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600 text-emerald-300 hover:text-white font-bold text-xs uppercase tracking-wider border border-emerald-500/40 transition-colors flex items-center gap-1.5 font-display"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp lazer</span>
              </a>
            </div>
          </motion.div>
        )}

        {/* SUCCESS SCREEN */}
        {submittedData ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-8 sm:p-10 rounded-3xl bg-studio-900/90 border border-gold/40 shadow-2xl backdrop-blur-2xl text-center space-y-6"
          >
            <div className="w-16 h-16 mx-auto rounded-full bg-gold/10 border border-gold/40 flex items-center justify-center text-gold shadow-glow-gold/20">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold text-[10px] font-semibold uppercase tracking-[0.25em] font-display">
                <Sparkles className="w-3.5 h-3.5" />
                BOOKING REQUEST SAVED
              </div>

              <h3 className="font-headline text-4xl sm:text-5xl font-bold uppercase tracking-wide text-white">
                Thank you, {submittedData.name}!
              </h3>

              <div className="font-mono text-sm font-bold text-gold tracking-widest bg-black/40 px-4 py-1.5 rounded-full inline-block border border-gold/20">
                Booking ID: {submittedData.bookingId}
              </div>

              <p className="text-metal-300 text-sm max-w-lg mx-auto leading-relaxed pt-2 font-sans">
                Your consultation request has been saved. <br />
                <span className="text-metal-400">Click below to send your booking details directly to lazer on WhatsApp or call the studio.</span>
              </p>
            </div>

            {/* Action Hub with MESSAGE ARUN ON WHATSAPP & CALL ARUN */}
            <div className="p-6 rounded-2xl bg-black/50 border border-white/12 max-w-lg mx-auto text-center space-y-4">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
                <a
                  href={getWhatsAppPrefillUrl(submittedData)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex-1 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-[0.2em] font-display flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/50 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>MESSAGE LAZER ON WHATSAPP</span>
                </a>

                <a
                  href={`tel:${STUDIO_CONFIG.contact.phone}`}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/5 hover:bg-gold hover:text-accent-contrast text-white border border-white/12 hover:border-gold font-bold text-xs uppercase tracking-[0.2em] font-display flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                  <span>CALL LAZER</span>
                </a>
              </div>
            </div>

            {/* Saved Request Summary Card */}
            <div className="p-5 rounded-2xl bg-studio-950/60 border border-white/12 max-w-lg mx-auto text-left text-xs space-y-2.5 font-sans">
              <div className="text-[10px] uppercase tracking-wider text-metal-400 font-semibold border-b border-white/12 pb-1 font-display">
                Saved Request Summary
              </div>
              <div className="grid grid-cols-2 gap-2 text-metal-300">
                <div><span className="text-metal-500">Style:</span> <strong className="text-white">{submittedData.tattooType}</strong></div>
                <div><span className="text-metal-500">Placement:</span> <strong className="text-white">{submittedData.placement}</strong></div>
                <div><span className="text-metal-500">Size:</span> <strong className="text-white">{submittedData.tattooSize}</strong></div>
                <div><span className="text-metal-500">Date:</span> <strong className="text-white">{submittedData.preferredDate}</strong></div>
              </div>
              <div className="text-metal-300 pt-1 border-t border-white/12">
                <span className="text-metal-500">Time Slot:</span> <strong className="text-white">{submittedData.preferredTime}</strong>
              </div>
              <div className="text-metal-300 pt-1 border-t border-white/12">
                <span className="text-metal-500">Concept:</span> <span className="text-metal-200 block mt-0.5 italic font-editorial text-sm">"{submittedData.description}"</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4 text-xs text-metal-400">
              <span className="font-sans">Studio: {STUDIO_CONFIG.location.address}</span>
              <span>•</span>
              <button
                onClick={() => {
                  setSubmittedData(null);
                  setFormData({
                    name: '',
                    phone: '',
                    tattooType: 'Custom Tattoos',
                    placement: PLACEMENT_OPTIONS[0],
                    tattooSize: 'Medium (5" – 7")',
                    preferredDate: '',
                    preferredTime: TIME_SLOTS[0],
                    description: '',
                  });
                }}
                className="text-gold hover:underline uppercase tracking-wider font-semibold cursor-pointer font-display text-[11px]"
              >
                Submit Another Request
              </button>
            </div>
          </motion.div>
        ) : (
          /* BOOKING INPUT FORM */
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 sm:p-10 rounded-3xl bg-studio-900/70 border border-white/12 shadow-2xl backdrop-blur-2xl space-y-8"
          >
            {/* Step 1: Contact Details */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold border-b border-white/12 pb-2 font-display">
                <User className="w-4 h-4" />
                <span>01. Contact Information</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-metal-300 font-medium mb-1.5 font-display">
                    Full Name <span className="text-crimson-light">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: '' });
                    }}
                    placeholder="e.g. Rahul Sharma"
                    className={`w-full px-4 py-3 rounded-xl bg-studio-950 border ${
                      errors.name ? 'border-crimson' : 'border-white/12 focus:border-gold'
                    } text-sm text-white placeholder-metal-600 focus:outline-none focus-visible:ring-1 focus-visible:ring-accent/50 transition-colors font-sans`}
                  />
                  {errors.name && <p className="text-crimson-light text-xs mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-metal-300 font-medium mb-1.5 font-display">
                    Phone / WhatsApp <span className="text-crimson-light">*</span>
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => {
                      setFormData({ ...formData, phone: e.target.value });
                      if (errors.phone) setErrors({ ...errors, phone: '' });
                    }}
                    placeholder="e.g. 9876543210"
                    className={`w-full px-4 py-3 rounded-xl bg-studio-950 border ${
                      errors.phone ? 'border-crimson' : 'border-white/12 focus:border-gold'
                    } text-sm text-white placeholder-metal-600 focus:outline-none focus-visible:ring-1 focus-visible:ring-accent/50 transition-colors font-sans`}
                  />
                  {errors.phone && <p className="text-crimson-light text-xs mt-1">{errors.phone}</p>}
                </div>
              </div>
            </div>

            {/* Step 2: Tattoo Style & Placement */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold border-b border-white/12 pb-2 font-display">
                <Layers className="w-4 h-4" />
                <span>02. Tattoo Artistry & Placement</span>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-metal-300 font-medium mb-2 font-display">
                  Tattoo Style Preference <span className="text-crimson-light">*</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {TATTOO_STYLES.map((style) => {
                    const isSelected = formData.tattooType === style.name;
                    return (
                      <button
                        type="button"
                        key={style.id}
                        onClick={() => setFormData({ ...formData, tattooType: style.name })}
                        className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer font-display ${
                          isSelected
                            ? 'bg-gold text-accent-contrast border border-gold-light shadow-glow-gold/20 font-bold'
                            : 'bg-studio-950 text-metal-300 hover:text-white border border-white/12 hover:border-gold/40'
                        }`}
                      >
                        <span>{style.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-metal-300 font-medium mb-1.5 font-display">
                    Target Body Placement <span className="text-crimson-light">*</span>
                  </label>
                  <select
                    value={formData.placement}
                    onChange={(e) => setFormData({ ...formData, placement: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-studio-950 border border-white/12 text-sm text-white focus:border-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-accent/50 transition-colors font-sans"
                  >
                    {PLACEMENT_OPTIONS.map((opt, idx) => (
                      <option key={idx} value={opt} className="bg-studio-950 text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-metal-300 font-medium mb-1.5 font-display">
                    Estimated Size
                  </label>
                  <select
                    value={formData.tattooSize}
                    onChange={(e) => setFormData({ ...formData, tattooSize: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-studio-950 border border-white/12 text-sm text-white focus:border-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-accent/50 transition-colors font-sans"
                  >
                    {SIZE_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.label} className="bg-studio-950 text-white">
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Step 3: Schedule & Concept Description */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold border-b border-white/12 pb-2 font-display">
                <Calendar className="w-4 h-4" />
                <span>03. Schedule & Concept Description</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-metal-300 font-medium mb-1.5 font-display">
                    Preferred Date <span className="text-crimson-light">*</span>
                  </label>
                  <input
                    type="date"
                    min={todayDate}
                    value={formData.preferredDate}
                    onChange={(e) => {
                      setFormData({ ...formData, preferredDate: e.target.value });
                      if (errors.preferredDate) setErrors({ ...errors, preferredDate: '' });
                    }}
                    className={`w-full px-4 py-3 rounded-xl bg-studio-950 border ${
                      errors.preferredDate ? 'border-crimson' : 'border-white/12 focus:border-gold'
                    } text-sm text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-accent/50 transition-colors font-sans`}
                  />
                  {errors.preferredDate && <p className="text-crimson-light text-xs mt-1">{errors.preferredDate}</p>}
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-metal-300 font-medium mb-1.5 font-display">
                    Preferred Time Window <span className="text-crimson-light">*</span>
                  </label>
                  <select
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-studio-950 border border-white/12 text-sm text-white focus:border-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-accent/50 transition-colors font-sans"
                  >
                    {TIME_SLOTS.map((slot, idx) => (
                      <option key={idx} value={slot} className="bg-studio-950 text-white">
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-metal-300 font-medium mb-1.5 font-display">
                  Describe Your Tattoo Idea / Story / Elements <span className="text-crimson-light">*</span>
                </label>
                <textarea
                  rows={4}
                  value={formData.description}
                  onChange={(e) => {
                    setFormData({ ...formData, description: e.target.value });
                    if (errors.description) setErrors({ ...errors, description: '' });
                  }}
                  placeholder="Share the story, symbols, reference vibes, or specific elements you would like included in your custom design..."
                  className={`w-full px-4 py-3 rounded-xl bg-studio-950 border ${
                    errors.description ? 'border-crimson' : 'border-white/12 focus:border-gold'
                  } text-sm text-white placeholder-metal-600 focus:outline-none focus-visible:ring-1 focus-visible:ring-accent/50 transition-colors resize-none font-sans`}
                />
                {errors.description && <p className="text-crimson-light text-xs mt-1">{errors.description}</p>}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-metal-400 flex items-center gap-1.5 font-sans">
                <AlertCircle className="w-4 h-4 text-gold shrink-0" />
                <span>Direct consultation with lazer ({STUDIO_CONFIG.contact.phone}).</span>
              </div>

              <Button
                type="submit"
                variant="gold"
                size="lg"
                disabled={isSubmitting}
                icon={isSubmitting ? <Clock className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                className="w-full sm:w-auto"
              >
                {isSubmitting ? 'SAVING...' : 'SUBMIT BOOKING'}
              </Button>
            </div>
          </motion.form>
        )}
      </div>
    </section>
  );
};
