import React from 'react'
import CartItem from '@/components/cart/CartItem'
import CartTotal from '@/components/cart/CartTotal'
import { AddressCard } from '@/components/cart/AddressCrad'

const page = () => {
  return (
    <div className='p-10'>
        <h1 className='text-2xl font-bold text-green-800'>My Cart</h1>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-10 mt-10'>
            <div className='col-span-2'>
                <CartItem/>
            </div>
            <div className='col-span-1 flex flex-col gap-5'>
              <div>
                <AddressCard/>
              </div>
                <div>
                  <CartTotal/>
                </div>
            </div>
        </div>
    </div>
  )
}

export default page