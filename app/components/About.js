export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-black">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Image */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop"
            alt="About T-Brew"
            className="rounded-3xl w-full h-96 object-cover"
          />
          <div className="absolute -bottom-6 -right-6 bg-orange-500 rounded-2xl px-6 py-4 text-center hidden md:block shadow-xl">
            <p className="text-2xl font-extrabold">🌟 New</p>
            <p className="text-sm font-medium">& Passionate!</p>
          </div>
        </div>

        {/* Content */}
        <div>
          <p className="uppercase tracking-[5px] text-orange-400 mb-3 text-sm">Our Story</p>
          <h2 className="text-4xl font-extrabold mb-4">
            We're Just Getting Started — and We Need You! 🙏
          </h2>
          <p className="text-gray-400 mb-4 leading-relaxed">
            T-Brew is a brand new restaurant, built on a big dream and an even bigger passion for food.
            We've poured our hearts into every recipe, every detail, and every dish — from bold Indian
            specialties to beloved British classics.
          </p>
          <p className="text-gray-400 mb-4 leading-relaxed">
            As a new restaurant, your support means the world to us. Every visit, every order, and every
            kind word helps us grow and serve you better. We promise to give you the warmest welcome and
            the most delicious experience every single time.
          </p>

          {/* Support Banner */}
          <div className="bg-orange-500/10 border border-orange-500/30 rounded-2xl p-5 mb-6">
            <p className="text-orange-400 font-bold text-lg mb-1">💛 A humble request from our team</p>
            <p className="text-gray-300 text-sm leading-relaxed">
              We are a small, passionate team starting fresh. Your encouragement — a visit, a review, or
              simply spreading the word — means everything to us. Come taste our food, and let us earn
              your trust one plate at a time.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 text-center">
            {[
              ["🍽️", "Fresh Menu"],
              ["❤️", "Made with Love"],
              ["🌟", "Your Support"],
            ].map(([icon, label]) => (
              <div key={label} className="bg-zinc-900 rounded-2xl py-5">
                <p className="text-2xl font-extrabold text-orange-400">{icon}</p>
                <p className="text-gray-400 text-sm mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
