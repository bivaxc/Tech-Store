import Link from "next/link";
import React, { type ReactNode } from "react";
import { FiArrowUpRight } from "react-icons/fi";

interface CategoryItemProps {
  children: ReactNode;
  title: string;
  href: string;
}

const CategoryItem = ({ title, children, href }: CategoryItemProps) => {
  return (
    <Link href={href} className="group flex min-h-36 flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:shadow-lg hover:shadow-slate-200/70">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-50 transition-colors group-hover:bg-yellow-50">{children}</span>
      <span className="flex items-center gap-1 text-sm font-bold text-slate-800 sm:text-base">{title}<FiArrowUpRight className="text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red-600" /></span>
    </Link>
  );
};

export default CategoryItem;
