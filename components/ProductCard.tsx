import Link from 'next/link'
import type { Product } from '@/lib/types'
import { unitToBn, priceChange } from '@/lib/translate'

type Props = {
    product: Product
}

export default function ProductCard({ product }: Props) {
  return (
    <Link href={`/product/${product.id}`} className="border bg-base-100 border-base-300 rounded-2xl p-4 flex flex-col gap-3">
        <div className="flex gap-3">
            <span className="w-12 h-12 flex items-center justify-center bg-base-200 rounded-xl text-2xl">{product.image}</span>
            <div>
                <h3 className="text-base-content text-md font-semibold">{product.nameBn}</h3>
                <span className="text-base-content text-xs">প্রতি {unitToBn[product.unit]}</span>
            </div>
        </div>
        <div className="flex items-end justify-between">
            <div className="flex flex-col">
                <span className='text-base-content text-xs'>আজকের দাম</span>
                <span>
                    <span className='text-xl font-bold text-base-content'>{product.today.toLocaleString('bn-BD')}</span>
                    <span> </span> 
                    <span className='text-sm font-medium text-base-content'>টাকা</span>
                </span>
            </div>
            <span
                className={`
                    px-2 py-1 rounded-3xl bg-base-200 text-xs font-semibold
                    ${priceChange[product.change.dir].textColor}
                `}
            >
                {priceChange[product.change.dir].symbol} {Math.abs(product.change.pct).toLocaleString('bn-BD')}%
            </span>
        </div>
    </Link>
  )
}
