import { useState } from "react";
import { Link } from "react-router-dom";

const CHEF_IMG = "https://mgx-backend-cdn.metadl.com/generate/images/982836/2026-02-22/5ce70c56-cab9-4418-9999-9aa9ffe7a51c.png";

function NewsletterForm({ id }: { id: string }) {
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && agreed) {
      alert("Thank you for subscribing!");
      setEmail("");
      setAgreed(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-[480px]" id={id}>
      <p className="font-body text-[15px] text-cream/90 mb-4">
        Stay updated — subscribe to our newsletter
      </p>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email address"
        className="w-full bg-transparent border border-cream/40 text-cream placeholder:text-cream/40 font-body text-[14px] px-4 py-3 mb-3 outline-none focus:border-cream transition-colors duration-200"
        required
      />
      <label className="flex items-start gap-2 mb-4 cursor-pointer">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="mt-1 accent-cream"
          required
        />
        <span className="font-body text-[12px] text-cream/70 leading-snug">
          I have read and accepted the Privacy Policy
        </span>
      </label>
      <button
        type="submit"
        className="border border-cream text-cream font-body text-[13px] uppercase tracking-[0.1em] px-6 py-2 !bg-transparent hover:!bg-cream hover:text-dark transition-colors duration-200"
      >
        Subscribe
      </button>
    </form>
  );
}

export default function Footer() {
  return (
    <footer className="bg-dark text-cream">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-16 md:py-[100px]">
        {/* Top Heading + Chef */}
        <div className="relative mb-16 md:mb-20">
          <h2 className="font-display text-[48px] md:text-[72px] text-cream leading-[1.1] max-w-[700px]">
            thanks for eating with us!
          </h2>
          <img
            src={CHEF_IMG}
            alt="Chef waving"
            className="hidden md:block absolute right-0 top-0 h-[200px] w-auto object-contain opacity-90"
          />
        </div>

        {/* Contact Block */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-16 mb-8">
          <a
            href="mailto:hello@forkandfind.it"
            className="font-body text-[14px] text-cream hover:text-cream/70 transition-colors duration-200 no-underline"
          >
            hello@forkandfind.it
          </a>
          <a
            href="https://wa.me/39123456789"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-[14px] text-cream hover:text-cream/70 transition-colors duration-200 no-underline"
          >
            WA +39 123 456 789
          </a>
          <a
            href="https://maps.google.com/?q=Via+della+Cucina+12+Milano"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-[14px] text-cream hover:text-cream/70 transition-colors duration-200 no-underline"
          >
            Via della Cucina 12, Milano
          </a>
        </div>

        <p className="font-body text-[11px] uppercase tracking-[0.15em] text-cream/50 font-bold mb-12">
          By Appointment Only
        </p>

        {/* Newsletter - Desktop */}
        <div className="hidden md:block mb-16">
          <NewsletterForm id="newsletter-desktop" />
        </div>

        {/* Newsletter - Mobile */}
        <div className="block md:hidden mb-12">
          <NewsletterForm id="newsletter-mobile" />
        </div>

        {/* Bottom Section */}
        <div className="border-t border-cream/20 pt-8 flex flex-col items-center gap-6">
          {/* Logo */}
          <Link to="/" className="no-underline">
            <span className="font-display text-[32px] text-cream tracking-wide">
              FORK & FIND
            </span>
          </Link>

          {/* Social */}
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-[13px] uppercase tracking-[0.1em] text-cream hover:text-cream/70 transition-colors duration-200 no-underline"
          >
            IG
          </a>

          {/* Legal Links Row 1 */}
          <div className="flex flex-wrap justify-center gap-2 font-body text-[12px] text-cream/60">
            <Link to="/about" className="hover:text-cream transition-colors no-underline text-cream/60">Privacy Policy</Link>
            <span>·</span>
            <Link to="/about" className="hover:text-cream transition-colors no-underline text-cream/60">Cookie Policy</Link>
            <span>·</span>
            <Link to="/about" className="hover:text-cream transition-colors no-underline text-cream/60">Terms & Conditions</Link>
          </div>

          {/* Legal Links Row 2 */}
          <div className="flex flex-wrap justify-center gap-2 font-body text-[12px] text-cream/60">
            <Link to="/shipping" className="hover:text-cream transition-colors no-underline text-cream/60">Shipping</Link>
            <span>·</span>
            <Link to="/returns-refunds" className="hover:text-cream transition-colors no-underline text-cream/60">Returns & Refunds</Link>
          </div>

          {/* Credits */}
          <p className="font-body text-[11px] text-cream/40 mt-2">
            Branding & Website by Fork & Find Studio
          </p>
        </div>
      </div>
    </footer>
  );
}