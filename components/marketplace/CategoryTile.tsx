import Link from "next/link";

export type StoreCategory = { name: string; slug: string; image: string };

export default function CategoryTile({ category }: { category: StoreCategory }) {
  return (
    <Link href={`/shop?category=${encodeURIComponent(category.slug)}`} className="ts-category">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={category.image} alt={category.name} loading="lazy" />
      <span>{category.name}</span>
    </Link>
  );
}
