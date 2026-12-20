import Link from "next/link";
import { FiArrowRight, FiCpu, FiTruck, FiZap } from "react-icons/fi";

const Hero = () => (
  <section className="relative isolate overflow-hidden bg-[#101827] text-white">
    <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_42%,rgba(250,204,21,0.18),transparent_32%),radial-gradient(circle_at_12%_90%,rgba(220,38,38,0.12),transparent_30%)]" />
    <div className="mx-auto grid max-w-screen-2xl items-center gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.05fr_.95fr] lg:px-12 lg:py-20">
      <div className="animate-fade-up">
        <span className="inline-flex items-center gap-2 rounded-full border border-yellow-300/30 bg-yellow-300/10 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[.2em] text-yellow-300"><FiZap /> Your ideas start here</span>
        <h1 className="mt-6 max-w-2xl text-[2.65rem] font-black leading-[1.02] tracking-[-.055em] sm:text-6xl lg:text-[4.4rem]">Tools for the<br/><span className="text-yellow-300">things you build.</span></h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">Explore development boards, sensors, electronic components and everyday tech essentials, all in one place.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/shop" className="inline-flex items-center gap-3 rounded-xl bg-yellow-300 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-yellow-300/10 transition hover:-translate-y-1 hover:bg-yellow-200">Shop products <FiArrowRight /></Link>
          <Link href="/shop" className="rounded-xl border border-white/20 px-6 py-3.5 text-sm font-bold text-white transition hover:border-white/50 hover:bg-white/5">Explore categories</Link>
        </div>
        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-slate-300 sm:text-sm">
          <span className="inline-flex items-center gap-2"><FiCpu className="text-yellow-300"/> Components & boards</span>
          <span className="inline-flex items-center gap-2"><FiTruck className="text-yellow-300"/> Delivery arrangements</span>
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-xl animate-float">
        <div className="absolute inset-8 rounded-full bg-yellow-300/10 blur-3xl"/>
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[.06] p-4 shadow-2xl sm:p-7">
          <div className="mb-4 flex items-center justify-between px-2">
            <span className="text-xs font-bold uppercase tracking-[.18em] text-slate-300">The maker&apos;s collection</span>
            <span className="rounded-full bg-red-500/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-red-200">TECH STORE</span>
          </div>
          <div className="relative flex h-[260px] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-slate-100 to-slate-300 sm:h-[340px]">
            <img src="https://europe1.discourse-cdn.com/arduino/original/4X/4/4/a/44afbcfdf0ff044660ec28aabc2ff545b65df214.jpeg" alt="ESP32 development board" fetchPriority="high" className="h-full w-full object-contain p-5 transition duration-700 hover:scale-105"/>
          </div>
          <div className="flex items-center justify-between gap-4 px-2 pt-5">
            <div><p className="text-sm font-extrabold">Build. Test. Create.</p><p className="mt-1 text-xs text-slate-400">Everything starts with the right component.</p></div>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-yellow-300 text-slate-950"><FiArrowRight className="text-xl"/></span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
