"use client";
import Link from "next/link";
import { FiShoppingCart } from "react-icons/fi";
import { useProductStore } from "@/app/_zustand/store";
export default function CartElement(){const {allQuantity}=useProductStore();return <Link href="/cart" aria-label={`Shopping cart, ${allQuantity} items`} className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-700"><FiShoppingCart className="h-5 w-5"/>{allQuantity>0&&<span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-600 px-1 text-[10px] font-bold text-white">{allQuantity>99?"99+":allQuantity}</span>}</Link>}
