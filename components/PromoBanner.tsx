"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type PromoProduct = { id?: string; title?: string; price?: number; mainImage?: string };
const fallback = [
  { title: "Arduino Uno R3", price: 55000, mainImage: "https://upload.wikimedia.org/wikipedia/commons/3/38/Arduino_Uno_-_R3.jpg" },
  { title: "ESP32 Dev Board", price: 38000, mainImage: "https://europe1.discourse-cdn.com/arduino/original/4X/4/4/a/44afbcfdf0ff044660ec28aabc2ff545b65df214.jpeg" },
  { title: "SIM800L GSM", price: 35000, mainImage: "https://cdn.awsli.com.br/800x800/78/78150/produto/16969881/6b952235a6.jpg" },
];

const campaigns = [
  { tag: "CLEARANCE SALE", title: "Clear the old. Build something new.", copy: "Great finds for your next project.", old: "UGX 65,000", now: "From UGX 35,000" },
  { tag: "TECH ESSENTIALS", title: "Big ideas start with the right parts.", copy: "Boards, sensors and modules in one place.", old: "UGX 75,000", now: "From UGX 22,000" },
  { tag: "PROJECT PICKS", title: "Upgrade your workbench.", copy: "Explore practical electronics essentials.", old: "UGX 50,000", now: "From UGX 9,000" },
];

export default function PromoBanner({ products = [] }: { products?: PromoProduct[] }) {
  const [active, setActive] = useState(0);\n  const carouselRef = useRef<HTMLDivElement>(null);
  const items = products.length ? products.slice(0, 3) : fallback;
  useEffect(() => {
    const timer = window.setInterval(() => {\n      setActive((value) => {\n        const next = (value + 1) % campaigns.length;\n        const carousel = carouselRef.current;\n        if (carousel) {\n          const first = carousel.firstElementChild as HTMLElement | null;\n          if (first) carousel.scrollTo({ left: next * (first.offsetWidth + 12), behavior: "smooth" });\n        }\n        return next;\n      });\n    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="overflow-hidden">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-[19px] font-extrabold tracking-tight text-[#282828]">Clearance Sale, Bigger Savings</h2>
      </div>
      <div ref={carouselRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" onScroll={(event) => { const el = event.currentTarget; const index = Math.round(el.scrollLeft / (el.firstElementChild?.clientWidth ? el.firstElementChild.clientWidth + 12 : 1)); if (index >= 0 && index < campaigns.length) setActive(index); }}>
        {campaigns.map((campaign, index) => (
          <article id={`promo-slide-${index}`} key={campaign.tag} className="relative min-w-[88%] snap-start overflow-hidden rounded-[22px] bg-gradient-to-br from-[#075b3d] via-[#08734b] to-[#19a36a] p-4 text-white shadow-sm">
            <div className="absolute -right-10 -top-12 h-44 w-44 rounded-full bg-white/10" />
            <div className="relative z-10 flex items-start justify-between gap-2">
              <div className="max-w-[58%]">
                <span className="inline-flex rounded-full bg-[#e53935] px-3 py-1 text-[9px] font-extrabold tracking-wide text-white">{campaign.tag}</span>
                <h3 className="mt-3 text-[21px] font-extrabold leading-[1.08]">{campaign.title}</h3>
                <p className="mt-2 text-[11px] leading-4 text-white/85">{campaign.copy}</p>
                <Link href="/shop" className="mt-3 inline-flex rounded-full bg-white px-3.5 py-2 text-[11px] font-extrabold text-[#14583e]">Shop Now →</Link>
              </div>
              <div className="flex min-w-0 flex-1 flex-col items-end gap-2 pt-2">
                <div className="flex -space-x-2">
                  {items.map((product, i) => <div key={product.id || product.title || i} className="flex h-[58px] w-[58px] items-center justify-center overflow-hidden rounded-full border-2 border-white/80 bg-[#ef3f3b] p-2 shadow-md"><img src={product.mainImage || "/product_placeholder.jpg"} alt={product.title || "Electronics product"} className="h-full w-full object-contain" /></div>)}
                </div>
                <div className="rounded-xl bg-white/95 px-3 py-2 text-right text-[#282828] shadow-sm">
                  <p className="text-[9px] text-gray-500 line-through">{campaign.old}</p>
                  <p className="text-[11px] font-black">{campaign.now}</p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-3 flex justify-center gap-2" aria-label="Promotion slides">
        {campaigns.map((item, index) => <button key={item.tag} type="button" aria-label={`Show promotion ${index + 1}`} onClick={() => { setActive(index); document.getElementById(`promo-slide-${index}`)?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" }); }} className={`h-2 rounded-full transition-all ${active === index ? "w-7 bg-[#282828]" : "w-2 border border-[#9b9b9b] bg-white"}`} />)}
      </div>
    </section>
  );
}
