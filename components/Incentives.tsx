import React from "react";
import { FiHeadphones, FiShieldCheck, FiTruck } from "react-icons/fi";

const benefits = [
  { title: "Convenient delivery", description: "Delivery arrangements that work for your location.", Icon: FiTruck },
  { title: "Helpful support", description: "Get assistance when choosing the right tech.", Icon: FiHeadphones },
  { title: "Simple shopping", description: "Clear product information and straightforward ordering.", Icon: FiShieldCheck },
];

const Incentives = () => (
  <section className="border-t border-slate-100 bg-slate-50 px-6 py-14 sm:px-10 lg:px-16">
    <div className="mx-auto grid max-w-screen-2xl gap-8 sm:grid-cols-3">
      {benefits.map(({ title, description, Icon }) => (
        <div key={title} className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-yellow-100 text-xl text-slate-900"><Icon /></span>
          <div><h3 className="font-bold text-slate-900">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-500">{description}</p></div>
        </div>
      ))}
    </div>
  </section>
);

export default Incentives;
