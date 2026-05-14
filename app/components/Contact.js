"use client";
import { siteConfig } from "../data/siteConfig";

const contactInfo = [
  { icon: "📍", title: "Address", lines: ["4-6 Albert Road, Unit 3A", "Blackpool, Lancashire, FY1 4SW"] },
  { icon: "📞", title: "Phone", lines: ["+44 7939 813351"] },
//   {
//     icon: "💬",
//     title: "WhatsApp",
//     lines: ["+44 7939 813351"],
//     href: "https://wa.me/447939813351",
//   },
  { icon: "✉️", title: "Email", lines: ["info@tbrew.co.uk"] },
  { icon: "🕐", title: "Opening Hours", lines: ["Mon–Fri: 11am – 10pm", "Sat–Sun: 10am – 11pm"] },
];

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const name = fd.get("name");
    const email = fd.get("email");
    const subject = fd.get("subject");
    const message = fd.get("message");

    const text = [
      `👋 Hi T-Brew! I'm ${name} (${email}).`,
      subject ? `📌 Subject: ${subject}` : "",
      `\n${message}`,
    ].filter(Boolean).join("\n");

    window.open(siteConfig.whatsapp.url(text), "_blank");
    e.target.reset();
  };

  return (
    <section id="contact" className="py-24 px-6 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <p className="text-center uppercase tracking-[5px] text-orange-400 mb-3 text-sm">Get In Touch</p>
        <h2 className="text-center text-4xl font-extrabold mb-4">Contact Us</h2>
        <p className="text-center text-gray-400 mb-16 max-w-xl mx-auto">
          We'd love to hear from you. Drop us a message or visit us at the restaurant.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact info */}
          <div className="space-y-8">
            {contactInfo.map(({ icon, title, lines, href }) => (
              <div key={title} className="flex gap-4 items-start">
                <div className="text-2xl w-10">{icon}</div>
                <div>
                  <h4 className="font-semibold text-white mb-1">{title}</h4>
                  {lines.map((l) =>
                    href ? (
                      <a key={l} href={href} target="_blank" rel="noopener noreferrer"
                        className="text-orange-400 hover:text-orange-300 text-sm flex items-center gap-1 transition-colors">
                        {l} <span className="text-xs">↗</span>
                      </a>
                    ) : (
                      <p key={l} className="text-gray-400 text-sm">{l}</p>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Contact form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              required
              placeholder="Your Name"
              className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-orange-400"
            />
            <input
              type="email"
              name="email"
              required
              placeholder="Your Email"
              className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-orange-400"
            />
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-orange-400"
            />
            <textarea
              name="message"
              required
              rows={5}
              placeholder="Your message..."
              className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-orange-400 resize-none"
            />
            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 py-3 rounded-full font-semibold transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
