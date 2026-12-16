import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Calendar, Layers, Clock, MapPin, Clock3, Sparkles, Trash2, RefreshCw, Database } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studioConfig';
import { PageTransition } from '../components/ui/PageTransition';

export interface LocalInquiryRecord {
  id: string;
  name: string;
  phone: string;
  tattooType: string;
  placement: string;
  tattooSize: string;
  preferredDate: string;
  preferredTime: string;
  description: string;
  createdAt: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
}

export const OwnerPage: React.FC = () => {
  const [inquiries, setInquiries] = useState<LocalInquiryRecord[]>([]);
  const [filter, setFilter] = useState<'all' | 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled'>('all');

  const loadInquiries = () => {
    try {
      const stored = JSON.parse(localStorage.getItem('arun_tattoo_inquiries') || '[]');
      setInquiries(stored);
    } catch {
      setInquiries([]);
    }
  };

  useEffect(() => {
    loadInquiries();
  }, []);

  const updateStatus = (id: string, newStatus: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled') => {
    const updated = inquiries.map((inq) => (inq.id === id ? { ...inq, status: newStatus } : inq));
    setInquiries(updated);
    localStorage.setItem('arun_tattoo_inquiries', JSON.stringify(updated));
  };

  const deleteInquiry = (id: string) => {
    if (window.confirm('Remove this consultation inquiry from local backup?')) {
      const updated = inquiries.filter((inq) => inq.id !== id);
      setInquiries(updated);
      localStorage.setItem('arun_tattoo_inquiries', JSON.stringify(updated));
    }
  };

  const clearAllInquiries = () => {
    if (window.confirm('Clear all local browser backup inquiries? (Your Google Sheet records will remain safe in your Google account).')) {
      setInquiries([]);
      localStorage.removeItem('arun_tattoo_inquiries');
    }
  };

  const filteredInquiries = filter === 'all'
    ? inquiries
    : inquiries.filter((inq) => (inq.status || 'Pending') === filter);

  return (
    <PageTransition>
      <div className="pt-28 pb-20 min-h-screen bg-studio-950 text-metal-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-8 border-b border-white/12 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 text-gold border border-gold/30 text-[10px] font-semibold uppercase tracking-[0.25em] font-display mb-2">
                <Sparkles className="w-3.5 h-3.5" /> Studio Admin Utility
              </div>
              <h1 className="font-headline text-4xl sm:text-5xl font-black text-white uppercase tracking-wider">
                {STUDIO_CONFIG.brandName} — Bookings
              </h1>
              <p className="text-metal-400 text-xs sm:text-sm mt-1 font-sans">
                Owner: <strong>{STUDIO_CONFIG.ownerName}</strong> • Direct Phone: <strong>{STUDIO_CONFIG.contact.phone}</strong>
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={loadInquiries}
                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-metal-300 hover:text-white border border-white/12 transition-colors flex items-center gap-1.5 text-xs cursor-pointer font-display uppercase tracking-wider"
                title="Refresh Inquiries"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Refresh</span>
              </button>
              {inquiries.length > 0 && (
                <button
                  onClick={clearAllInquiries}
                  className="p-2.5 rounded-xl bg-crimson/10 hover:bg-crimson/20 text-crimson-light border border-crimson/30 transition-colors flex items-center gap-1.5 text-xs font-medium cursor-pointer font-display uppercase tracking-wider"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Clear Local Backup</span>
                </button>
              )}
            </div>
          </div>

          {/* Database Notice Card */}
          <div className="p-6 rounded-2xl bg-studio-900/80 border border-gold/30 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-metal-300 font-sans">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold shrink-0 mt-0.5">
                <Database className="w-5 h-5" />
              </div>
              <div>
                <strong className="text-white block font-headline text-lg uppercase tracking-wide">Primary Database: Private Google Sheet</strong>
                <p className="text-metal-400 mt-0.5 leading-relaxed">
                  All website booking submissions are saved directly to your private Google Sheet. Entries below are mirrored locally in this browser as an auxiliary backup.
                </p>
              </div>
            </div>
            <div className="font-headline text-xl text-gold whitespace-nowrap bg-black/40 px-4 py-2 rounded-xl border border-gold/20">
              Local Entries: {inquiries.length}
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-8">
            {(['all', 'Pending', 'Confirmed', 'Completed', 'Cancelled'] as const).map((tab) => {
              const count = tab === 'all'
                ? inquiries.length
                : inquiries.filter((i) => (i.status || 'Pending') === tab).length;
              const isActive = filter === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-[0.2em] font-display transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gold text-accent-contrast font-bold shadow-glow-gold/20'
                      : 'bg-studio-900 text-metal-300 hover:text-white border border-white/12'
                  }`}
                >
                  {tab} ({count})
                </button>
              );
            })}
          </div>

          {/* Inquiries List */}
          {filteredInquiries.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-studio-900/40 border border-white/12">
              <Clock3 className="w-12 h-12 text-metal-500 mx-auto mb-4" />
              <h3 className="font-headline text-3xl font-bold uppercase text-white mb-1">
                No Local Inquiries Found
              </h3>
              <p className="text-metal-400 text-xs sm:text-sm max-w-md mx-auto font-sans">
                When clients submit consultation requests on the booking form, they will appear here and in your connected Google Sheet.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredInquiries.map((inq) => {
                const cleanPhone = inq.phone.replace(/[^0-9]/g, '');
                const waPhone = cleanPhone.startsWith('91') ? cleanPhone : '91' + cleanPhone;
                const currentStatus = inq.status || 'Pending';

                return (
                  <div
                    key={inq.id}
                    className="p-6 sm:p-8 rounded-2xl bg-studio-900/80 border border-white/12 hover:border-gold/40 transition-all shadow-xl space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/12">
                      <div>
                        <div className="flex items-center gap-3">
                          <h3 className="font-headline text-2xl font-bold uppercase text-white">
                            {inq.name}
                          </h3>
                          <span className={`text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-full border font-display ${
                            currentStatus === 'Pending'
                              ? 'bg-gold/10 text-gold border-gold/30'
                              : currentStatus === 'Confirmed'
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                              : currentStatus === 'Completed'
                              ? 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                              : 'bg-zinc-500/10 text-zinc-400 border-zinc-500/30'
                          }`}>
                            {currentStatus}
                          </span>
                          <span className="font-mono text-xs text-metal-400">
                            {inq.id}
                          </span>
                        </div>
                        <div className="text-xs text-metal-400 mt-0.5 font-sans">
                          Received: {new Date(inq.createdAt).toLocaleString()}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 text-[11px] font-display">
                        {(['Pending', 'Confirmed', 'Completed', 'Cancelled'] as const).map((st) => (
                          <button
                            key={st}
                            onClick={() => updateStatus(inq.id, st)}
                            className={`px-2.5 py-1 rounded-lg uppercase tracking-wider transition-colors cursor-pointer ${
                              currentStatus === st
                                ? 'bg-white/15 text-white font-bold'
                                : 'text-metal-400 hover:text-white bg-transparent'
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                        <button
                          onClick={() => deleteInquiry(inq.id)}
                          className="p-1.5 text-metal-500 hover:text-crimson-light transition-colors ml-2 cursor-pointer"
                          title="Delete from local backup"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-sans">
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-metal-400 flex items-center gap-1 font-display">
                          <Layers className="w-3 h-3 text-gold" /> Tattoo Style
                        </div>
                        <div className="text-white font-medium mt-0.5">{inq.tattooType}</div>
                      </div>

                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-metal-400 flex items-center gap-1 font-display">
                          <MapPin className="w-3 h-3 text-gold" /> Placement & Size
                        </div>
                        <div className="text-white font-medium mt-0.5">{inq.placement} ({inq.tattooSize})</div>
                      </div>

                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-metal-400 flex items-center gap-1 font-display">
                          <Calendar className="w-3 h-3 text-gold" /> Preferred Date
                        </div>
                        <div className="text-white font-medium mt-0.5">{inq.preferredDate}</div>
                      </div>

                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-metal-400 flex items-center gap-1 font-display">
                          <Clock className="w-3 h-3 text-gold" /> Time Window
                        </div>
                        <div className="text-white font-medium mt-0.5">{inq.preferredTime}</div>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-black/40 border border-white/12 text-xs font-sans">
                      <span className="text-[10px] uppercase tracking-wider text-gold font-semibold block mb-1 font-display">
                        Concept / Idea Description:
                      </span>
                      <p className="text-metal-200 leading-relaxed whitespace-pre-wrap font-editorial text-sm italic">"{inq.description}"</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={`https://wa.me/${waPhone}?text=${encodeURIComponent(
                          `Hi ${inq.name}, this is lazer from Lazer Ink Studio regarding your tattoo consultation request (Booking ID: ${inq.id}) for ${inq.tattooType}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-500/30 text-xs font-semibold uppercase tracking-[0.2em] font-display transition-all flex items-center gap-1.5"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp {inq.phone}</span>
                      </a>

                      <a
                        href={`tel:${inq.phone}`}
                        className="px-4 py-2 rounded-xl bg-white/5 hover:bg-gold hover:text-accent-contrast text-metal-200 border border-white/12 text-xs font-semibold uppercase tracking-[0.2em] font-display transition-all flex items-center gap-1.5"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Call {inq.phone}</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>
      </div>
    </PageTransition>
  );
};
