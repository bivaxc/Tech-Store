"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FiMoreVertical, FiShoppingCart, FiUser, FiX } from "react-icons/fi";
import { useProductStore } from "@/app/_zustand/store";
import toast from "react-hot-toast";
import SearchBar from "@/components/marketplace/SearchBar";
import PromoBanner, { Campaign } from "@/components/marketplace/PromoBanner";
import CategoryTile, { StoreCategory } from "@/components/marketplace/CategoryTile";
import ProductCard, { StoreProduct } from "@/components/marketplace/ProductCard";
import BottomNav from "@/components/marketplace/BottomNav";

// Store catalogue categories. Replace these image URLs when your final product photography is ready.
const categories: StoreCategory[] = [
  { name: "Development boards", slug: "development-boards", image: "https://upload.wikimedia.org/wikipedia/commons/3/38/Arduino_Uno_-_R3.jpg" },
  { name: "Sensors", slug: "sensors", image: "https://img.drz.lazcdn.com/static/lk/p/4d4cd22feb9ae3fe4669fd3b47a5eb65.jpg_720x720q80.jpg" },
  { name: "GSM & wireless", slug: "wireless-gsm", image: "https://cdn.awsli.com.br/800x800/78/78150/produto/16969881/6b952235a6.jpg" },
  { name: "Power modules", slug: "power-modules", image: "https://down-br.img.susercontent.com/file/br-11134207-7qukw-lhtkfx4eruk77a" },
  { name: "Tools", slug: "tools-accessories", image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=700&q=85" },
  { name: "Project essentials", slug: "project-essentials", image: "https://sabuyall.co.za/cdn/shop/products/breadboard_400pts_1200x1200.jpg?v=1557232298" },
];

// Campaign content is kept separate so promotions can be changed without editing the layout.
const campaigns: Campaign[] = [
  { badge: "CLEARANCE SALE", title: "Clearance Sale, Bigger Savings", description: "Great finds for your next electronics project.", href: "/shop", from: "From selected components", theme: "green" },
  { badge: "BUILD SOMETHING", title: "Big ideas start with the right parts", description: "Boards, sensors and modules in one place.", href: "/shop", from: "Explore development boards", theme: "blue" },
  { badge: "WORKBENCH PICKS", title: "Upgrade your workbench", description: "Practical tools and accessories for every build.", href: "/shop", from: "Shop tools & accessories", theme: "purple" },
];

type ProductInput = StoreProduct & { oldPrice?: number };

const normaliseImage = (value?: string) => {
  if (!value) return "/product_placeholder.jpg";
  return /^https?:\/\//i.test(value) || value.startsWith("/") ? value : `/${value}`;
};

export default function MarketplaceHome({ products }: { products: ProductInput[] }) {
  const router = useRouter();
  const carouselRef = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const cartCount = useProductStore((state) => state.allQuantity);
  const addToCart = useProductStore((state) => state.addToCart);

  const safeProducts = useMemo(
    () => (Array.isArray(products) ? products : []).filter((item) => item && item.id && item.slug).map((item) => ({ ...item, mainImage: normaliseImage(item.mainImage), price: Number(item.price) || 0, inStock: Number(item.inStock) || 0 })),
    [products]
  );

  useEffect(() => {
    const closeMenu = (event: MouseEvent | TouchEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) setMenuOpen(false);
    };
    const closeOnScroll = () => setMenuOpen(false);
    document.addEventListener("mousedown", closeMenu);
    document.addEventListener("touchstart", closeMenu);
    window.addEventListener("scroll", closeOnScroll, { passive: true });
    return () => {
      document.removeEventListener("mousedown", closeMenu);
      document.removeEventListener("touchstart", closeMenu);
      window.removeEventListener("scroll", closeOnScroll);
    };
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlide((current) => {
        const next = (current + 1) % campaigns.length;
        const node = carouselRef.current;
        const card = node?.firstElementChild as HTMLElement | null;
        if (node && card) node.scrollTo({ left: next * (card.offsetWidth + 12), behavior: "smooth" });
        return next;
      });
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  const updateSlideFromScroll = () => {
    const node = carouselRef.current;
    const card = node?.firstElementChild as HTMLElement | null;
    if (!node || !card) return;
    setSlide(Math.max(0, Math.min(campaigns.length - 1, Math.round(node.scrollLeft / (card.offsetWidth + 12)))));
  };

  const add = (product: StoreProduct) => {
    if (!product.id || product.inStock <= 0) {
      toast.error("Currently unavailable");
      return;
    }
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.mainImage || "/product_placeholder.jpg",
      amount: 1,
    });
    toast.success("Added to cart");
  };

  return (
    <main className="ts-market">
      <div className="ts-market-sticky">
        <div className="ts-market-search-wrap">
          <SearchBar onSearch={(query) => router.push(`/search?search=${encodeURIComponent(query)}`)} />
        </div>
      </div>

      <div className="ts-market-content">
        <section className="ts-market-section ts-promotions" aria-label="Promotions">
          <h1 className="ts-section-title">Clearance Sale, Bigger Savings</h1>
          <div ref={carouselRef} onScroll={updateSlideFromScroll} className="ts-promo-track">
            {campaigns.map((campaign, index) => {
              const featured = safeProducts.slice(index * 3, index * 3 + 3);
              return <PromoBanner key={campaign.badge} campaign={campaign} products={featured.length ? featured : safeProducts.slice(0, 3)} />;
            })}
          </div>
          <div className="ts-promo-dots" aria-label="Promotion slides">
            {campaigns.map((campaign, index) => (
              <button key={campaign.badge} type="button" aria-label={`Show promotion ${index + 1}`} aria-current={slide === index ? "true" : undefined}
                onClick={() => {
                  setSlide(index);
                  const node = carouselRef.current;
                  const card = node?.firstElementChild as HTMLElement | null;
                  if (node && card) node.scrollTo({ left: index * (card.offsetWidth + 12), behavior: "smooth" });
                }} />
            ))}
          </div>
        </section>

        <section className="ts-market-section">
          <h2 className="ts-section-title">Find all your essentials in one place</h2>
          <div className="ts-category-grid">
            {categories.map((category) => <CategoryTile key={category.slug} category={category} />)}
          </div>
        </section>

        <section className="ts-market-section ts-recommended">
          <div className="ts-section-heading-row">
            <h2 className="ts-section-title">Recommended for you</h2>
            <button type="button" aria-label="View all products" onClick={() => router.push("/shop")} className="ts-view-all"><span>→</span></button>
          </div>
          {safeProducts.length ? (
            <div className="ts-product-track">
              {safeProducts.slice(0, 12).map((product) => <ProductCard key={product.id} product={product} onAdd={add} />)}
            </div>
          ) : (
            <div className="ts-empty-products">
              <p>Products will appear here when they are published in the catalogue.</p>
              <button type="button" onClick={() => router.push("/shop")}>Browse catalogue</button>
            </div>
          )}
        </section>
      </div>

      <BottomNav cartCount={cartCount} />
    </main>
  );
}
