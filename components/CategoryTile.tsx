import Link from "next/link";

export type StoreCategory = { title: string; image: string; slug: string };

export default function CategoryTile({ category }: { category: StoreCategory }) {
  return (
    <Link href={`/shop?category=${encodeURIComponent(category.slug)}`} className="group relative aspect-square overflow-hidden rounded-[18px] bg-[#f1f1f2] shadow-sm">
      <img src={category.image} alt={category.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      <span className="absolute inset-x-2 bottom-2 rounded-full bg-black/60 px-2 py-2 text-center text-[10px] font-bold leading-tight text-white backdrop-blur-sm">{category.title}</span>
    </Link>
  );
}
