"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { FiMenu, FiSearch, FiHeart, FiShoppingCart, FiUser, FiHome, FiGrid, FiX, FiPlus, FiArrowRight } from "react-icons/fi";
import { useProductStore } from "@/app/_zustand/store";
import { useWishlistStore } from "@/app/_zustand/wishlistStore";
import { formatUGX } from "@/lib/utils";
import toast from "react-hot-toast";

type Product = { id: string; title: string; price: number; mainImage?: string; slug: string; inStock: number };
const categories = [
  { name: "Development boards", slug: "development-boards", image: "https://upload.wikimedia.org/wikipedia/commons/3/38/Arduino_Uno_-_R3.jpg" },
  { name: "Sensors", slug: "sensors", image: "https://img.drz.lazcdn.com/static/lk/p/4d4cd22feb9ae3fe4669fd3b47a5eb65.jpg_720x720q80.jpg" },
  { name: "GSM & wireless", slug: "wireless-gsm", image: "https://cdn.awsli.com.br/800x800/78/78150/produto/16969881/6b952235a6.jpg" },
  { name: "Power modules", slug: "power-modules", image: "https://down-br.img.susercontent.com/file/br-11134207-7qukw-lhtkfx4eruk77a" },
  { name: "Tools", slug: "tools-accessories", image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=700&q=85" },
  { name: "Project essentials", slug: "project-essentials", image: "https://sabuyall.co.za/cdn/shop/products/breadboard_400pts_1200x1200.jpg?v=1557232298" },
];
const campaigns = [
  { label: "CLEARANCE SALE", title: "Clearance Sale, Bigger Savings", copy: "Great finds for your next electronics project.", price: "From UGX 9,000", bg: "from-[#08764c] to-[#20a66d]" },
  { label: "BUILD SOMETHING", title: "Big ideas start with the right parts", copy: "Boards, sensors and modules in one place.", price: "Explore project essentials", bg: "from-[#075b78] to-[#159bb1]" },
  { label: "WORKBENCH PICKS", title: "Upgrade your workbench", copy: "Practical tools and accessories for every build.", price: "Shop tools & accessories", bg: "from-[#443078] to-[#8b5bc3]" },
];

export default function MarketplaceHome({ products }: { products: Product[] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [slide, setSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const cartCount = useProductStore((state) => state.allQuantity);
  const addToCart = useProductStore((state) => state.addToCart);
  const wishCount = useWishlistStore((state) => state.wishQuantity);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlide((current) => {
        const nextIndex = (current + 1) % campaigns.length;
        const node = carouselRef.current;
        const first = node?.firstElementChild as HTMLElement | null;
        if (node && first) node.scrollTo({ left: nextIndex * (first.offsetWidth + 12), behavior: "smooth" });
        return nextIndex;
      });
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  const search = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (query.trim()) router.push(`/search?search=${encodeURIComponent(query.trim())}`);
  };

  const add = (product: Product) => {
    if (!product.inStock) { toast.error("Currently unavailable"); return; }
    addToCart({ id: product.id, title: product.title, price: product.price, image: product.mainImage || "/product_placeholder.jpg", amount: 1 });
    toast.success("Added to cart");
  };

  return (
    <main className="ts-market min-h-screen bg-white text-[#282828]">
      <header className="ts-topbar sticky top-0 z-50 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="relative">
            <button type="button" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)} className="grid h-10 w-10 place-items-center rounded-xl border border-[#eee] text-[#282828]">
              {menuOpen ? <FiX size={21} /> : <FiMenu size={21} />}
            </button>
            {menuOpen && <><button aria-label="Close menu" className="fixed inset-0 z-40 bg-black/20" onClick={() => setMenuOpen(false)} /><nav className="absolute left-0 top-12 z-50 w-64 rounded-2xl border border-[#eee] bg-white p-2 shadow-xl">
              {[["Home","/"],["Shop all products","/shop"],["Wishlist","/wishlist"],["Shopping cart","/cart"],["My account","/account"]].map(([label, href]) => <Link key={href} href={href} onClick={() => setMenuOpen(false)} className="block rounded-xl px-4 py-3 text-sm font-semibold hover:bg-[#fff4e8]">{label}</Link>)}
            </nav></>}
          </div>
          <Link href="/" className="text-[23px] font-black tracking-[-1.5px] text-[#282828]">TECH <span className="text-[#f68b1e]">STORE</span></Link>
          <div className="flex items-center gap-3">
            <Link href="/wishlist" aria-label="Wishlist" className="relative text-[#333]"><FiHeart size={21}/>{wishCount > 0 && <i className="ts-count">{wishCount}</i>}</Link>
            <Link href="/cart" aria-label="Cart" className="relative text-[#333]"><FiShoppingCart size={21}/>{cartCount > 0 && <i className="ts-count">{cartCount}</i>}</Link>
          </div>
        </div>
        <div className="mx-auto max-w-6xl px-4 pb-3">
          <form onSubmit={search} className="flex h-11 items-center gap-3 rounded-full bg-[#f1f1f2] px-4">
            <FiSearch className="shrink-0 text-[#555]" size={19}/>
            <input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search products" placeholder="Search products, brands and categories" className="w-full border-0 bg-transparent p-0 text-sm outline-none ring-0 placeholder:text-[#888] focus:ring-0"/>
          </form>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-7 px-4 pb-8 pt-4">
        <section aria-label="Promotions">
          <div className="mb-3 flex items-center justify-between"><h1 className="text-[20px] font-extrabold leading-tight">Clearance Sale, Bigger Savings</h1><span className="rounded-full bg-[#fff0df] px-3 py-1 text-[10px] font-extrabold text-[#e47708]">HOT DEALS</span></div>
          <div ref={carouselRef} onScroll={(event) => { const node = event.currentTarget; const width = (node.firstElementChild as HTMLElement | null)?.offsetWidth || 1; setSlide(Math.max(0, Math.min(campaigns.length - 1, Math.round(node.scrollLeft / (width + 12))))); }} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {campaigns.map((campaign, index) => <article key={campaign.label} className={`relative min-h-[190px] min-w-[88%] snap-start overflow-hidden rounded-[22px] bg-gradient-to-br ${campaign.bg} p-5 text-white shadow-sm`}>
              <div className="absolute -right-8 -top-12 h-52 w-52 rounded-full border-[28px] border-white/10"/><div className="absolute -right-3 bottom-[-78px] h-48 w-48 rounded-full bg-white/10"/>
              <div className="relative z-10 flex items-start justify-between gap-2">
                <div className="max-w-[60%]"><span className="inline-flex rounded-full bg-[#e53935] px-3 py-1 text-[9px] font-black tracking-wider">{campaign.label}</span><h2 className="mt-3 text-[23px] font-black leading-[1.08] sm:text-3xl">{campaign.title}</h2><p className="mt-2 text-xs text-white/90">{campaign.copy}</p><Link href="/shop" className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-extrabold text-[#185b40]">Shop now <FiArrowRight/></Link></div>
                <div className="flex min-w-0 flex-1 flex-col items-end gap-3 pt-3"><div className="flex -space-x-3">{products.slice(index, index + 3).concat(products.slice(0, Math.max(0, 3 - products.slice(index, index + 3).length))).slice(0,3).map((product, i) => <div key={product.id || i} className="grid h-[58px] w-[58px] place-items-center overflow-hidden rounded-full border-2 border-white bg-white p-2 shadow-md"><img src={product.mainImage || "/product_placeholder.jpg"} alt={product.title || "Electronics component"} className="h-full w-full object-contain"/></div>)}</div><div className="rounded-xl bg-white/95 px-3 py-2 text-right text-[#282828] shadow-sm"><span className="block text-[9px] font-semibold text-[#777]">FEATURED DEALS</span><strong className="text-xs">{campaign.price}</strong></div></div>
              </div>
            </article>)}
          </div>
          <div className="mt-3 flex justify-center gap-2">{campaigns.map((item, index) => <button key={item.label} type="button" aria-label={`Show promotion ${index + 1}`} onClick={() => { setSlide(index); const node = carouselRef.current; const first = node?.firstElementChild as HTMLElement | null; if (node && first) node.scrollTo({ left: index * (first.offsetWidth + 12), behavior: "smooth" }); }} className={`h-2 rounded-full transition-all ${slide === index ? "w-7 bg-[#282828]" : "w-2 bg-[#d7d7d7]"}`}/>)}</div>
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between"><h2 className="max-w-[270px] text-[19px] font-extrabold leading-tight">Find all your essentials in one place</h2><Link href="/shop" className="text-xs font-bold text-[#e8790b]">View all</Link></div>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
            {categories.map((category) => <Link key={category.slug} href={`/shop?category=${encodeURIComponent(category.slug)}`} className="group overflow-hidden rounded-[16px] bg-[#f5f5f5]">
              <div className="flex aspect-square items-center justify-center bg-[#f4f4f4] p-2"><img src={category.image} alt={category.name} loading="lazy" className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"/></div>
              <div className="min-h-10 px-1.5 py-2 text-center text-[10px] font-bold leading-tight">{category.name}</div>
            </Link>)}
          </div>
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between"><div><h2 className="text-[20px] font-extrabold">Recommended for you</h2><p className="mt-0.5 text-[11px] text-[#888]">Popular picks for your next project</p></div><Link href="/shop" aria-label="View all products" className="grid h-9 w-9 place-items-center rounded-full bg-[#282828] text-white"><FiArrowRight/></Link></div>
          {products.length ? <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {products.slice(0, 10).map((product) => <article key={product.id} className="w-[158px] shrink-0 overflow-hidden rounded-[16px] border border-[#ededed] bg-white">
              <Link href={`/product/${product.slug}`} className="relative flex aspect-square items-center justify-center bg-[#f7f7f7] p-3"><img src={product.mainImage || "/product_placeholder.jpg"} alt={product.title} loading="lazy" className="h-full w-full object-contain"/></Link>
              <div className="p-3"><Link href={`/product/${product.slug}`} className="line-clamp-2 min-h-9 text-xs font-medium leading-4 text-[#555]">{product.title}</Link><div className="mt-2 flex items-center justify-between gap-2"><strong className="text-[13px] font-extrabold">{formatUGX(product.price)}</strong><button type="button" onClick={() => add(product)} disabled={!product.inStock} aria-label={`Add ${product.title} to cart`} className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#f68b1e] text-white disabled:bg-[#ccc]"><FiPlus/></button></div>{product.inStock <= 0 && <p className="mt-1 text-[10px] text-[#999]">Currently unavailable</p>}</div>
            </article>)}
          </div> : <div className="rounded-2xl bg-[#f6f6f6] p-6 text-center text-sm text-[#777]">Products will appear here when they are published in the catalogue.</div>}
        </section>
        <section className="rounded-2xl bg-[#f7f7f7] px-4 py-5 text-center"><p className="text-sm font-extrabold">Your next project starts here.</p><p className="mt-1 text-xs text-[#777]">Browse components, tools and electronics essentials.</p><Link href="/shop" className="mt-3 inline-flex rounded-full bg-[#f68b1e] px-5 py-2.5 text-xs font-extrabold text-white">Explore all products</Link></section>
      </div>

      <nav aria-label="Bottom navigation" className="ts-bottom fixed inset-x-0 bottom-0 z-[60] grid grid-cols-5 border-t border-[#eee] bg-white px-2 pb-[env(safe-area-inset-bottom)] pt-2 md:hidden">
        {[[FiHome,"Home","/"],[FiGrid,"Categories","/shop"],[FiShoppingCart,"Cart","/cart"],[FiHeart,"Wishlist","/wishlist"],[FiUser,"Account","/account"]].map(([Icon,label,href]: any) => <Link key={label} href={href} className={`flex min-h-12 flex-col items-center justify-center gap-1 text-[10px] font-semibold ${href === "/" ? "text-[#f68b1e]" : "text-[#777]"}`}><Icon size={20}/><span>{label}</span></Link>)}
      </nav>
    </main>
  );
}
