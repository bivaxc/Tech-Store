import Link from "next/link";
import { FiCpu, FiRadio, FiActivity, FiBatteryCharging, FiTool, FiCode } from "react-icons/fi";

const categories = [
  { title: "Development boards", detail: "Arduino, ESP32 & more", Icon: FiCpu },
  { title: "Sensors", detail: "Measure and detect", Icon: FiActivity },
  { title: "Wireless & GSM", detail: "Connectivity modules", Icon: FiRadio },
  { title: "Power modules", detail: "Regulators and supply", Icon: FiBatteryCharging },
  { title: "Tools & accessories", detail: "Build with confidence", Icon: FiTool },
  { title: "Project essentials", detail: "Prototyping basics", Icon: FiCode },
];

const CategoryMenu = () => (
  <section className="bg-[#f4faf6] px-5 py-14 sm:px-8 lg:px-12">
    <div className="mx-auto max-w-screen-2xl">
      <div className="mb-7 flex items-end justify-between gap-4">
        <div><p className="text-[11px] font-extrabold uppercase tracking-[.2em] text-emerald-700">Explore the store</p><h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">Shop by category</h2></div>
        <Link href="/shop" className="text-sm font-bold text-slate-700 transition hover:text-emerald-700">View all</Link>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {categories.map(({title,detail,Icon}) => <Link key={title} href="/shop" className="group rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-slate-200/70 sm:p-5">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-xl text-slate-800 transition group-hover:bg-emerald-50 group-hover:text-slate-950"><Icon/></span>
          <h3 className="mt-4 text-sm font-extrabold leading-5 text-slate-900">{title}</h3><p className="mt-1 text-xs leading-5 text-slate-500">{detail}</p>
        </Link>)}
      </div>
    </div>
  </section>
);

export default CategoryMenu;
