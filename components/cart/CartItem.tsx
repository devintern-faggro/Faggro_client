import React from 'react'
import coconut from "@/assets/coconut.png"
import blackgram from "@/assets/Blackgram1.png"
import iceapple from "@/assets/iceapple.png"
import maize from "@/assets/maize.jpg"
import Image from 'next/image'
import { IndianRupee, X } from 'lucide-react'

const CartItem = () => {

    const cartList = [
        {
            id: 1,
            image: coconut,
            name: "Fresh Coconut",
            price: 100,
            quantity: 1
        },
        {
            id: 2,
            image: blackgram,
            name: "Blackgram",
            price: 100,
            quantity: 1
        },
        {
            id: 12,
            image: iceapple,
            name: "Iceapple",
            price: 100,
            quantity: 1
        },
        {
            id: 22,
            image: maize,
            name: "Maize",
            price: 100,
            quantity: 1
        }
    ]

    return (
        <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>
            {cartList.map((item) => (
                <div key={item.id} className='flex items-center w-[300px] gap-2 p-3 rounded-lg border border-gray-200 shadow-sm relative'>
                    <div className='p-2 rounded-xl'>
                        <Image src={item.image} alt={item.name} width={60} height={60} className='w-14 h-14 object-cover'/>
                    </div>
                    <div className=''>
                        <p className='text-lg'>{item.name}</p>
                        <p className='text-green-900 flex items-center'><IndianRupee size={16} />{item.price}/kg</p>
                    </div>
                    <div className='absolute top-2 right-4'>
                        <X className='text-red-800' size={16}/>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default CartItem