'use client'

import { useState } from 'react'
import CategoryNav from '@/components/CategoryNav'
import { Bars, Xmark } from '@gravity-ui/icons'
import type { Category } from '@/lib/types'

interface ComponentProps {
    categories: Category[]
}

export default function DropDownCategoryNav({ categories }: ComponentProps) {
    const [isOpen, setIsOpen] = useState(false)
  return (
    <div>
        <div className='flex items-center justify-center py-2'>
            <div
                className='w-10 h-10 bg-base-300 rounded-md flex items-center justify-center'
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <Xmark/> : <Bars/>}
            </div>
            
        </div>
        {isOpen && (
            <div className='w-full bg-base-300 absolute z-50'>
                <CategoryNav categories={categories}/>
            </div>
        )}
        
    </div>
  )
}
