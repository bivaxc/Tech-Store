import { CategoryMenu, Hero, Incentives, ProductsSection } from "@/components";

export default function Home() {
  return (
    <main className="overflow-hidden bg-white">
      <Hero />
      <CategoryMenu />
      <ProductsSection />
      <Incentives />
    </main>
  );
}
