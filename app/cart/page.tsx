import { CartModule } from "@/components/modules/cart";
import { FiLock, FiArrowLeft } from "react-icons/fi";
import Link from "next/link";

const CartPage = () => (
  <main className="min-h-[65vh] bg-[#f7faf8]">
    <div className="mx-auto max-w-screen-xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><Link href="/shop" className="mb-4 inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-emerald-700"><FiArrowLeft /> Continue shopping</Link><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">Your selection</p><h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Shopping cart</h1></div><p className="flex items-center gap-2 text-xs text-slate-400"><FiLock /> Secure checkout</p></div>
      <CartModule />
    </div>
  </main>
);
export default CartPage;
