import { Suspense } from 'react'
import type { Product } from '@/lib/types'
import { cacheLife } from "next/cache";
import { unitToBn, priceChange } from '@/lib/translate';
import { notFound } from 'next/navigation'

type ComponentProps = {
    params: Promise<{ id: string }>
}

async function getProductInfo(id: string): Promise<Product | null> {
    "use cache";
    
    cacheLife("hours");
        
    const res = await fetch(`https://openapi.programming-hero.com/api/bazardor/products/${id}`)

    if (res.status === 404) {
        return null
    }


    if (!res.ok) {
        throw new Error("Failed to fetch products");
    }

    const data = await res.json()

    if (data.error === 'Not found') {
        return null
    }

    return data as Product
}

function priceCompare(today: number, yesterday: number) {
    if (today === yesterday) {
        return 'অপরিবর্তিত'
    } else if (today > yesterday) {
        return `বেড়েছে · ${(today - yesterday).toLocaleString('bn-BD')} টাকা`
    } else if (today < yesterday) {
        return `কমেছে · ${(yesterday - today).toLocaleString('bn-BD')} টাকা`
    }
}

export default async function ProductDetails({ params }: ComponentProps) {
    const { id } = await params

    const product = await getProductInfo(id)

    if (!product) {
        notFound()
    }

    const minPrice = Math.min(...product.markets.map((market) => market.min))
    const maxPrice = Math.max(...product.markets.map((market) => market.max))
    const averagePrice = product.markets.reduce((sum, market) => sum + (market.min + market.max)/2, 0) / product.markets.length
  
    return (
    <div className='px-4 py-6 flex flex-col gap-6'>
        <div className='flex flex-col sm:flex-row gap-6 items-center justify-between rounded-2xl border border-base-300 bg-base-100 p-5'>
            <div className='flex flex-col sm:flex-row gap-4 sm:gap-2'>
                <div className='flex items-center justify-center'>
                    <span className='w-20 sm:w-10 h-20 sm:h-10 text-4xl flex items-center justify-center rounded-2xl bg-base-200'>{product.image}</span>
                </div>
                <div className='flex flex-col'>
                    <h2 className='text-3xl font-bold'>{product.nameBn}</h2>
                    <span className='text-sm text-base-content/70'>প্রতি {unitToBn[product.unit]} · {product.categoryNameBn}</span>
                    <span className='text-sm'>গতকালের তুলনায় আজ দাম {priceCompare(product.today, product.yesterday)}</span>
                </div>
            </div>
            <div className='w-full sm:w-auto flex flex-col items-center rounded-2xl bg-base-200 px-5 py-4'>
                <span className='text-sm text-base-content/70'>আজকের দাম</span>
                <h3 className='font-bold text-3xl'>{product.today.toLocaleString('bn-BD')}</h3>
                <span className='text-sm text-base-content/70'>টাকা / {unitToBn[product.unit]}</span>
                <span className={`text-sm ${priceChange[product.change.dir].textColor}`}>{priceChange[product.change.dir].symbol} {Math.abs(product.change.pct).toLocaleString('bn-BD')}%</span>
            </div>
        </div>
        <div className="p-5 rounded-2xl bg-base-100 flex flex-col gap-6">
            <div>
                <h3 className='font-semibold text-lg mb-3'>দামের সারসংক্ষেপ</h3>
                <div className='flex flex-col sm:flex-col gap-3'>
                    <div className='flex-1 px-5 py-4 rounded-2xl border border-base-300 bg-base-100'>
                        <span className='text-xs'>সর্বনিম্ন দাম</span>
                        <h3 className='text-primary'>
                            <span className='font-bold text-2xl'>
                                {minPrice.toLocaleString('bn-BD')}
                            </span>
                             <span className='text-sm font-medium'> টাকা</span>
                        </h3>
                        <span className='text-xs'>সবচেয়ে কম দামের বাজার</span>
                    </div>
                     <div className='flex-1 px-5 py-4 rounded-2xl border border-base-300 bg-base-100'>
                        <span className='text-xs'>সর্বাধিক দাম</span>
                        <h3 className='text-error'>
                            <span className='font-bold text-2xl'>
                                {maxPrice.toLocaleString('bn-BD')}
                            </span>
                            <span className='text-sm font-medium'> টাকা</span>
                        </h3>
                        <span className='text-xs'>সবচেয়ে বেশি দামের বাজার</span>
                    </div>
                     <div className='flex-1 px-5 py-4 rounded-2xl border border-base-300 bg-base-100'>
                        <span>গড় দাম</span>
                        <h3 className='text-primary'>
                            <span className='font-bold text-2xl'>
                                {averagePrice.toLocaleString('bn-BD', { maximumFractionDigits: 2 })}
                            </span>
                            <span className='text-sm font-medium'> টাকা</span>
                        </h3>
                        <span className='text-xs'>প্রতি কেজি-এর হিসাবে</span>
                    </div>
                </div>
            </div>
            <h3 className='font-semibold text-lg'>বাজারভিত্তিক আজকের দাম</h3>
            <div className='overflow-scroll'>
                <table className='w-full rounded-2xl border border-base-300 border-separate border-spacing-0 text-sm'>
                    <thead className='border-b border-base-200 text-left text-base-content/70'>
                        <tr>
                        <th className='px-4 py-3'>বাজার</th>
                        <th className='px-4 py-3'>বিভাগ</th>
                        <th className='px-4 py-3'>সর্বনিম্ন</th>
                        <th className='px-4 py-3'>সর্বাধিক</th>
                        <th className='px-4 py-3'>গড়</th>
                    </tr>
                    </thead>
                    <tbody className='divide-y divide-base-content'>
                    {product.markets.map((market, index) => (
                        <tr key={index} className={`even:bg-base-200`}>
                            <td className='px-4 py-3 font-medium'>{market.market}</td>
                            <td className='px-4 py-3'>{market.division}</td>
                            <td className='px-4 py-3'>{market.min.toLocaleString('bn-BD')} টাকা</td>
                            <td className='px-4 py-3'>{market.max.toLocaleString('bn-BD')} টাকা</td>
                            <td className='px-4 py-3 font-semibold'>{((market.min + market.max)/2).toLocaleString('bn-BD')} টাকা</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  )
}
