"use client";

import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import SearchInput from "./SearchInput";
import Link from "next/link";
import NotificationBell from "./NotificationBell";
import { signOut, useSession } from "next-auth/react";
import toast from "react-hot-toast";
import { useWishlistStore } from "@/app/_zustand/wishlistStore";
import apiClient from "@/lib/api";
import StoreNavigation from "./StoreNavigation";

const BrandWordmark = ({ compact = false }: { compact?: boolean }) => (
  <span
    className={`inline-flex items-center whitespace-nowrap font-black tracking-[-0.07em] text-slate-950 ${compact ? "text-2xl" : "text-3xl sm:text-4xl"}`}
    aria-label="TECH STORE"
  >
    TECH<span className="ml-1 text-emerald-700">STORE</span>
    <span className="ml-1.5 mt-0.5 h-2 w-2 self-start rounded-full bg-emerald-500" />
  </span>
);

const Header = () => {
  const { data: session } = useSession();
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  const { wishlist, setWishlist } = useWishlistStore();

  const handleLogout = () => {
    setTimeout(() => signOut(), 1000);
    toast.success("Logout successful!");
  };

  const getWishlistByUserId = async (id: string) => {
    const response = await apiClient.get(`/api/wishlist/${id}`, {
      cache: "no-store",
    });
    const wishlist = await response.json();
    const productArray: {
      id: string;
      title: string;
      price: number;
      image: string;
      slug: string;
      stockAvailabillity: number;
    }[] = [];

    wishlist.map((item: any) =>
      productArray.push({
        id: item?.product?.id,
        title: item?.product?.title,
        price: item?.product?.price,
        image: item?.product?.mainImage,
        slug: item?.product?.slug,
        stockAvailabillity: item?.product?.inStock,
      })
    );
    setWishlist(productArray);
  };

  const getUserByEmail = async () => {
    if (session?.user?.email) {
      apiClient
        .get(`/api/users/email/${session?.user?.email}`, {
          cache: "no-store",
        })
        .then((response) => response.json())
        .then((data) => getWishlistByUserId(data?.id));
    }
  };

  useEffect(() => {
    getUserByEmail();
  }, [session?.user?.email, wishlist.length]);

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-100 bg-white/95 backdrop-blur-xl">
      {pathname.startsWith("/admin") === false && (
        <div className="mx-auto max-w-screen-2xl bg-white px-3 py-3 sm:px-8 lg:px-12">
          <div className="flex min-h-10 items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <StoreNavigation />
              <Link href="/" className="shrink-0" aria-label="TECH STORE home">
                <BrandWordmark compact />
              </Link>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              {pathname !== "/" && <button type="button" aria-label={searchOpen ? "Close search" : "Open search"} onClick={() => setSearchOpen((open) => !open)} className="flex h-10 w-10 items-center justify-center rounded-full text-slate-600 hover:bg-emerald-50 md:hidden">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
              </button>}
              <NotificationBell />
            </div>
          </div>
          {pathname !== "/" && <div className={(searchOpen ? "block" : "hidden") + " mt-3 md:hidden"}><SearchInput /></div>}
          <div className="hidden md:block md:mt-3 md:w-full"><SearchInput /></div>
        </div>
      )}
      {pathname.startsWith("/admin") === true && (
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-5 py-6 sm:px-8 lg:px-12">
          <Link href="/" aria-label="TECH STORE home">
            <BrandWordmark compact />
          </Link>
          <div className="flex items-center gap-x-5">
            <NotificationBell />
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="w-10">
                <Image
                  src="/randomuser.jpg"
                  alt="Account profile"
                  width={30}
                  height={30}
                  className="h-full w-full rounded-full"
                />
              </div>
              <ul
                tabIndex={0}
                className="dropdown-content z-[1] menu w-52 rounded-box bg-base-100 p-2 shadow"
              >
                <li><Link href="/admin">Dashboard</Link></li>
                <li><Link href="/account">Profile</Link></li>
                <li onClick={handleLogout}><a href="#">Logout</a></li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
