import TBrewLogo from "./TBrewLogo";

export default function Hero({ onBookingOpen }) {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center px-6 pt-24">
      <img
        src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1600&auto=format&fit=crop"
        alt="Restaurant"
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />
      <div className="relative z-10 max-w-3xl">
        <div className="flex justify-center mb-6">
          <TBrewLogo size="lg" showCaption />
        </div>
        <h2 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
          Taste the Best <br />Food & Coffee Experience
        </h2>
        <p className="text-gray-300 text-lg mb-8">
          Fresh ingredients, premium coffee, and unforgettable dining moments.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#menu" className="bg-orange-500 hover:bg-orange-600 px-8 py-3 rounded-full font-semibold transition-colors">
            Explore Menu
          </a>
          <button
            onClick={onBookingOpen}
            className="border border-white hover:bg-white hover:text-black px-8 py-3 rounded-full font-semibold transition-colors"
          >
            Book Table
          </button>
        </div>
      </div>
    </section>
  );
}
