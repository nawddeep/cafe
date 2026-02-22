import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface SubPageProps {
  title: string;
  description: string;
}

export default function SubPage({ title, description }: SubPageProps) {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main className="pt-[100px] md:pt-[120px] pb-12 md:pb-[80px]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <h1 className="font-display text-[60px] md:text-[100px] text-dark leading-none mb-6">
            {title}
          </h1>
          <p className="font-body text-[16px] md:text-[18px] text-dark/70 max-w-[600px] leading-relaxed">
            {description}
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}