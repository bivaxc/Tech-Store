import Link from "next/link";
import { FiArrowRight, FiPackage } from "react-icons/fi";

const EstimatedCatalogue = () => (
  <div className="rounded-2xl border border-dashed border-emerald-200 bg-[#f5faf6] px-5 py-12 text-center">
    <FiPackage className="mx-auto h-8 w-8 text-emerald-700" />
    <h3 className="mt-4 text-lg font-bold text-slate-900">Products are being added</h3>
    <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">Published products will appear here automatically.</p>
    <Link href="/shop" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-800">Open shop <FiArrowRight /></Link>
  </div>
);

export default EstimatedCatalogue;
