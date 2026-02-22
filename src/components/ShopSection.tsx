import { useRef } from "react";
import { Link } from "react-router-dom";

const ArrowLeft = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

const ArrowRight = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

// SVG Icons for categories
const FrameIcon = () => (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none" stroke="#F2EDE4" strokeWidth="2">
    <rect x="10" y="10" width="60" height="60" />
    <rect x="18" y="18" width="44" height="44" />
    <line x1="22" y1="40" x2="58" y2="40" />
    <circle cx="40" cy="34" r="6" />
    <path d="M26 52 L34 44 L42 50 L50 38 L58 48" />
  </svg>
);

const ForkKnifeIcon = () => (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none" stroke="#F2EDE4" strokeWidth="2">
    <path d="M25 15 V35 M25 35 V65" strokeWidth="2.5" />
    <path d="M20 15 V28 Q20 33 25 33 Q30 33 30 28 V15" />
    <path d="M50 15 V65" strokeWidth="2.5" />
    <path d="M50 15 Q60 20 58 35 Q56 42 50 42" />
  </svg>
);

const JarIcon = () => (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none" stroke="#F2EDE4" strokeWidth="2">
    <rect x="24" y="20" width="32" height="8" rx="0" />
    <path d="M22 28 Q20 28 20 32 V60 Q20 65 25 65 H55 Q60 65 60 60 V32 Q60 28 58 28" />
    <line x1="30" y1="40" x2="30" y2="55" />
    <line x1="40" y1="38" x2="40" y2="55" />
    <line x1="50" y1="42" x2="50" y2="55" />
  </svg>
);

const CandleIcon = () => (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none" stroke="#F2EDE4" strokeWidth="2">
    <rect x="30" y="30" width="20" height="35" />
    <line x1="40" y1="30" x2="40" y2="22" />
    <ellipse cx="40" cy="18" rx="4" ry="6" fill="#F2EDE4" />
    <line x1="25" y1="65" x2="55" y2="65" strokeWidth="2.5" />
    <path d="M20 68 H60" strokeWidth="2" />
  </svg>
);

const TagIcon = () => (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none" stroke="#F2EDE4" strokeWidth="2">
    <path d="M15 15 H42 L65 40 L40 65 L15 42 Z" />
    <circle cx="28" cy="28" r="4" fill="#F2EDE4" />
    <line x1="35" y1="38" x2="48" y2="51" />
    <line x1="30" y1="43" x2="43" y2="56" />
  </svg>
);

const categories = [
  { name: "Recipe Cards & Food Art", slug: "recipe-art", Icon: FrameIcon },
  { name: "Kitchen Accessories", slug: "kitchen", Icon: ForkKnifeIcon },
  { name: "Pantry Finds", slug: "pantry", Icon: JarIcon },
  { name: "Tableware & Lights", slug: "tableware", Icon: CandleIcon },
  { name: "Special Deals", slug: "deals", Icon: TagIcon },
];

export default function ShopSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="bg-cream py-16 md:py-[80px]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <h2 className="font-display text-[60px] md:text-[80px] text-dark leading-none mb-10">
          Shop
        </h2>

        {/* Category text links */}
        <div className="flex flex-wrap gap-3 md:gap-4 mb-8">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/shop/category/${cat.slug}`}
              className="font-body text-[12px] md:text-[13px] uppercase tracking-[0.1em] text-dark hover:opacity-60 transition-opacity duration-200 no-underline"
            >
              {cat.name}
            </Link>
          ))}
        </div>

        {/* Carousel with arrows */}
        <div className="relative">
          {/* Arrow buttons */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-0 md:-translate-x-6 z-10 w-10 h-10 flex items-center justify-center bg-cream text-dark border border-dark hover:bg-dark hover:text-cream transition-colors duration-200"
            aria-label="Previous"
          >
            <ArrowLeft />
          </button>
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-0 md:translate-x-6 z-10 w-10 h-10 flex items-center justify-center bg-cream text-dark border border-dark hover:bg-dark hover:text-cream transition-colors duration-200"
            aria-label="Next"
          >
            <ArrowRight />
          </button>

          {/* Cards Row */}
          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto hide-scrollbar px-12 md:px-14 py-2 snap-x snap-mandatory"
          >
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/shop/category/${cat.slug}`}
                className="flex-shrink-0 w-[240px] md:w-[280px] h-[280px] md:h-[320px] bg-dark flex flex-col items-center justify-center gap-4 hover:scale-[1.02] transition-transform duration-200 snap-start no-underline"
              >
                <cat.Icon />
                <span className="font-display text-[20px] md:text-[22px] text-cream text-center px-4">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="mt-10 flex justify-center">
          <Link
            to="/shop"
            className="inline-block border-2 border-dark text-dark font-body text-[14px] uppercase tracking-[0.1em] px-8 py-3 hover:bg-dark hover:text-cream transition-colors duration-200 no-underline"
          >
            Go to Shop
          </Link>
        </div>
      </div>
    </section>
  );
}