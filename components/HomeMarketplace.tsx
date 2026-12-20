"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import SearchBar from "./SearchBar";
import PromoBanner from "./PromoBanner";
import CategoryTile, { StoreCategory } from "./CategoryTile";
import HomeProductCard from "./HomeProductCard";

type StoreProduct = { id: string; title: string; price: number; mainImage?: string; slug: string; inStock: number };
const categories: StoreCategory[] = [
  { title: "Development Boards", slug: "development-boards", image: "https://upload.wikimedia.org/wikipedia/commons/3/38/Arduino_Uno_-_R3.jpg" },
  { title: "Sensors", slug: "sensors", image: "https://img.drz.lazcdn.com/static/lk/p/4d4cd22feb9ae3fe4669fd3b47a5eb65.jpg_720x720q80.jpg" },
  { title: "GSM & Wireless", slug: "wireless-gsm", image: "https://cdn.awsli.com.br/800x800/78/78150/produto/16969881/6b952235a6.jpg" },
  { title: "Power Modules", slug: "power-modules", image: "https://down-br.img.susercontent.com/file/br-11134207-7qukw-lhtkfx4eruk77a" },
  { title: "Tools", slug: "tools-accessories", image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=700&q=80" },
  { title: "Project Essentials", slug: "project-essentials", image: "https://sabuyall.co.za/cdn/shop/products/breadboard_400pts_1200x1200.jpg?v=1557232298" },
];

export default function HomeMarketplace({ products }: { products: StoreProduct[] }) {
  return (
    <main className="marketplace-home min-h-screen bg-white pb-5 text-[#282828]">
      <div className="mx-auto max-w-[520px] space-y-6 px-4 pb-6 pt-3 md:max-w-6xl md:px-8">
        <div className="sticky top-[72px] z-30 -mx-4 bg-white px-4 py-2 md:static md:mx-0 md:px-0">
          <SearchBar />
        </div>
        <PromoBanner products={products} />
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="max-w-[280px] text-[19px] font-extrabold leading-tight tracking-tight">Find all your essentials in one place</h2>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {categories.map((category) => <CategoryTile key={category.slug} category={category} />)}
          </div>
        </section>
        <section>
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-[20px] font-extrabold tracking-tight">Recommended for you</h2>
            <Link href="/shop" aria-label="View all recommended products" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#282828] text-white"><FiArrowRight /></Link>
          </div>
          {products.length ? (
            <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {products.slice(0, 12).map((product) => <HomeProductCard key={product.id} product={product} />)}
            </div>
          ) : (
            <div className="rounded-2xl bg-[#f7f7f7] p-5 text-sm text-[#777]">Products will appear here when they are published in the catalogue.</div>
          )}
        </section>
      </div>
    </main>
  );
}
