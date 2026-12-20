"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiMenu,
  FiX,
  FiHome,
  FiGrid,
  FiHeart,
  FiShoppingCart,
  FiUser,
} from "react-icons/fi";
import { useProductStore } from "@/app/_zustand/store";
import { useWishlistStore } from "@/app/_zustand/wishlistStore";

const StoreNavigation = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { allQuantity } = useProductStore();
  const { wishQuantity } = useWishlistStore();

  useEffect(() => {
    if (!open) return;

    const closeOnScroll = () => setOpen(false);
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("scroll", closeOnScroll, { passive: true });
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      window.removeEventListener("scroll", closeOnScroll);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  if (pathname.startsWith("/admin")) return null;

  const links = [
    { href: "/", label: "Home", Icon: FiHome },
    { href: "/shop", label: "Shop", Icon: FiGrid },
    { href: "/wishlist", label: "Wishlist", Icon: FiHeart, count: wishQuantity },
    { href: "/cart", label: "Cart", Icon: FiShoppingCart, count: allQuantity },
    { href: "/account", label: "Account", Icon: FiUser },
  ];

  return (
    <div className="relative shrink-0">
      <button
        type="button"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="store-navigation-menu"
        onClick={() => setOpen((value) => !value)}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-100 bg-white text-slate-800 shadow-sm transition hover:border-emerald-300 hover:bg-emerald-50"
      >
        {open ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
      </button>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[70] cursor-default bg-slate-950/20"
          />
          <nav
            id="store-navigation-menu"
            aria-label="Main navigation"
            className="menu-enter absolute left-0 top-12 z-[80] w-64 overflow-hidden rounded-2xl border border-emerald-100 bg-white p-2 shadow-xl shadow-slate-900/15"
          >
            <div className="border-b border-emerald-50 px-3 py-3">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-emerald-700">TECH STORE</p>
              <p className="mt-1 text-xs text-slate-500">Explore the store</p>
            </div>
            <div className="py-1">
              {links.map(({ href, label, Icon, count }) => {
                const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
                return (
                  <Link
                    key={label}
                    href={href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold transition ${active ? "bg-emerald-50 text-emerald-800" : "text-slate-700 hover:bg-slate-50"}`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-5 w-5" />
                      {label}
                    </span>
                    {typeof count === "number" && count > 0 && (
                      <span className="flex min-h-5 min-w-5 items-center justify-center rounded-full bg-emerald-600 px-1.5 text-[10px] font-bold text-white">
                        {count > 99 ? "99+" : count}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </nav>
        </>
      )}
    </div>
  );
};

export default StoreNavigation;
