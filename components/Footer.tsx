import Link from "next/link";
import { FiArrowUpRight, FiCpu, FiMapPin } from "react-icons/fi";

const Footer = () => (
  <footer className="border-t border-emerald-100 bg-[#f3faf5] text-slate-800">
    <div className="mx-auto max-w-screen-2xl px-5 py-5 sm:px-8 lg:px-12">
      <div className="border-b border-emerald-100 pb-4">
        <Link href="/" aria-label="TECH STORE home" className="inline-flex items-center text-xl font-black tracking-[-.07em] text-slate-900">
          TECH<span className="ml-1 text-emerald-700">STORE</span><span className="ml-1.5 mt-0.5 h-1.5 w-1.5 self-start rounded-full bg-emerald-500" />
        </Link>
        <p className="mt-1.5 text-xs leading-5 text-slate-600">Electronics, development boards and components for people who like to build, repair and create.</p>
        <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-slate-500"><FiMapPin className="text-emerald-700" /> Uganda</p>
      </div>

      <div className="grid grid-cols-1 gap-4 border-b border-emerald-100 py-4 sm:grid-cols-2 sm:gap-6">
        <section>
          <h3 className="mb-2 text-xs font-bold text-emerald-800">Explore</h3>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-600">
            <Link className="transition hover:text-emerald-700" href="/shop">All products</Link>
            <Link className="transition hover:text-emerald-700" href="/cart">Shopping cart</Link>
            <Link className="transition hover:text-emerald-700" href="/wishlist">Wishlist</Link>
          </div>
        </section>
        <section>
          <h3 className="mb-2 text-xs font-bold text-emerald-800">Your account</h3>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-600">
            <Link className="transition hover:text-emerald-700" href="/login">Sign in</Link>
            <Link className="transition hover:text-emerald-700" href="/register">Create account</Link>
            <Link className="inline-flex items-center gap-1 transition hover:text-emerald-700" href="/shop">Start shopping <FiArrowUpRight /></Link>
          </div>
        </section>
      </div>

      <div className="flex flex-col gap-2 pt-4 text-[11px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} TECH STORE. All rights reserved.</span>
        <span className="inline-flex items-center gap-1.5"><FiCpu className="text-emerald-700" /> Smart tech. Practical prices.</span>
      </div>
    </div>
  </footer>
);

export default Footer;
