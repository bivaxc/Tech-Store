"use client";
import Link from "next/link";
import { FiHeart } from "react-icons/fi";
const HeartElement=({wishQuantity}:{wishQuantity:number})=><Link href="/wishlist" aria-label={`Wishlist, ${wishQuantity} saved items`} className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-700"><FiHeart className="h-5 w-5"/>{wishQuantity>0&&<span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-600 px-1 text-[10px] font-bold text-white">{wishQuantity>99?"99+":wishQuantity}</span>}</Link>;
export default HeartElement;
