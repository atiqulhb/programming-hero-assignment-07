import Hero from "@/components/Hero"
import ProductCard from '@/components/ProductCard'
import { cacheLife } from "next/cache";
import type { Product } from '@/lib/types'

async function getProducts(): Promise<Product[]> {
   "use cache";

    cacheLife("hours");

  const res = await fetch('https://openapi.programming-hero.com/api/bazardor/products')

   if (!res.ok) {
        throw new Error("Failed to fetch products");
    }
    
  return await res.json()
}

export default async function Home() {
  const allProducts = await getProducts()
  const sixOfPriceRisenProducts = allProducts.filter((product) => product.change.dir === "up").slice(0, 6)
  const sixOfPriceDroppedProducts = allProducts.filter((product) => product.change.dir === "down").slice(0, 6)
  

  return (
    <div className="flex flex-col gap-10">
      <Hero/>
      <section className="">
        <h2 className="text-xl font-bold mb-3"><span className="text-error">▲</span> আজ দাম বেড়েছে</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(360px,1fr))] gap-4">
          {sixOfPriceRisenProducts.map((product) => (
            <ProductCard key={product.id} product={product}/>
          ))}
        </div>
      </section>
      <section className="">
        <h2 className="text-xl font-bold mb-3"><span className="text-success">▼</span> আজ দাম কমেছে</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(360px,1fr))] gap-4">
          {sixOfPriceDroppedProducts.map((product) => (
            <ProductCard key={product.id} product={product}/>
          ))}
        </div>
      </section>
      <section>
        <h2 id="all-products" className="text-xl font-bold mb-3">সব পণ্য</h2>
        <span>মোট {allProducts.length}টি পণ্য দেখানো হচ্ছে</span>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(360px,1fr))] gap-4">
          {allProducts.map((product) => (
            <ProductCard key={product.id} product={product}/>
          ))}
        </div>
      </section>
    </div>
  );
}
