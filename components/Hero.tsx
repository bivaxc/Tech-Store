import Link from "next/link";
import { FiArrowRight, FiChevronRight, FiCpu, FiTruck, FiZap } from "react-icons/fi";

const ESP32_IMAGE =
  "https://europe1.discourse-cdn.com/arduino/original/4X/4/4/a/44afbcfdf0ff044660ec28aabc2ff545b65df214.jpeg";
const UNO_IMAGE =
  "https://upload.wikimedia.org/wikipedia/commons/3/38/Arduino_Uno_-_R3.jpg";
const SIM800_IMAGE =
  "https://cdn.awsli.com.br/800x800/78/78150/produto/16969881/6b952235a6.jpg";

const categories = [
  "Development boards",
  "Sensors",
  "Wireless & GSM",
  "Power modules",
  "Tools & accessories",
  "Project essentials",
];

const Hero = () => (
  <>
  <section className="md:hidden px-4 pb-5 pt-4">
    <div className="mb-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Your tech marketplace</p>
      <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">What are you building?</h1>
      <p className="mt-1 text-sm text-slate-500">Find the parts and tools for your next idea.</p>
    </div>
    <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
      {categories.map((category) => <Link key={category} href="/shop" className="shrink-0 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700">{category}</Link>)}
    </div>
    <Link href="/shop" className="relative flex min-h-[156px] items-center overflow-hidden rounded-2xl bg-[#0b4934] p-5 text-white shadow-sm">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={ESP32_IMAGE} alt="ESP32 development board" className="absolute inset-y-0 right-0 h-full w-2/5 object-cover opacity-40" />
      <div className="relative z-10 max-w-[68%]">
        <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-200">Featured collection</span>
        <h2 className="mt-2 text-xl font-extrabold leading-tight">Build something brilliant.</h2>
        <p className="mt-2 text-xs text-emerald-50">Boards, sensors and electronics.</p>
        <span className="mt-3 inline-flex rounded-full bg-white px-4 py-2 text-xs font-bold text-emerald-900">Explore shop</span>
      </div>
    </Link>
    <div className="mt-4 grid grid-cols-2 gap-3">
      <Link href="/shop" className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-3 shadow-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}<img src={UNO_IMAGE} alt="Arduino Uno R3" className="h-12 w-12 object-contain" />
        <span className="text-xs font-bold text-slate-800">Boards & controllers</span>
      </Link>
      <Link href="/shop" className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-3 shadow-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}<img src={SIM800_IMAGE} alt="SIM800L module" className="h-12 w-12 object-contain" />
        <span className="text-xs font-bold text-slate-800">Wireless modules</span>
      </Link>
    </div>
  </section>
  <section className="animate-fade-up mx-auto hidden max-w-screen-2xl px-4 pb-8 pt-6 sm:px-8 lg:px-12 lg:pt-8 md:block">
    <div className="grid gap-4 lg:grid-cols-[230px_minmax(0,1fr)_245px]">
      <aside className="hidden overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-sm lg:block">
        <div className="border-b border-emerald-100 px-5 py-4">
          <p className="text-sm font-extrabold text-slate-950">Shop by category</p>
          <p className="mt-1 text-xs text-slate-500">Find what your project needs</p>
        </div>
        <nav className="py-2" aria-label="Product categories">
          {categories.map((category) => (
            <Link
              key={category}
              href="/shop"
              className="flex items-center justify-between gap-2 px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-800"
            >
              <span>{category}</span>
              <FiChevronRight className="shrink-0 text-slate-400" />
            </Link>
          ))}
        </nav>
      </aside>

      <div className="relative isolate min-h-[260px] overflow-hidden rounded-2xl bg-[#0b4934] shadow-lg shadow-emerald-950/10 sm:min-h-[300px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={ESP32_IMAGE}
          alt="ESP32 development board"
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#062f22]/95 via-[#0b4934]/85 to-[#0b4934]/35" />
        <div className="flex min-h-[260px] flex-col justify-center px-5 py-7 text-white sm:min-h-[300px] sm:px-10 lg:px-12">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200/30 bg-white/10 px-3 py-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-emerald-100">
            <FiZap /> Your ideas start here
          </span>
          <h1 className="mt-5 max-w-xl text-[2rem] font-black leading-[1.04] tracking-tight sm:text-5xl lg:text-[3.6rem]">
            Tools for the things you build.
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
            Development boards, sensors, electronic components and practical tech essentials, all in one place.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-extrabold text-[#0b4934] transition hover:bg-emerald-50"
            >
              Shop products <FiArrowRight />
            </Link>
            <Link
              href="/shop"
              className="rounded-lg border border-white/50 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/15"
            >
              Explore categories
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-emerald-50/90">
            <span className="inline-flex items-center gap-2"><FiCpu /> Components & boards</span>
            <span className="inline-flex items-center gap-2"><FiTruck /> Delivery arrangements</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
        <Link href="/shop" className="group relative min-h-[155px] overflow-hidden rounded-2xl bg-emerald-50 shadow-sm sm:min-h-[190px] lg:min-h-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={UNO_IMAGE}
            alt="Arduino Uno R3 board"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-contain p-5 transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#062f22]/95 to-transparent px-4 pb-4 pt-12 text-white">
            <p className="text-sm font-extrabold sm:text-base">Boards & controllers</p>
            <p className="mt-1 text-[11px] text-white/80">Start your next build</p>
          </div>
        </Link>
        <Link href="/shop" className="group relative min-h-[155px] overflow-hidden rounded-2xl bg-emerald-50 shadow-sm sm:min-h-[190px] lg:min-h-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SIM800_IMAGE}
            alt="SIM800L GSM module"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-contain p-5 transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#062f22]/95 to-transparent px-4 pb-4 pt-12 text-white">
            <p className="text-sm font-extrabold sm:text-base">Modules & connectivity</p>
            <p className="mt-1 text-[11px] text-white/80">Parts for connected projects</p>
          </div>
        </Link>
      </div>
    </div>
  </section>
  </>
);

export default Hero;
