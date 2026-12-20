import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCpu, FiShieldCheck, FiTruck } from "react-icons/fi";

const Hero = () => {
  return (
    <section className="relative isolate overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_45%,rgba(234,179,8,0.18),transparent_38%)]" />
      <div className="mx-auto grid min-h-[540px] max-w-screen-2xl items-center gap-10 px-6 py-16 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-16 lg:py-20">
        <div className="animate-fade-up">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-yellow-300">
            <FiCpu /> Electronics & components
          </span>
          <h1 className="max-w-2xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Power your next <span className="text-yellow-400">big idea.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
            Discover electronics, development boards and essential components for work, learning and your next project.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/shop" className="inline-flex items-center gap-3 rounded-xl bg-yellow-400 px-7 py-3.5 font-bold text-slate-950 shadow-lg shadow-yellow-400/10 transition duration-300 hover:-translate-y-1 hover:bg-yellow-300">
              Explore store <FiArrowRight />
            </Link>
            <Link href="/shop" className="rounded-xl border border-white/20 px-7 py-3.5 font-semibold text-white transition hover:border-yellow-300 hover:text-yellow-300">
              Browse products
            </Link>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 text-sm text-slate-300">
            <span className="inline-flex items-center gap-2"><FiTruck className="text-yellow-400" /> Convenient delivery</span>
            <span className="inline-flex items-center gap-2"><FiShieldCheck className="text-yellow-400" /> Secure shopping</span>
          </div>
        </div>
        <div className="relative mx-auto flex w-full max-w-lg items-center justify-center animate-float">
          <div className="absolute h-72 w-72 rounded-full bg-yellow-400/10 blur-3xl sm:h-96 sm:w-96" />
          <div className="relative flex h-[330px] w-full items-center justify-center rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 shadow-2xl shadow-black/30 sm:h-[420px]">
            <Image src="/watch for banner.png" width={430} height={430} alt="Featured smart technology" priority className="relative z-10 h-auto max-h-full w-auto object-contain drop-shadow-2xl" />
            <span className="absolute bottom-6 left-6 rounded-full border border-white/10 bg-slate-900/80 px-4 py-2 text-xs font-semibold tracking-wide text-slate-200">TECH THAT MOVES YOU</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
