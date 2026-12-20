import Link from "next/link";
import { FiArrowUpRight, FiInfo } from "react-icons/fi";
import { formatUGX } from "@/lib/utils";

const products = [
  { name: "SIM800L GSM/GPRS Module", price: 35000, image: "https://cdn.awsli.com.br/800x800/78/78150/produto/16969881/6b952235a6.jpg", note: "Cellular connectivity for embedded projects." },
  { name: "ESP32 Development Board", price: 38000, image: "https://europe1.discourse-cdn.com/arduino/original/4X/4/4/a/44afbcfdf0ff044660ec28aabc2ff545b65df214.jpeg", note: "Wi-Fi and Bluetooth microcontroller board." },
  { name: "Arduino Uno R3", price: 55000, image: "https://www.marutsu.co.jp/contents/shop/marutsu/img/goods/020/604593/604593_2.jpg", note: "A versatile board for learning and prototyping." },
  { name: "DHT22 Temperature & Humidity Sensor", price: 22000, image: "https://img.drz.lazcdn.com/static/lk/p/4d4cd22feb9ae3fe4669fd3b47a5eb65.jpg_720x720q80.jpg", note: "Digital temperature and humidity measurement." },
  { name: "HC-SR04 Ultrasonic Sensor", price: 9000, image: "https://images.thingbits.net/eyJidWNrZXQiOiJ0aGluZ2JpdHMtbmV0Iiwia2V5Ijoib2hxNXc0NGsxbGJwM2Iyazl6Zzg0Y3JteDcxMCIsImVkaXRzIjp7InJlc2l6ZSI6eyJ3aWR0aCI6OTcwLCJoZWlnaHQiOjcyOCwiZml0IjoiY292ZXIifX19", note: "Ultrasonic distance measurement module." },
  { name: "LM2596 Buck Converter", price: 12000, image: "https://down-br.img.susercontent.com/file/br-11134207-7qukw-lhtkfx4eruk77a", note: "Adjustable DC-DC step-down regulator." },
  { name: "18650 Battery Holder", price: 6000, image: "https://static-01.daraz.pk/p/f9c6e55341beb2cf9d04cf45cb2638d1.png", note: "Single-cell holder with wire leads." },
  { name: "400-Point Breadboard", price: 10000, image: "https://sabuyall.co.za/cdn/shop/products/breadboard_400pts_1200x1200.jpg?v=1557232298", note: "Solderless prototyping board." },
  { name: "Dupont Jumper Wire Set", price: 15000, image: "https://www.sunrobotics.in/cdn/shop/files/40pcs-lot-10cm-2-54mm-1pin-Female-to-Male-Jumper-font-b-Wire-b-font-font.jpg?v=1738599054", note: "Flexible jumper leads for prototyping." },
];

const EstimatedCatalogue = () => (
  <div>
    <div className="mb-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-950">
      <FiInfo className="mt-0.5 shrink-0"/>
      <p className="text-xs leading-5"><strong>Indicative catalogue.</strong> Prices are editable estimates in UGX. Images are product references. Confirm supplier, exact variant, final price and stock before accepting orders.</p>
    </div>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {products.map((product) => <article key={product.name} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
        <Link href="/shop" className="block">
          <div className="relative flex h-36 items-center justify-center bg-slate-50 p-3 sm:h-44">
            <img src={product.image} alt={product.name} loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-contain transition duration-500 group-hover:scale-105"/>
            <span className="absolute left-2 top-2 rounded-full bg-yellow-300 px-2.5 py-1 text-[9px] font-black uppercase tracking-wide text-slate-950">Estimate</span>
          </div>
          <div className="p-3 sm:p-4">
            <h3 className="line-clamp-2 min-h-10 text-xs font-extrabold leading-5 text-slate-900 sm:text-sm">{product.name}</h3>
            <p className="mt-2 text-base font-black tracking-tight text-slate-950">{formatUGX(product.price)}</p>
            <p className="mt-1 line-clamp-2 text-[11px] leading-4 text-slate-500">{product.note}</p>
            <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-red-600">Browse store <FiArrowUpRight/></span>
          </div>
        </Link>
      </article>)}
    </div>
  </div>
);

export default EstimatedCatalogue;
