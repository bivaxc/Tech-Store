"use client";

import { usePathname } from "next/navigation";
import React, { useEffect } from "react";
import HeaderTop from "./HeaderTop";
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

const BrandWordmark = ({ compact = false }: { compact?: boolean }) => (
  <span
    className={`inline-flex items-center whitespace-nowrap font-black tracking-[-0.07em] text-slate-950 ${compact ? "text-2xl" : "text-3xl sm:text-4xl"}`}
    aria-label="TECH STORE"
  >
    TECH<span className="ml-1 text-red-600">STORE</span>
    <span className="ml-1.5 mt-0.5 h-2 w-2 self-start rounded-full bg-yellow-400" />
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

    return;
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
    <header className="bg-white">
      <HeaderTop />
      {pathname.startsWith("/admin") === false && (
        <div className="mx-auto flex h-32 max-w-screen-2xl items-center justify-between bg-white px-16 max-[1320px]:px-16 max-md:px-6 max-lg:h-60 max-lg:flex-col max-lg:justify-center max-lg:gap-y-7">
          <Link href="/" className="shrink-0" aria-label="TECH STORE home">
            <BrandWordmark />
          </Link>
          <SearchInput />
          <div className="flex items-center gap-x-10">
            <NotificationBell />
            <HeartElement wishQuantity={wishQuantity} />
            <CartElement />
          </div>
        </div>
      )}
      {pathname.startsWith("/admin") === true && (
        <div className="mx-auto flex h-32 max-w-screen-2xl items-center justify-between bg-white px-16 max-[1320px]:px-10 max-[400px]:px-5">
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
                <li><a>Profile</a></li>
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
