import { Link } from "react-router-dom";
import MarqueeTicker from "./MarqueeTicker";

const FOOD_IMG = "https://mgx-backend-cdn.metadl.com/generate/images/982836/2026-02-22/6829f3f3-7799-4368-a881-7035f0ec5373.png";
const RETRO_TV_IMG = "https://mgx-backend-cdn.metadl.com/generate/images/982836/2026-02-22/f72b851e-05e3-43b9-874b-a4eedf8a93c6.png";
const SERVICES_IMG = "https://mgx-backend-cdn.metadl.com/generate/images/982836/2026-02-22/045be59b-b063-4802-9892-ab2dd721b102.png";

const ArrowRightIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

// Service icons
const SourcingIcon = () => (
  <svg width="100" height="100" viewBox="0 0 100 100" fill="none" stroke="#1C1C1C" strokeWidth="2">
    <circle cx="50" cy="40" r="20" />
    <path d="M35 65 Q35 55 50 55 Q65 55 65 65 V80 H35 Z" />
    <path d="M42 35 Q50 25 58 35" />
    <line x1="50" y1="30" x2="50" y2="20" />
    <circle cx="50" cy="17" r="3" fill="#1C1C1C" />
  </svg>
);

const StylingIcon = () => (
  <svg width="100" height="100" viewBox="0 0 100 100" fill="none" stroke="#1C1C1C" strokeWidth="2">
    <rect x="20" y="25" width="60" height="50" />
    <circle cx="40" cy="50" r="10" />
    <rect x="55" y="40" width="18" height="18" />
    <line x1="20" y1="35" x2="80" y2="35" />
    <circle cx="30" cy="30" r="2" fill="#1C1C1C" />
    <circle cx="38" cy="30" r="2" fill="#1C1C1C" />
  </svg>
);

const ConsultingIcon = () => (
  <svg width="100" height="100" viewBox="0 0 100 100" fill="none" stroke="#1C1C1C" strokeWidth="2">
    <path d="M20 70 L50 30 L80 70 Z" />
    <circle cx="50" cy="52" r="8" />
    <line x1="50" y1="60" x2="50" y2="65" />
    <line x1="35" y1="70" x2="65" y2="70" strokeWidth="2.5" />
    <path d="M45 45 Q50 38 55 45" />
  </svg>
);

const DeliveryIcon = () => (
  <svg width="100" height="100" viewBox="0 0 100 100" fill="none" stroke="#1C1C1C" strokeWidth="2">
    <rect x="15" y="35" width="45" height="30" />
    <path d="M60 45 H78 L85 55 V65 H60 Z" />
    <circle cx="32" cy="70" r="7" />
    <circle cx="72" cy="70" r="7" />
    <line x1="39" y1="65" x2="65" y2="65" />
  </svg>
);

/* ═══════════════════════════════════════
   TAGLINE BANNER
   ═══════════════════════════════════════ */
export function TaglineBanner() {
  return (
    <div>
      <section className="bg-cream py-16 md:py-[100px]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex justify-center">
          <h2 className="font-display italic text-dark text-center text-[36px] md:text-[60px] lg:text-[80px] leading-[1.1] max-w-[1000px]">
            "your kitchen isn't boring — it's just not fork & find"
          </h2>
        </div>
      </section>
      <MarqueeTicker />
    </div>
  );
}

/* ═══════════════════════════════════════
   ABOUT SECTION
   ═══════════════════════════════════════ */
