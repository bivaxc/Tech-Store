"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiGrid, FiShoppingCart, FiHeart, FiUser } from "react-icons/fi";
import { FaHome } from "react-icons/fa";

type Props = { cartCount: number };

export default function BottomNav({ cartCount }: Props) {
  const pathname = usePathname();
  const tabs = [
    { label: "Home", href: "/", icon: FaHome },
    { label: "Categories", href: "/shop", icon: FiGrid },
    { label: "Cart", href: "/cart", icon: FiShoppingCart },
    { label: "Wishlist", href: "/wishlist", icon: FiHeart },
    { label: "Account", href: "/account", icon: FiUser },
  ];

  return (
    <nav aria-label="Bottom navigation" className="ts-bottom-nav">
      {tabs.map(({ label, href, icon: Icon }) => {
        const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
        return (
          <Link key={label} href={href} aria-current={active ? "page" : undefined} className={active ? "active" : ""}>
            <span className="ts-nav-icon"><Icon size={21} />{label === "Cart" && cartCount > 0 && <i>{cartCount > 99 ? "99+" : cartCount}</i>}</span>
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
