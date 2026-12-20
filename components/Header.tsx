"use client";

import { usePathname } from "next/navigation";
import React, { useEffect } from "react";
import Image from "next/image";
import SearchInput from "./SearchInput";
import Link from "next/link";
import CartElement from "./CartElement";
import NotificationBell from "./NotificationBell";
import HeartElement from "./HeartElement";
import { signOut, useSession } from "next-auth/react";
import toast from "react-hot-toast";
import { useWishlistStore } from "@/app/_zustand/wishlistStore";
import apiClient from "@/lib/api";
import StoreNavigation from "./StoreNavigation";
import { FiUser } from "react-icons/fi";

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
  const pathname = usePathname();
  const { wishlist, setWishlist, wishQuantity } = useWishlistStore();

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
        <div className="mx-auto flex max-w-screen-2xl flex-wrap items-center justify-between gap-4 bg-white px-5 py-5 sm:px-8 lg:flex-nowrap lg:px-12 lg:py-6">
          <Link href="/" className="shrink-0" aria-label="TECH STORE home">
            <BrandWordmark compact />
          </Link>
          <SearchInput />
          <div className="flex items-center gap-x-5 sm:gap-x-7">
            <Link href="/account" aria-label="Account" className="hidden items-center gap-2 text-sm font-semibold text-slate-700 transition hover:text-emerald-700 sm:flex"><FiUser className="h-5 w-5" /> <span>Account</span></Link>
            <NotificationBell />
            <HeartElement wishQuantity={wishQuantity} />
            <CartElement />
          </div>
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
      <StoreNavigation />
    </header>
  );
};

export default Header;