export function AboutSection() {
  return (
    <section className="bg-cream py-16 md:py-[100px]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Left Column - Images */}
          <div className="flex flex-col gap-8">
            <img
              src={RETRO_TV_IMG}
              alt="Retro food TV illustration"
              className="w-full max-w-[350px] h-auto object-contain mx-auto md:mx-0"
            />
            <img
              src={FOOD_IMG}
              alt="Artisan food spread"
              className="w-full h-auto object-cover aspect-[4/5] rounded-sm"
            />
          </div>

          {/* Right Column - Text */}
          <div className="flex flex-col justify-center">
            <h2 className="font-display text-[70px] md:text-[90px] text-dark leading-none mb-8">
              About
            </h2>
            <p className="font-body text-[18px] md:text-[20px] font-semibold text-dark mb-4 leading-snug">
              FORK & FIND isn't your typical food shop.
            </p>
            <p className="font-body text-[15px] md:text-[16px] text-dark/80 leading-relaxed mb-8">
              It's a club — a living, breathing space where flavors, stories and people come together. 
              Born from a shared obsession with forgotten recipes and market finds, Fork & Find celebrates 
              food culture, the beauty of artisan ingredients, and community. Here, food isn't a trend: 
              it's a way of life.
            </p>
            <div>
              <Link
                to="/about"
                className="inline-block border-2 border-dark text-dark font-body text-[14px] uppercase tracking-[0.1em] px-8 py-3 hover:bg-dark hover:text-cream transition-colors duration-200 no-underline"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   SERVICES SECTION
   ═══════════════════════════════════════ */
export function ServicesSection() {
  return (
    <section className="bg-cream py-16 md:py-[100px]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Left Column - Text */}
          <div className="order-2 md:order-1 flex flex-col justify-center">
            <h2 className="font-display text-[70px] md:text-[90px] text-dark leading-none mb-8">
              Services
            </h2>
            <p className="font-body text-[15px] md:text-[16px] text-dark/80 leading-relaxed mb-8">
              From sourcing rare pantry items to creative food styling, from consulting on restaurant 
              spaces to special deliveries, our services fill your tables and spaces with energy, 
              flavor and personality.
            </p>
            <div className="mb-10">
              <Link
                to="/about"
                className="inline-block border-2 border-dark text-dark font-body text-[14px] uppercase tracking-[0.1em] px-8 py-3 hover:bg-dark hover:text-cream transition-colors duration-200 no-underline"
              >
                Learn More
              </Link>
            </div>
            {/* Service Icons */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              <div className="flex items-center justify-center">
                <SourcingIcon />
              </div>
              <div className="flex items-center justify-center">
                <StylingIcon />
              </div>
              <div className="flex items-center justify-center">
                <ConsultingIcon />
              </div>
              <div className="flex items-center justify-center">
                <DeliveryIcon />
              </div>
            </div>
          </div>

          {/* Right Column - Illustration */}
          <div className="order-1 md:order-2 flex items-center justify-center">
            <img
              src={SERVICES_IMG}
              alt="Services illustration"
              className="w-full max-w-[500px] h-auto object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   EVENTS SECTION
   ═══════════════════════════════════════ */
export function EventsSection() {
  return (
    <section className="bg-cream py-16 md:py-[100px]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Section Title - stylized */}
        <div className="mb-12 flex justify-center">
          <h2 className="font-display italic text-[56px] md:text-[80px] text-dark leading-none text-center">
            Next Events
          </h2>
        </div>

        {/* Event Card */}
        <a
          href="https://www.instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-dark text-cream p-6 md:p-8 hover:bg-dark/90 transition-colors duration-200 no-underline"
        >
          {/* Desktop: 3 columns */}
          <div className="hidden md:grid grid-cols-[1fr_1fr_auto] items-center gap-8">
            <h3 className="font-display text-[48px] text-cream leading-none">
              OPEN MARKET
            </h3>
            <div className="flex flex-col gap-1">
              <span className="font-body text-[15px] text-cream/90">28–29 MARCH</span>
              <span className="font-body text-[14px] text-cream/70">Via della Cucina 12, Milan</span>
            </div>
            <div className="text-cream">
              <ArrowRightIcon />
            </div>
          </div>

          {/* Mobile: stacked */}
          <div className="flex md:hidden flex-col gap-4">
            <h3 className="font-display text-[36px] text-cream leading-none">
              OPEN MARKET
            </h3>
            <div className="flex flex-col gap-1">
              <span className="font-body text-[14px] text-cream/90">28–29 MARCH</span>
              <span className="font-body text-[13px] text-cream/70">Via della Cucina 12, Milan</span>
            </div>
            <div className="self-end text-cream">
              <ArrowRightIcon />
            </div>
          </div>
        </a>

        {/* CTA */}
        <div className="mt-10 flex justify-center">
          <Link
            to="/events"
            className="inline-block border-2 border-dark text-dark font-body text-[14px] uppercase tracking-[0.1em] px-10 py-4 hover:bg-dark hover:text-cream transition-colors duration-200 no-underline"
          >
            Discover More
          </Link>
        </div>
      </div>
    </section>
  );
}