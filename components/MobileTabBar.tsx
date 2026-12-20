"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiHome, FiGrid, FiHeart, FiShoppingCart, FiUser } from "react-icons/fi";
import { useProductStore } from "@/app/_zustand/store";
import { useWishlistStore } from "@/app/_zustand/wishlistStore";

const MobileTabBar = () => {
  const pathname = usePathname();
  const cartCount = useProductStore((state) => state.allQuantity);
  const wishlistCount = useWishlistStore((state) => state.wishQuantity);

  if (pathname.startsWith("/admin") || pathname.startsWith("/login") || pathname.startsWith("/register")) return null;

  const tabs = [
    { href: "/", label: "Home", Icon: FiHome },
    { href: "/shop", label: "Categories", Icon: FiGrid },
    { href: "/cart", label: "Cart", Icon: FiShoppingCart, count: cartCount },
    { href: "/wishlist", label: "Wishlist", Icon: FiHeart, count: wishlistCount },
    { href: "/account", label: "Account", Icon: FiUser },
  ];

  return (
    <nav aria-label="App navigation" className="mobile-tabbar fixed inset-x-0 bottom-0 z-[60] border-t border-[#eeeeef] bg-white px-2 pt-2 backdrop-blur-xl md:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-5">
        {tabs.map(({ href, label, Icon, count }) => {
          const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
          return (
            <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`relative flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl px-1 pb-1 text-[10px] font-semibold transition ${active ? "text-[#f68b1e]" : "text-[#777] hover:text-[#282828]"}`}>
              <span className="relative">
                <Icon className={`h-[21px] w-[21px] ${active ? "fill-[#f68b1e]/15 stroke-[2.5]" : "stroke-[1.8]"}`} />
                {typeof count === "number" && count > 0 && <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#f68b1e] px-1 text-[9px] font-bold text-white">{count > 9 ? "9+" : count}</span>}
              </span>
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  );
};

export default MobileTabBar;
