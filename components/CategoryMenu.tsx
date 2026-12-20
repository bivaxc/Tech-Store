import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

const categories = [
  {
    title: "Development boards",
    detail: "Arduino, ESP32 & more",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/38/Arduino_Uno_-_R3.jpg",
  },
  {
    title: "Sensors",
    detail: "Measure and detect",
    image: "https://img.drz.lazcdn.com/static/lk/p/4d4cd22feb9ae3fe4669fd3b47a5eb65.jpg_720x720q80.jpg",
  },
  {
    title: "Wireless & GSM",
    detail: "Connectivity modules",
    image: "https://cdn.awsli.com.br/800x800/78/78150/produto/16969881/6b952235a6.jpg",
  },
  {
    title: "Power modules",
    detail: "Regulators and supply",
    image: "https://down-br.img.susercontent.com/file/br-11134207-7qukw-lhtkfx4eruk77a",
  },
  {
    title: "Tools & accessories",
    detail: "Build with confidence",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80",
  },
  {
    title: "Project essentials",
    detail: "Prototyping basics",
    image: "https://sabuyall.co.za/cdn/shop/products/breadboard_400pts_1200x1200.jpg?v=1557232298",
  },
];

const CategoryMenu = () => (
  <section className="animate-fade-up bg-gradient-to-b from-white to-[#f1faf4] px-4 py-10 sm:px-8 sm:py-14 lg:px-12">
    <div className="mx-auto max-w-screen-2xl">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-700">Explore the store</p>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">Shop by category</h2>
          <p className="mt-2 text-sm text-slate-500">Browse the essentials for your next project.</p>
        </div>
        <Link href="/shop" className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-emerald-800 transition hover:text-emerald-600">
          View all <FiArrowUpRight />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
        {categories.map((category) => (
          <Link
            key={category.title}
            href="/shop"
            className="group animate-fade-up overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-900/10"
          >
            <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#f2f8f4] p-3 sm:p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={category.image}
                alt={category.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-3 sm:p-4">
              <h3 className="text-sm font-extrabold leading-5 text-slate-900">{category.title}</h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">{category.detail}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default CategoryMenu;
