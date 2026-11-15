import Hero from '@/components/Hero'
import { Skeleton } from '@heroui/react'

export default function Loading() {
  return (
     <div className="flex flex-col gap-10">
          <Hero/>
          <section className="">
            {/* <Skeleton><span className="text-error">▲</span> আজ দাম বেড়েছে</h2> */}
            <div className="grid grid-cols-[repeat(auto-fit,minmax(360px,1fr))] gap-4">
              {/* {sixOfPriceRisenProducts.map((product) => (
                <Skeleton key={product.id} />
              ))} */}
            </div>
          </section>
          <section className="">
            <h2><span className="text-success">▼</span> আজ দাম কমেছে</h2>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(360px,1fr))] gap-4">
              {/* {sixOfPriceDroppedProducts.map((product) => (
                <ProductCard key={product.id} product={product}/>
              ))} */}
            </div>
          </section>
          <section>
            <h2 id="all-products">সব পণ্য</h2>
            {/* <span>মোট {allProducts.length}টি পণ্য দেখানো হচ্ছে</span> */}
            <div className="grid grid-cols-[repeat(auto-fit,minmax(360px,1fr))] gap-4">
              {/* {allProducts.map((product) => (
                <ProductCard key={product.id} product={product}/>
              ))} */}
            </div>
          </section>
        </div>
  )
}
