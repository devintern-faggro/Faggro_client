import React from 'react'

const page = () => {
  return (
    <div className='p-10'>
        <h1 className='text-2xl text-green-900 uppercase'>Billing Information</h1>
        <div className='mt-10'>
            <div className='p-7 mt-5 bg-gray-100 rounded-xl'>
                <p><span className='capitalize text-green-900 font-semibold'>pick up loaction : </span>2nd floor, No 150A, S1, Gangai Amman Kovil Street,PTC Nagar, Thoraipakkam,Chennai, Tamil Nadu 600097</p>
            </div>
            <div className='grid grid-cols-2 gap-20'>
                <div className='mt-5 p-7 bg-green-50 rounded-2xl w-[400px]'>
                    <h1 className='text-xl'>Home Delivery</h1>
                    <div>
                        <form className='grid grid-cols-1 gap-4 text-xs mt-4'>
                            <input className='outline-none p-2 border-2 rounded-md border-gray-500' type="text" placeholder='Name'/>
                            <input className='outline-none p-2 border-2 rounded-md border-gray-500' type="text" placeholder='Mobile Number'/>
                            <textarea className='outline-none p-2 border-2 rounded-md border-gray-500' name="" id="" placeholder='Home Delivery Address'></textarea>
                            <input className='outline-none p-2 border-2 rounded-md border-gray-500' type="text" placeholder='City'/>
                            <input className='outline-none p-2 border-2 rounded-md border-gray-500' type="text" placeholder='State'/>
                            <input className='outline-none p-2 border-2 rounded-md border-gray-500' type="text" placeholder='Pincode'/>
                        </form>
                    </div>
                </div>
                <div className='mt-5 rounded-2xl shadow-xl bg-green-50 w-fit h-fit'>
                    <div className='p-4'>
                        <h1 className='flex justify-between p-2'>Sub Total <span>₹ 429.00</span></h1>
                        <h1 className='flex justify-between p-2'>Web Portal Charges <span>₹ 50.00</span></h1>
                        <h1 className='flex justify-between p-2'>Transaction fee <span>₹ 50.00</span></h1>
                        <h1 className='flex justify-between p-2'>SGST 9% on Portal Charges <span>₹ 8.58</span></h1>
                        <h1 className='flex justify-between p-2'>CGST 9% on Portal Charges <span>₹ 4.50</span></h1>
                        <h1 className='flex justify-between p-2'>A 5% GST on product quantity of less than 25kgs <span>₹ 8.58</span></h1>
                        <h1 className='flex justify-between p-2'>Total <span>₹ 4.50</span></h1>
                        <button className='p-2 bg-green-800 text-white uppercase tracking-widest text-sm px-8 rounded-md'>place order</button>
                   </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default page