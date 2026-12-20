import Image from "next/image";
import React from "react";
import Link from "next/link";
import { FiArrowUpRight, FiShoppingBag } from "react-icons/fi";
import { sanitize } from "@/lib/sanitize";

const formatUGX = (amount: number) =>
  new Intl.NumberFormat("en-UG", {
    style: "currency",
    currency: "UGX",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);

const ProductItem = ({
  product,
}: {
  product: Product;
  color: string;
}) => {
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/70">
      <Link href={`/product/${product.slug}`} className="relative flex h-44 items-center justify-center overflow-hidden bg-slate-50 p-4 sm:h-60">
        <Image
          src={product.mainImage ? `/${product.mainImage}` : "/product_placeholder.jpg"}
          width={500}
          height={500}
          sizes="(max-width: 640px) 50vw, 25vw"
          className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
          alt={sanitize(product?.title) || "Product image"}
        />
        <span className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-slate-700 shadow-sm"><FiArrowUpRight /></span>
      </Link>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <Link href={`/product/${product.slug}`} className="line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-slate-800 transition hover:text-red-600 sm:text-base">
          {sanitize(product.title)}
        </Link>
        <p className="mt-3 text-base font-extrabold tracking-tight text-slate-950 sm:text-lg">{formatUGX(product.price)}</p>
        <Link href={`/product/${product.slug}`} className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-red-600 sm:text-sm">
          <FiShoppingBag /> View product
        </Link>
      </div>
    </article>
  );
};

export default ProductItem;
