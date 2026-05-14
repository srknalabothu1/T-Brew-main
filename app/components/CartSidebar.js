"use client";
import { useState } from "react";
import { siteConfig } from "../data/siteConfig";

// Promo codes — edit here or move to Google Sheet later
const PROMO_CODES = {
  TBREW15: 15,
  WELCOME10: 10,
  CURRY20: 20,
};

export default function CartSidebar({ cart, cartCount, cartTotal, onClose, onUpdateQty, onRemove, onClear }) {
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState("");

  const discountPct = appliedPromo ? PROMO_CODES[appliedPromo] : 0;
  const discountAmt = (cartTotal * discountPct) / 100;
  const finalTotal = cartTotal - discountAmt;

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoError("");
    } else {
      setPromoError("Invalid promo code. Try TBREW15");
      setAppliedPromo(null);
    }
  };

  const handleWhatsAppOrder = () => {
    const divider = "--------------------------------";
    const itemLines = cart
      .map(
        (item) =>
          `*${item.name}*\n` +
          `  Qty: ${item.qty}  |  Unit: ${item.price}\n` +
          `  Subtotal: £${(parseFloat(item.price.replace("£", "")) * item.qty).toFixed(2)}`
      )
      .join("\n\n");

    const message =
      `*T-BREW RESTAURANT*\n` +
      `4-6 Albert Road, Blackpool\n` +
      `${divider}\n\n` +
      `*ORDER REQUEST*

` +
      itemLines +
      `\n\n${divider}\n` +
      `Subtotal: £${cartTotal.toFixed(2)}\n` +
      (appliedPromo ? `Promo (${appliedPromo} -${discountPct}%): -£${discountAmt.toFixed(2)}\n` : "") +
      `*TOTAL: £${finalTotal.toFixed(2)}*\n` +
      `${divider}\n\n` +
      `Please confirm my order.\n\nThank you!`;

    window.open(siteConfig.whatsapp.url(message), "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-zinc-900 w-full max-w-sm h-full flex flex-col shadow-2xl border-l border-white/10">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <h3 className="text-xl font-bold">
            Your Order{" "}
            {cartCount > 0 && <span className="text-orange-400">({cartCount})</span>}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl font-bold">✕</button>
        </div>

        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-500">
            <div className="text-5xl mb-4">🛒</div>
            <p className="font-semibold">Your cart is empty</p>
            <p className="text-sm mt-1">Add items from the menu</p>
            <a
              href="#menu"
              onClick={onClose}
              className="mt-6 bg-orange-500 hover:bg-orange-600 px-6 py-2 rounded-full text-white text-sm font-semibold transition-colors"
            >
              Browse Menu
            </a>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {cart.map((item) => (
                <div key={item.name} className="flex gap-4 items-start bg-zinc-800 rounded-2xl p-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm truncate">{item.name}</p>
                    <p className="text-orange-400 text-sm font-bold">{item.price}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <button
                        onClick={() => onUpdateQty(item.name, -1)}
                        className="w-7 h-7 rounded-full bg-zinc-700 hover:bg-orange-500 flex items-center justify-center text-sm font-bold transition-colors"
                      >−</button>
                      <span className="text-sm font-semibold">{item.qty}</span>
                      <button
                        onClick={() => onUpdateQty(item.name, 1)}
                        className="w-7 h-7 rounded-full bg-zinc-700 hover:bg-orange-500 flex items-center justify-center text-sm font-bold transition-colors"
                      >+</button>
                    </div>
                  </div>
                  <button
                    onClick={() => onRemove(item.name)}
                    className="text-gray-500 hover:text-red-400 text-lg mt-1 transition-colors"
                  >✕</button>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="px-6 py-5 border-t border-white/10 space-y-3">

              {/* Promo code */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Promo code (e.g. TBREW15)"
                  value={promoInput}
                  onChange={(e) => { setPromoInput(e.target.value); setPromoError(""); }}
                  className="flex-1 bg-zinc-800 border border-white/10 rounded-xl px-3 py-2 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-orange-400"
                />
                <button
                  onClick={applyPromo}
                  className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-xl text-sm font-semibold transition-colors"
                >
                  Apply
                </button>
              </div>
              {promoError && <p className="text-red-400 text-xs">{promoError}</p>}
              {appliedPromo && (
                <div className="flex justify-between items-center bg-green-900/30 border border-green-500/30 rounded-xl px-3 py-2">
                  <span className="text-green-400 text-sm font-semibold">Code: {appliedPromo} (-{discountPct}%)</span>
                  <button onClick={() => { setAppliedPromo(null); setPromoInput(""); }} className="text-gray-500 hover:text-red-400 text-xs">Remove</button>
                </div>
              )}

              {/* Totals */}
              <div className="space-y-1 pt-1">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Subtotal</span>
                  <span>£{cartTotal.toFixed(2)}</span>
                </div>
                {appliedPromo && (
                  <div className="flex justify-between text-sm">
                    <span className="text-green-400">Discount ({discountPct}% off)</span>
                    <span className="text-green-400">-£{discountAmt.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between items-center pt-1 border-t border-white/10">
                  <span className="text-gray-400 font-semibold">Total</span>
                  <span className="text-xl font-extrabold text-orange-400">£{finalTotal.toFixed(2)}</span>
                </div>
              </div>
              <button
                onClick={handleWhatsAppOrder}
                className="w-full bg-green-600 hover:bg-green-700 py-3 rounded-full font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Place Order via WhatsApp
              </button>
              <button
                onClick={onClear}
                className="w-full border border-white/20 hover:border-red-400 hover:text-red-400 py-2 rounded-full text-sm text-gray-400 transition-colors"
              >
                Clear Cart
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
