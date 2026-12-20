import Link from "next/link";
import { FiArrowUpRight, FiCpu, FiMail, FiMapPin } from "react-icons/fi";

const Footer = () => (
  <footer className="bg-[#f0f8f3] text-slate-800 text-slate-900">
    <div className="mx-auto max-w-screen-2xl px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="grid gap-10 md:grid-cols-[1.3fr_.7fr_.8fr]">
        <div>
          <Link href="/" aria-label="TECH STORE home" className="inline-flex items-center text-3xl font-black tracking-[-.07em]">TECH<span className="ml-1 text-emerald-600">STORE</span><span className="ml-2 mt-0.5 h-2 w-2 self-start rounded-full bg-emerald-100"/></Link>
          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-600">Electronics, development boards and components for people who like to build, repair and create.</p>
          <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-slate-500"><FiMapPin className="text-emerald-700"/> Uganda</div>
        </div>
        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-widest text-emerald-700">Explore</h3>
          <div className="mt-5 grid gap-3 text-sm text-slate-300">
            <Link className="transition hover:text-white" href="/shop">All products</Link>
            <Link className="transition hover:text-white" href="/cart">Shopping cart</Link>
            <Link className="transition hover:text-white" href="/wishlist">Wishlist</Link>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-widest text-emerald-700">Your account</h3>
          <div className="mt-5 grid gap-3 text-sm text-slate-300">
            <Link className="transition hover:text-white" href="/login">Sign in</Link>
            <Link className="transition hover:text-white" href="/register">Create account</Link>
            <Link className="inline-flex items-center gap-2 transition hover:text-white" href="/shop">Start shopping <FiArrowUpRight/></Link>
          </div>
        </div>
      </div>
      <div className="mt-12 flex flex-col gap-3 border-t border-emerald-100 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} TECH STORE. All rights reserved.</span>
        <span className="inline-flex items-center gap-2"><FiCpu className="text-emerald-700"/> Smart tech. Practical prices.</span>
      </div>
    </div>
  </footer>
);

export default Footer;
