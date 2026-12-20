import Link from "next/link";
import { FiArrowUpRight, FiCpu, FiMapPin } from "react-icons/fi";

const Footer = () => (
  <footer className="border-t border-emerald-100 bg-[#f3faf5] text-slate-800">
    <div className="mx-auto max-w-screen-2xl px-5 py-7 sm:px-8 lg:px-12 lg:py-8">
      <div className="grid gap-5 sm:grid-cols-[1.3fr_.7fr_.8fr] sm:gap-8">
        <div>
          <Link href="/" aria-label="TECH STORE home" className="inline-flex items-center text-2xl font-black tracking-[-.07em] text-slate-900">
            TECH<span className="ml-1 text-emerald-700">STORE</span><span className="ml-1.5 mt-0.5 h-1.5 w-1.5 self-start rounded-full bg-emerald-500" />
          </Link>
          <p className="mt-2 max-w-sm text-xs leading-5 text-slate-600">Electronics, development boards and components for people who like to build, repair and create.</p>
          <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-slate-500"><FiMapPin className="text-emerald-700" /> Uganda</div>
        </div>
        <div>
          <h3 className="text-xs font-bold text-emerald-800">Explore</h3>
          <div className="mt-2 grid gap-1.5 text-xs text-slate-600">
            <Link className="transition hover:text-emerald-700" href="/shop">All products</Link>
            <Link className="transition hover:text-emerald-700" href="/cart">Shopping cart</Link>
            <Link className="transition hover:text-emerald-700" href="/wishlist">Wishlist</Link>
          </div>
        </div>
        <div>
          <h3 className="text-xs font-bold text-emerald-800">Your account</h3>
          <div className="mt-2 grid gap-1.5 text-xs text-slate-600">
            <Link className="transition hover:text-emerald-700" href="/login">Sign in</Link>
            <Link className="transition hover:text-emerald-700" href="/register">Create account</Link>
            <Link className="inline-flex items-center gap-1 transition hover:text-emerald-700" href="/shop">Start shopping <FiArrowUpRight /></Link>
          </div>
        </div>
      </div>
      <div className="mt-6 flex flex-col gap-2 border-t border-emerald-100 pt-4 text-[11px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} TECH STORE. All rights reserved.</span>
        <span className="inline-flex items-center gap-1.5"><FiCpu className="text-emerald-700" /> Smart tech. Practical prices.</span>
      </div>
    </div>
  </footer>
);

export default Footer;
