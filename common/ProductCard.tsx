import React from 'react'
import Image from 'next/image'
import cocout from "@/assets/coconut.png"
import { ShoppingBag } from 'lucide-react'
import Link from 'next/link'

const ProductCard = () => {

    const product = [
        {
            id: 1,
            name:"Tender Coconut",
            location:"Madurai",
            quantity:"1000 Kgs",
            availableOn:"10/20/2025",
            price:"₹ 81,000",
           image:cocout,
        },
        {
            id: 2,
            name:"Tender Coconut",
            location:"Madurai",
            quantity:"1000 Kgs",
            availableOn:"10/20/2025",
            price:"₹ 81,000",
           image:cocout,
        },
        {
            id: 3,
            name:"Tender Coconut",
            location:"Madurai",
            quantity:"1000 Kgs",
            availableOn:"10/20/2025",
            price:"₹ 81,000",
           image:cocout,
        },
        {
            id: 4,
            name:"Tender Coconut",
            location:"Madurai",
            quantity:"1000 Kgs",
            availableOn:"10/20/2025",
            price:"₹ 81,000",
           image:cocout,
        },
        {
            id: 5,
            name:"Tender Coconut",
            location:"Madurai",
            quantity:"1000 Kgs",
            availableOn:"10/20/2025",
            price:"₹ 81,000",
           image:cocout,
        },
        {
            id: 6,
            name:"Tender Coconut",
            location:"Madurai",
            quantity:"1000 Kgs",
            availableOn:"10/20/2025",
            price:"₹ 81,000",
           image:cocout,
        },
    ]

  return (
    <div className='grid grid-cols-1 md:grid-cols-3 gap-5 mt-10 mb-40'>
        {product.map((item) => (
            <div key={item.id} className='border border-gray-200 rounded-lg p-4 grid grid-cols-3 gap-5'>
                <div>
                    <Image src={item.image} alt={item.name} width={100} height={100}/>
                </div>
                <div className='flex flex-col justify-between gap-2'>
                    <h2 className='font-semibold tracking-wider'>{item.name}</h2>
                    <p className='text-xs'>{item.location}</p>
                    <p className='text-gray-500 text-xs'>{item.quantity}</p>
                </div>
                <div className='flex flex-col justify-between gap-2'>
                    <p className='text-gray-500 text-xs'>Available on</p>
                    <p className='text-xs'>{item.availableOn}</p>
                    <p className='font-bold text-xs text-green-800'>{item.price}</p>
                    <Link href={`/trade/${item.id}`} className='bg-green-800 text-white py-2 text-xs w-full rounded-md flex items-center justify-center gap-2'><ShoppingBag className='w-4 h-4'/> Pre Book</Link>
                </div>
            </div>
        ))}
    </div>
  )
}

export default ProductCard