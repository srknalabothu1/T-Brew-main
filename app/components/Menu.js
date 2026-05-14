"use client";
import { useState, useEffect } from "react";
export default function Menu({ onAddToCart }) {
  const [promos, setPromos] = useState([]);
  const [menuCategories, setMenuCategories] = useState([]);
  const [menuLoading, setMenuLoading] = useState(true);

  useEffect(() => {
    fetch("/api/promos")
      .then((r) => r.json())
      .then((data) => setPromos(data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetch("/api/menu")
      .then((r) => r.json())
      .then((data) => { setMenuCategories(data); setMenuLoading(false); })
      .catch(() => setMenuLoading(false));
  }, []);
console.log("Loaded menu categories:", menuCategories);
  return (
    <section id="menu" className="py-24 px-6 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <p className="text-center uppercase tracking-[5px] text-orange-400 mb-3">Our Menu</p>
        <h2 className="text-center text-4xl font-extrabold mb-4">What We Serve</h2>
        <p className="text-center text-gray-400 mb-8 max-w-xl mx-auto">
          A fusion of bold Indian flavours and beloved British classics — crafted fresh every day.
        </p>

        {/* Live Offers Strip */}
        {promos.length > 0 && (
          <div className="mb-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {promos.map((promo, i) => (
              <div
                key={i}
                className="rounded-2xl p-4 flex items-start gap-3 border border-white/10"
                style={{ background: `linear-gradient(135deg, ${promo.theme.from}22, ${promo.theme.to}33)`, borderColor: `${promo.theme.from}55` }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-white font-bold text-xs"
                  style={{ background: promo.theme.from }}
                >
                  %
                </div>
                <div>
                  <span
                    className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full text-white mb-1 inline-block"
                    style={{ background: promo.theme.from }}
                  >
                    {promo.tag}
                  </span>
                  <p className="text-white font-semibold text-sm">{promo.title}</p>
                  <p className="text-gray-400 text-xs mt-0.5">{promo.desc}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {menuLoading ? (
          <div className="text-center text-gray-500 py-20">Loading menu…</div>
        ) : menuCategories.map((cat) => (
          <div key={cat.category} className="mb-16">
            <h3 className="text-2xl font-bold text-orange-400 mb-8 border-b border-white/10 pb-3">
              {cat.category}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {cat.items.map((item) => (
                <div
                  key={item.name}
                  className="bg-zinc-900 rounded-2xl overflow-hidden hover:scale-105 transition-transform duration-300 group flex flex-col"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                      {item.tag}
                    </span>
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-lg font-bold">{item.name}</h4>
                      <span className="text-orange-400 font-bold text-lg">{item.price}</span>
                    </div>
                    <p className="text-gray-400 text-sm mb-4 flex-1">{item.description}</p>
                    <button
                      onClick={() => onAddToCart(item)}
                      className="w-full bg-orange-500 hover:bg-orange-600 py-2 rounded-full text-sm font-semibold transition-colors"
                    >
                      Add to Order
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
