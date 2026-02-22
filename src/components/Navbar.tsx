import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const CartIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 01-8 0" />
  </svg>
);

const HamburgerIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const navLinks = [
  { label: "About", path: "/about" },
  { label: "Menu", path: "/menu" },
  { label: "Shop", path: "/shop" },
  { label: "Events", path: "/events" },
  { label: "Find Us", path: "/find-us" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled ? "bg-cream" : "bg-transparent"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center justify-between h-[72px]">
            {/* Left Links */}
            <div className="flex items-center gap-8">
              {navLinks.slice(0, 3).map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="font-body text-[13px] uppercase tracking-[0.1em] text-dark hover:opacity-60 transition-opacity duration-200 no-underline"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Center Logo */}
            <Link to="/" className="absolute left-1/2 -translate-x-1/2">
              <span className="font-display text-[28px] text-dark tracking-wide leading-none">
                FORK & FIND
              </span>
            </Link>

            {/* Right Links */}
            <div className="flex items-center gap-8">
              {navLinks.slice(3).map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="font-body text-[13px] uppercase tracking-[0.1em] text-dark hover:opacity-60 transition-opacity duration-200 no-underline"
                >
                  {link.label}
                </Link>
              ))}
              <button className="text-dark hover:opacity-60 transition-opacity duration-200" aria-label="Cart">
                <CartIcon />
              </button>
            </div>
          </div>

          {/* Mobile Nav */}
          <div className="flex md:hidden items-center justify-between h-[60px]">
            <button
              onClick={() => setMobileOpen(true)}
              className="text-dark"
              aria-label="Open menu"
            >
              <HamburgerIcon />
            </button>

            <Link to="/">
              <span className="font-display text-[22px] text-dark tracking-wide leading-none">
                FORK & FIND
              </span>
            </Link>

            <button className="text-dark" aria-label="Cart">
              <CartIcon />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-cream transition-transform duration-300 ease-in-out ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 h-[60px]">
          <span className="font-display text-[22px] text-dark tracking-wide">FORK & FIND</span>
          <button onClick={() => setMobileOpen(false)} className="text-dark" aria-label="Close menu">
            <CloseIcon />
          </button>
        </div>
        <div className="flex flex-col items-center justify-center gap-8 pt-20">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileOpen(false)}
              className="font-display text-[48px] text-dark hover:text-accent transition-colors duration-200 no-underline"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}