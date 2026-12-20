"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaTrash } from "react-icons/fa6";
import { useWishlistStore } from "@/app/_zustand/wishlistStore";

type WishItemProps = {
  id: string;
  title: string;
  price: number;
  image: string;
  slug: string;
  stockAvailabillity: number;
};

const WishItem = ({
  id,
  title,
  image,
  slug,
  stockAvailabillity,
}: WishItemProps) => {
  const removeFromWishlist = useWishlistStore((state) => state.removeFromWishlist);

  return (
    <tr className="border-b border-gray-200">
      <td className="py-4">
        <button
          type="button"
          onClick={() => removeFromWishlist(id)}
          aria-label={`Remove ${title} from wishlist`}
          className="text-red-600 hover:text-red-800"
        >
          <FaTrash />
        </button>
      </td>
      <td className="py-4">
        <Link href={`/product/${slug}`}>
          <Image
            src={image ? `/${image}` : "/product_placeholder.jpg"}
            alt={title || "Product image"}
            width={64}
            height={64}
            className="mx-auto h-16 w-16 object-contain"
          />
        </Link>
      </td>
      <td className="py-4">
        <Link href={`/product/${slug}`} className="font-medium text-black hover:text-red-600">
          {title}
        </Link>
      </td>
      <td className="py-4">
        <span className={stockAvailabillity === 1 ? "text-green-600" : "text-red-600"}>
          {stockAvailabillity === 1 ? "In stock" : "Out of stock"}
        </span>
      </td>
      <td className="py-4">
        <Link
          href={`/product/${slug}`}
          className="inline-block rounded bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-gray-800"
        >
          View product
        </Link>
      </td>
    </tr>
  );
};

export default WishItem;
