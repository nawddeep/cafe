import { useParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const categoryInfo: Record<string, { title: string; description: string }> = {
  "recipe-art": {
    title: "Recipe Cards & Food Art",
    description: "Beautifully illustrated recipe cards and food-inspired art prints for your kitchen walls.",
  },
  kitchen: {
    title: "Kitchen Accessories",
    description: "Handpicked tools, utensils, and accessories that make cooking a joy.",
  },
  pantry: {
    title: "Pantry Finds",
    description: "Rare ingredients, artisan preserves, and specialty items sourced from around the world.",
  },
  tableware: {
    title: "Tableware & Lights",
    description: "Curated tableware, candles, and lighting to set the perfect dining atmosphere.",
  },
  deals: {
    title: "Special Deals",
    description: "Limited-time offers on our favorite finds. Grab them before they're gone.",
  },
};

export default function ShopCategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const info = categoryInfo[slug || ""] || {
    title: "Category",
    description: "Explore our curated collection.",
  };

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main className="pt-[100px] md:pt-[120px] pb-12 md:pb-[80px]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <h1 className="font-display text-[60px] md:text-[100px] text-dark leading-none mb-6">
            {info.title}
          </h1>
          <p className="font-body text-[16px] md:text-[18px] text-dark/70 max-w-[600px] leading-relaxed mb-10">
            {info.description}
          </p>
          <p className="font-body text-[14px] text-dark/50 italic">
            Products coming soon...
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}