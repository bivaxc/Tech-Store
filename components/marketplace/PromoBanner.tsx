import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export type PromoProduct = {
  id: string;
  title: string;
  price: number;
  mainImage?: string;
  oldPrice?: number;
};

export type Campaign = {
  badge: string;
  title: string;
  description: string;
  href: string;
  from: string;
  theme: "green" | "blue" | "purple";
};

type Props = { campaign: Campaign; products: PromoProduct[] };

// Reusable promo card. Supply oldPrice only when a genuine previous price exists.
export default function PromoBanner({ campaign, products }: Props) {
  return (
    <article className={`ts-promo ts-promo--${campaign.theme}`}>
      <div className="ts-promo-copy">
        <span className="ts-promo-badge">{campaign.badge}</span>
        <h2>{campaign.title}</h2>
        <p>{campaign.description}</p>
        <Link href={campaign.href} className="ts-promo-cta">Shop Now <FiArrowRight size={14} /></Link>
      </div>
      <div className="ts-promo-products">
        {products.slice(0, 3).map((product) => (
          <div className="ts-promo-product" key={product.id}>
            <div className="ts-promo-image">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={product.mainImage || "/product_placeholder.jpg"} alt={product.title} />
            </div>
            <div className="ts-promo-price">
              {product.oldPrice && product.oldPrice > product.price && <del>UGX {product.oldPrice.toLocaleString("en-US")}</del>}
              <strong>UGX {product.price.toLocaleString("en-US")}</strong>
            </div>
          </div>
        ))}
        {!products.length && <div className="ts-promo-empty">New deals coming soon</div>}
      </div>
      <span className="ts-promo-orbit ts-promo-orbit-one" />
      <span className="ts-promo-orbit ts-promo-orbit-two" />
    </article>
  );
}
