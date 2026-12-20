"use client";

import Link from "next/link";
import { FiPlus } from "react-icons/fi";
import { formatUGX } from "@/lib/utils";

export type StoreProduct = {
  id: string;
  title: string;
  price: number;
  mainImage?: string;
  slug: string;
  inStock: number;
  oldPrice?: number;
};

type Props = { product: StoreProduct; onAdd: (product: StoreProduct) => void };

export default function ProductCard({ product, onAdd }: Props) {
  return (
    <article className="ts-product-card">
      <Link href={`/product/${product.slug}`} className="ts-product-photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.mainImage || "/product_placeholder.jpg"} alt={product.title} loading="lazy" />
      </Link>
      <button
        type="button"
        className="ts-product-add"
        onClick={() => onAdd(product)}
        disabled={product.inStock <= 0}
        aria-label={`Add ${product.title} to cart`}
      >
        <FiPlus size={19} />
      </button>
      <div className="ts-product-info">
        <Link href={`/product/${product.slug}`} className="ts-product-name">{product.title}</Link>
        <strong>{formatUGX(product.price)}</strong>
        {product.inStock <= 0 && <small>Currently unavailable</small>}
      </div>
    </article>
  );
}
