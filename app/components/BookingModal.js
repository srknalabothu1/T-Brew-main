"use client";
import { useState } from "react";

const timeSlots = [
  "12:00 PM","12:30 PM","1:00 PM","1:30 PM","2:00 PM",
  "6:00 PM","6:30 PM","7:00 PM","7:30 PM","8:00 PM","8:30 PM","9:00 PM",
];

const EMPTY = { name: "", phone: "", date: "", time: "", guests: "2", notes: "" };

export default function BookingModal({ onClose }) {
  const [form, setForm] = useState(EMPTY);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const divider = "--------------------------------";
    const message =
      `*TABLE BOOKING REQUEST*\n` +
      `*T-BREW RESTAURANT*\n` +
      `4-6 Albert Road, Blackpool\n` +
      `${divider}\n\n` +
      `*Name:* ${form.name}\n` +
      `*Phone:* ${form.phone}\n` +
      `*Date:* ${form.date}\n` +
      `*Time:* ${form.time}\n` +
      `*Guests:* ${form.guests}\n` +
      (form.notes ? `*Notes:* ${form.notes}\n` : "") +
      `\n${divider}\n` +
      `Please confirm my table booking. Thank you!`;

    window.open(`https://wa.me/447939813351?text=${encodeURIComponent(message)}`, "_blank");
    setSent(true);
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center px-4 overflow-y-auto py-8">
      <div className="bg-zinc-900 rounded-3xl w-full max-w-md p-8 relative shadow-2xl border border-white/10 my-auto">
        <button onClick={onClose} className="absolute top-4 right-5 text-gray-400 hover:text-white text-2xl font-bold">✕</button>

        {sent ? (
          <div className="text-center py-8">
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="text-2xl font-bold text-green-400 mb-2">WhatsApp Opened!</h3>
            <p className="text-gray-400 mb-2">Your booking details are ready to send.</p>
            <p className="text-gray-500 text-sm">Just press <span className="text-white font-semibold">Send</span> in WhatsApp to confirm your table with us!</p>
            <button
              onClick={onClose}
              className="mt-6 bg-orange-500 hover:bg-orange-600 px-6 py-2 rounded-full font-semibold transition-colors"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <p className="uppercase tracking-[4px] text-orange-400 text-xs mb-1">Reserve a Spot</p>
            <h3 className="text-2xl font-bold mb-1">Book a Table</h3>
            <p className="text-gray-500 text-sm mb-6">We'll confirm via WhatsApp</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Full Name</label>
                <input
                  type="text" required placeholder="John Smith"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-zinc-800 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-orange-400"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Phone Number</label>
                <input
                  type="tel" required placeholder="+44 7000 000000"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-zinc-800 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-orange-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Date</label>
                  <input
                    type="date" required
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full bg-zinc-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-400"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Time</label>
                  <select
                    required
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full bg-zinc-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-400"
                  >
                    <option value="">Select</option>
                    {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Number of Guests</label>
                <select
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: e.target.value })}
                  className="w-full bg-zinc-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-400"
                >
                  {[1,2,3,4,5,6,7,8].map((n) => <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Special Requests (optional)</label>
                <textarea
                  rows={2}
                  placeholder="Allergies, high chair, anniversary..."
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="w-full bg-zinc-800 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-orange-400 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 py-3 rounded-full font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Book via WhatsApp
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
