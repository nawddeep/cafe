import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const categories = [
  { name: "Recipe Cards & Food Art", slug: "recipe-art" },
  { name: "Kitchen Accessories", slug: "kitchen" },
  { name: "Pantry Finds", slug: "pantry" },
  { name: "Tableware & Lights", slug: "tableware" },
  { name: "Special Deals", slug: "deals" },
];

export default function ShopPage() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main className="pt-[100px] md:pt-[120px] pb-12 md:pb-[80px]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <h1 className="font-display text-[60px] md:text-[100px] text-dark leading-none mb-8">
            Shop
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/shop/category/${cat.slug}`}
                className="bg-dark text-cream p-8 flex items-center justify-center min-h-[200px] hover:scale-[1.02] transition-transform duration-200 no-underline"
              >
                <span className="font-display text-[28px] text-center">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}