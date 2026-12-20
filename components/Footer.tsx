import { navigation } from "@/lib/utils";
import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-white" aria-labelledby="footer-heading">
      <div className="mx-auto max-w-screen-2xl px-6 pt-24 pb-14 lg:px-8">
        <h2 id="footer-heading" className="sr-only">Footer</h2>
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div>
            <Link href="/" className="inline-flex items-center whitespace-nowrap text-3xl font-black tracking-[-0.07em] text-slate-950" aria-label="TECH STORE home">
              TECH<span className="ml-1 text-red-600">STORE</span>
              <span className="ml-1.5 mt-0.5 h-2 w-2 self-start rounded-full bg-yellow-400" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-gray-600">
              Electronics, components and tools for your next idea.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-lg font-bold leading-6 text-slate-950">Sale</h3>
                <ul role="list" className="mt-6 space-y-4">
                  {navigation.sale.map((item) => (
                    <li key={item.name}>
                      <a href={item.href} className="text-sm leading-6 text-black hover:text-red-600">{item.name}</a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-base font-bold leading-6 text-slate-950">About Us</h3>
                <ul role="list" className="mt-6 space-y-4">
                  {navigation.about.map((item) => (
                    <li key={item.name}>
                      <a href={item.href} className="text-sm leading-6 text-black hover:text-red-600">{item.name}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-base font-bold leading-6 text-slate-950">Buying</h3>
                <ul role="list" className="mt-6 space-y-4">
                  {navigation.buy.map((item) => (
                    <li key={item.name}>
                      <a href={item.href} className="text-sm leading-6 text-black hover:text-red-600">{item.name}</a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-base font-bold leading-6 text-slate-950">Support</h3>
                <ul role="list" className="mt-6 space-y-4">
                  {navigation.help.map((item) => (
                    <li key={item.name}>
                      <a href={item.href} className="text-sm leading-6 text-black hover:text-red-600">{item.name}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-14 border-t border-gray-200 pt-6 text-xs text-gray-500">
          © {new Date().getFullYear()} TECH STORE. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
