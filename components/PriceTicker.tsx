import React from 'react'
import { cacheLife } from "next/cache";
import { unitToBn, priceChange } from '@/lib/translate';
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

export default async function PriceTicker() {
  const allProducts = await getProducts()
  // const  = 
  return (
    <div className='w-full border-b border-gray-300 overflow-hidden bg-primary-content'>
      <ul className='flex animate-marquee'>
        {allProducts.map(({ id, nameBn, image, today, unit, change }) => (
          <li key={id} className='whitespace-nowrap px-4 py-2 text-sm'>
            <span>{image} {nameBn} {today.toLocaleString('bn-BD')}/{unitToBn[unit]}</span>
            <span> </span>
            <span
              className={`
                font-semibold
                ${priceChange[change.dir].textColor}
              `}
            >
              {priceChange[change.dir].symbol}
              {Math.abs(change.pct).toLocaleString('bn-BD')}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}