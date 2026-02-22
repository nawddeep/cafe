interface MarqueeTickerProps {
  texts?: string[];
}

const DEFAULT_TEXTS = [
  "STREET FOOD",
  "ARTISAN EATS",
  "RARE FLAVORS",
  "COMMUNITY TABLE",
];

export default function MarqueeTicker({ texts = DEFAULT_TEXTS }: MarqueeTickerProps) {
  const repeatedText = [...texts, ...texts, ...texts, ...texts]
    .map((t) => `${t} · `)
    .join("");

  return (
    <div className="bg-dark overflow-hidden select-none">
      {/* Row 1 - scrolls left */}
      <div className="h-[48px] overflow-hidden flex items-center">
        <div className="marquee-track">
          <span className="font-display text-[28px] text-white uppercase whitespace-nowrap px-2">
            {repeatedText}
          </span>
          <span className="font-display text-[28px] text-white uppercase whitespace-nowrap px-2">
            {repeatedText}
          </span>
        </div>
      </div>
      {/* Row 2 - scrolls right */}
      <div className="h-[48px] overflow-hidden flex items-center">
        <div className="marquee-track-reverse">
          <span className="font-display text-[28px] text-white uppercase whitespace-nowrap px-2">
            {repeatedText}
          </span>
          <span className="font-display text-[28px] text-white uppercase whitespace-nowrap px-2">
            {repeatedText}
          </span>
        </div>
      </div>
    </div>
  );
}