"use client";
import TBrewLogo from "./TBrewLogo";
import PromoBanner from "./PromoBanner";

export default function Header({ cartCount, onCartOpen, mobileNavOpen, onMobileToggle }) {
  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <PromoBanner />
      <div className="bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#home"><TBrewLogo size="sm" /></a>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-8">
          {["home", "menu", "about", "contact"].map((s) => (
            <a key={s} href={`#${s}`} className="capitalize hover:text-orange-400 transition-colors">
              {s}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* Cart icon */}
          <button onClick={onCartOpen} className="relative p-2 hover:text-orange-400 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.4 7h12.8M7 13L5.4 5M10 21a1 1 0 100-2 1 1 0 000 2zm7 0a1 1 0 100-2 1 1 0 000 2z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>

          <a href="#menu" className="hidden md:inline-block bg-orange-500 hover:bg-orange-600 px-5 py-2 rounded-full transition-colors text-sm font-semibold">
            Order Now
          </a>

          {/* Mobile hamburger */}
          <button onClick={onMobileToggle} className="md:hidden p-2">
            <div className={`w-5 h-0.5 bg-white mb-1 transition-all ${mobileNavOpen ? "rotate-45 translate-y-1.5" : ""}`} />
            <div className={`w-5 h-0.5 bg-white mb-1 transition-all ${mobileNavOpen ? "opacity-0" : ""}`} />
            <div className={`w-5 h-0.5 bg-white transition-all ${mobileNavOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileNavOpen && (
        <div className="md:hidden bg-zinc-900 border-t border-white/10 px-6 py-4 flex flex-col gap-4">
          {["home", "menu", "about", "contact"].map((s) => (
            <a key={s} href={`#${s}`} onClick={onMobileToggle} className="capitalize text-lg hover:text-orange-400 transition-colors">
              {s}
            </a>
          ))}
          <a href="#menu" onClick={onMobileToggle} className="bg-orange-500 hover:bg-orange-600 px-5 py-2 rounded-full text-center font-semibold transition-colors">
            Order Now
          </a>
        </div>
      )}
      </div>
    </header>
  );
}
