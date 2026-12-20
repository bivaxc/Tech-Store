import React from "react";
import { FiHeadphones, FiShield, FiTruck } from "react-icons/fi";

const benefits = [
  {
    title: "Convenient delivery",
    description: "Delivery arrangements that work for your location.",
    Icon: FiTruck,
  },
  {
    title: "Helpful support",
    description: "Get assistance when choosing the right tech.",
    Icon: FiHeadphones,
  },
  {
    title: "Simple shopping",
    description: "Clear product information and straightforward ordering.",
    Icon: FiShield,
  },
];

const Incentives = () => (
  <section className="border-t border-emerald-100 bg-white px-4 py-12 sm:px-8 lg:px-12">
    <div className="mx-auto grid max-w-screen-2xl gap-4 md:grid-cols-3">
      {benefits.map(({ title, description, Icon }) => (
        <div
          key={title}
          className="flex items-start gap-4 rounded-2xl border border-emerald-100 bg-[#f7fcf8] p-5 transition hover:border-emerald-200 hover:shadow-md"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-xl text-emerald-800">
            <Icon />
          </span>
          <div>
            <h3 className="font-extrabold text-slate-950">{title}</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Incentives;
