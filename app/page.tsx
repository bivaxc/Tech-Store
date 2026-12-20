import { CategoryMenu, Hero, Incentives, ProductsSection } from "@/components";

export default function Home() {
  return (
    <main
      className="overflow-hidden bg-white text-slate-900"
      style={{
        background:
          "radial-gradient(900px 500px at 100% 0%, rgba(120, 214, 160, 0.18), transparent 60%), radial-gradient(800px 500px at 0% 45%, rgba(120, 214, 160, 0.14), transparent 60%), linear-gradient(180deg, #ffffff 0%, #f1faf4 52%, #ffffff 100%)",
      }}
    >
      <Hero />
      <CategoryMenu />
      <ProductsSection />
      <Incentives />
    </main>
  );
}
