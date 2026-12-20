"use client";

import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import React from "react";
import toast from "react-hot-toast";
import { FaRegUser } from "react-icons/fa6";

const HeaderTop = () => {
  const { data: session }: any = useSession();

  const handleLogout = () => {
    setTimeout(() => signOut(), 1000);
    toast.success("Logout successful!");
  };

  return (
    <div className="h-10 bg-slate-950 text-white max-lg:px-5 max-lg:h-16 max-[573px]:px-0">
      <div className="mx-auto flex h-full max-w-screen-2xl items-center justify-between px-12 max-lg:flex-col max-lg:justify-center max-[573px]:px-2">
        <p className="text-sm font-medium tracking-wide">
          Electronics, components &amp; tools for your next idea.
        </p>
        <ul className="flex h-full items-center gap-x-5 font-semibold max-[370px]:gap-x-2 max-[370px]:text-sm">
          {!session ? (
            <>
              <li>
                <Link href="/login" className="flex items-center gap-x-2">
                  <FaRegUser />
                  <span>Login</span>
                </Link>
              </li>
              <li>
                <Link href="/register" className="flex items-center gap-x-2">
                  <FaRegUser />
                  <span>Register</span>
                </Link>
              </li>
            </>
          ) : (
            <>
              <li className="text-sm">{session.user?.email}</li>
              <li>
                <button onClick={handleLogout} className="flex items-center gap-x-2">
                  <FaRegUser />
                  <span>Log out</span>
                </button>
              </li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default HeaderTop;
