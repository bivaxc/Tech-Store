"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { FiHome, FiGrid, FiHeart, FiShoppingCart, FiUser, FiCpu, FiSmartphone, FiCode, FiHeadphones } from "react-icons/fi";
import { useProductStore } from "@/app/_zustand/store";
import { useWishlistStore } from "@/app/_zustand/wishlistStore";

const StoreNavigation = () => {
  const pathname = usePathname();
  const { data: session } = useSession();
  const { allQuantity } = useProductStore();
  const { wishQuantity } = useWishlistStore();

  if (pathname.startsWith("/admin")) return null;

  const links = [
    { href: "/", label: "Home", Icon: FiHome },
    { href: "/shop", label: "Shop", Icon: FiGrid },
    { href: "/wishlist", label: "Wishlist", Icon: FiHeart, count: wishQuantity },
    { href: "/cart", label: "Cart", Icon: FiShoppingCart, count: allQuantity },
    { href: session ? "/" : "/login", label: "Account", Icon: FiUser },
  ];

  return (
    <>
      <nav aria-label="Store navigation" className="hidden border-y border-slate-100 bg-white md:block">
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-8 py-3">
            <Link href="/shop" className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 transition hover:text-red-600"><FiGrid /> Shop all</Link>
            <Link href="/shop" className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-red-600"><FiSmartphone /> Electronics</Link>
            <Link href="/shop" className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-red-600"><FiCpu /> Components</Link>
            <Link href="/shop" className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-red-600"><FiCode /> Development boards</Link>
            <Link href="/shop" className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-red-600"><FiHeadphones /> Accessories</Link>
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Smart tech. Fair prices.</span>
        </div>
      </nav>

      <nav aria-label="Mobile navigation" className="fixed inset-x-0 bottom-0 z-[60] border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_rgba(15,23,42,0.08)] backdrop-blur md:hidden">
        <div className="mx-auto grid max-w-lg grid-cols-5">
          {links.map(({ href, label, Icon, count }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link key={label} href={href} aria-label={label} className={`relative flex min-h-[62px] flex-col items-center justify-center gap-1 text-[10px] font-semibold transition-colors ${active ? "text-red-600" : "text-slate-500 hover:text-slate-900"}`}>
                <span className="relative">
                  <Icon className="h-[21px] w-[21px]" strokeWidth={active ? 2.5 : 1.8} />
                  {typeof count === "number" && count > 0 && <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-yellow-400 px-1 text-[9px] font-black text-slate-950">{count > 99 ? "99+" : count}</span>}
                </span>
                <span>{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
};

export default StoreNavigation;
