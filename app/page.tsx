import HomeMarketplace from "@/components/HomeMarketplace";
import apiClient from "@/lib/api";

export default async function Home() {
  let products: any[] = [];
  try {
    const response = await apiClient.get("/api/products?mode=catalogue", { cache: "no-store" });
    if (response.ok) {
      const result = await response.json();
      products = Array.isArray(result) ? result : [];
    }
  } catch (error) {
    console.error("Homepage catalogue error:", error);
  }

  return <HomeMarketplace products={products} />;
}
