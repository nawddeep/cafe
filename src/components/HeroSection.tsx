const CHEF_IMG = "https://mgx-backend-cdn.metadl.com/generate/images/982836/2026-02-22/5ce70c56-cab9-4418-9999-9aa9ffe7a51c.png";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-cream overflow-hidden pt-[72px] md:pt-0">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 h-[calc(100vh-72px)] md:h-screen relative">
        {/* Desktop Layout */}
        <div className="hidden md:flex flex-col justify-center h-full">
          <p className="font-body italic text-[20px] text-dark/70 mb-2">
            Welcome to
          </p>
          <h1 className="font-display text-dark leading-[0.9] tracking-tight">
            <span className="block text-[clamp(80px,12vw,160px)]">FORK & FIND</span>
            <span className="block text-[clamp(80px,12vw,160px)]">FOODIE CLUB</span>
          </h1>
        </div>

        {/* Desktop Chef Image */}
        <img
          src={CHEF_IMG}
          alt="Chef illustration"
          className="hidden md:block absolute right-0 bottom-0 h-[70vh] w-auto object-contain pointer-events-none select-none"
        />

        {/* Mobile Layout */}
        <div className="flex md:hidden flex-col items-center justify-center h-full">
          <p className="font-body italic text-[18px] text-dark/70 mb-3">
            Welcome to
          </p>
          <h1 className="font-display text-dark text-center leading-[0.9] tracking-tight">
            <span className="block text-[72px]">FORK & FIND</span>
            <span className="block text-[72px]">FOODIE CLUB</span>
          </h1>
          <img
            src={CHEF_IMG}
            alt="Chef illustration"
            className="mt-6 h-[40vh] w-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
}