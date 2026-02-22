import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main className="pt-[100px] md:pt-[120px] pb-12 md:pb-[80px]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col items-center justify-center min-h-[50vh]">
          <h1 className="font-display text-[100px] md:text-[160px] text-dark leading-none mb-4">
            404
          </h1>
          <p className="font-body text-[16px] md:text-[18px] text-dark/70 mb-8 text-center">
            Oops! This page doesn't exist yet.
          </p>
          <Link
            to="/"
            className="inline-block border-2 border-dark text-dark font-body text-[14px] uppercase tracking-[0.1em] px-8 py-3 hover:bg-dark hover:text-cream transition-colors duration-200 no-underline"
          >
            Back to Home
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}